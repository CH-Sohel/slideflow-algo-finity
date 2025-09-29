// Contact service for managing contact operations with ApperClient integration
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Import mock data for contacts
import mockContacts from '@/services/mockData/contacts.json';

// Contact service class with complete CRUD operations
class ContactService {
  constructor() {
    this.tableName = 'contact_c'; // Future database table name
    this.data = [...mockContacts]; // Use mock data for now
    
    // Define updateable fields for future database integration
    this.updateableFields = [
      'name', 'email', 'phone', 'company', 'position', 'notes'
    ];
  }

  // Initialize ApperClient for future database operations
  getClient() {
    const { ApperClient } = window.ApperSDK;
    return new ApperClient({
      apperProjectId: import.meta.env.VITE_APPER_PROJECT_ID,
      apperPublicKey: import.meta.env.VITE_APPER_PUBLIC_KEY
    });
  }

  // Fetch all contacts with optional filtering
  async getAll(filters = {}) {
    try {
      await delay(200); // Realistic API delay
      
      let filteredData = [...this.data];
      
      // Apply search filter if provided
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter(contact => 
          contact.name.toLowerCase().includes(searchLower) ||
          contact.email.toLowerCase().includes(searchLower) ||
          contact.company.toLowerCase().includes(searchLower) ||
          contact.position.toLowerCase().includes(searchLower)
        );
      }

      // Apply company filter if provided
      if (filters.company) {
        filteredData = filteredData.filter(contact => 
          contact.company.toLowerCase().includes(filters.company.toLowerCase())
        );
      }

      return filteredData;
    } catch (error) {
      console.error("Error fetching contacts:", error?.response?.data?.message || error);
      throw error;
    }
  }

  // Fetch single contact by ID
  async getById(id) {
    try {
      await delay(150);
      
      const contact = this.data.find(c => c.Id === parseInt(id));
      
      if (!contact) {
        throw new Error("Contact not found");
      }

      return contact;
    } catch (error) {
      console.error(`Error fetching contact ${id}:`, error?.response?.data?.message || error);
      throw error;
    }
  }

  // Create new contact
  async create(contactData) {
    try {
      await delay(200);

      // Generate new ID
      const newId = Math.max(...this.data.map(c => c.Id)) + 1;
      
      const newContact = {
        Id: newId,
        name: contactData.name || '',
        email: contactData.email || '',
        phone: contactData.phone || '',
        company: contactData.company || '',
        position: contactData.position || '',
        notes: contactData.notes || '',
        createdAt: new Date().toISOString()
      };

      this.data.push(newContact);
      return newContact;
    } catch (error) {
      console.error("Error creating contact:", error?.response?.data?.message || error);
      throw error;
    }
  }

  // Update existing contact
  async update(id, contactData) {
    try {
      await delay(200);

      const index = this.data.findIndex(c => c.Id === parseInt(id));
      
      if (index === -1) {
        throw new Error("Contact not found");
      }

      const updatedContact = {
        ...this.data[index],
        ...contactData,
        Id: parseInt(id), // Ensure ID stays the same
        updatedAt: new Date().toISOString()
      };

      this.data[index] = updatedContact;
      return updatedContact;
    } catch (error) {
      console.error(`Error updating contact ${id}:`, error?.response?.data?.message || error);
      throw error;
    }
  }

  // Delete contact by ID
  async delete(id) {
    try {
      await delay(150);

      const index = this.data.findIndex(c => c.Id === parseInt(id));
      
      if (index === -1) {
        throw new Error("Contact not found");
      }

      this.data.splice(index, 1);
      return true;
    } catch (error) {
      console.error(`Error deleting contact ${id}:`, error?.response?.data?.message || error);
      throw error;
    }
  }
}

// Export singleton instance
const contactService = new ContactService();
export default contactService;