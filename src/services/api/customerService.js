// Customer service for managing customer operations with ApperClient integration
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Import mock data for customers
import mockCustomers from '@/services/mockData/customers.json';

// Customer service class with complete CRUD operations
class CustomerService {
  constructor() {
    this.tableName = 'customer_c'; // Future database table name
    this.data = [...mockCustomers]; // Use mock data for now
    
    // Define updateable fields for future database integration
    this.updateableFields = [
      'name', 'email', 'phone', 'company', 'contactPerson', 'industry', 'status', 'notes'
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

  // Fetch all customers with optional filtering
  async getAll(filters = {}) {
    try {
      await delay(200); // Realistic API delay
      
      let filteredData = [...this.data];
      
      // Apply search filter if provided
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter(customer => 
          customer.name.toLowerCase().includes(searchLower) ||
          customer.email.toLowerCase().includes(searchLower) ||
          customer.company.toLowerCase().includes(searchLower) ||
          customer.contactPerson.toLowerCase().includes(searchLower) ||
          customer.industry.toLowerCase().includes(searchLower)
        );
      }

      // Apply company filter if provided
      if (filters.company) {
        filteredData = filteredData.filter(customer => 
          customer.company.toLowerCase().includes(filters.company.toLowerCase())
        );
      }

      // Apply status filter if provided
      if (filters.status) {
        filteredData = filteredData.filter(customer => 
          customer.status.toLowerCase() === filters.status.toLowerCase()
        );
      }

      return filteredData;
    } catch (error) {
      console.error("Error fetching customers:", error?.response?.data?.message || error);
      throw error;
    }
  }

  // Fetch single customer by ID
  async getById(id) {
    try {
      await delay(150);
      
      const customer = this.data.find(c => c.Id === parseInt(id));
      
      if (!customer) {
        throw new Error("Customer not found");
      }

      return customer;
    } catch (error) {
      console.error(`Error fetching customer ${id}:`, error?.response?.data?.message || error);
      throw error;
    }
  }

  // Create new customer
  async create(customerData) {
    try {
      await delay(200);

      // Generate new ID
      const newId = Math.max(...this.data.map(c => c.Id)) + 1;
      
      const newCustomer = {
        Id: newId,
        name: customerData.name || '',
        email: customerData.email || '',
        phone: customerData.phone || '',
        company: customerData.company || '',
        contactPerson: customerData.contactPerson || '',
        industry: customerData.industry || '',
        status: customerData.status || 'Active',
        notes: customerData.notes || '',
        createdAt: new Date().toISOString()
      };

      this.data.push(newCustomer);
      return newCustomer;
    } catch (error) {
      console.error("Error creating customer:", error?.response?.data?.message || error);
      throw error;
    }
  }

  // Update existing customer
  async update(id, customerData) {
    try {
      await delay(200);

      const index = this.data.findIndex(c => c.Id === parseInt(id));
      
      if (index === -1) {
        throw new Error("Customer not found");
      }

      const updatedCustomer = {
        ...this.data[index],
        ...customerData,
        Id: parseInt(id), // Ensure ID stays the same
        updatedAt: new Date().toISOString()
      };

      this.data[index] = updatedCustomer;
      return updatedCustomer;
    } catch (error) {
      console.error(`Error updating customer ${id}:`, error?.response?.data?.message || error);
      throw error;
    }
  }

  // Delete customer by ID
  async delete(id) {
    try {
      await delay(150);

      const index = this.data.findIndex(c => c.Id === parseInt(id));
      
      if (index === -1) {
        throw new Error("Customer not found");
      }

      this.data.splice(index, 1);
      return true;
    } catch (error) {
      console.error(`Error deleting customer ${id}:`, error?.response?.data?.message || error);
      throw error;
    }
  }
}

// Export singleton instance
const customerService = new CustomerService();
export default customerService;