// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Generic API call handler
const apiCall = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'API request failed');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

// Pizza API calls
export const pizzaAPI = {
    // Get all pizzas
    getAll: async () => {
        return apiCall('/pizzas');
    },

    // Get pizza by ID
    getById: async (id) => {
        return apiCall(`/pizzas/${id}`);
    },

    // Get pizza by name
    getByName: async (name) => {
        return apiCall(`/pizzas/name/${encodeURIComponent(name)}`);
    },
};

// Customer API calls
export const customerAPI = {
    // Get all customers
    getAll: async () => {
        return apiCall('/customers');
    },

    // Get customer by ID
    getById: async (id) => {
        return apiCall(`/customers/${id}`);
    },

    // Get customer by email
    getByEmail: async (email) => {
        return apiCall(`/customers/email/${encodeURIComponent(email)}`);
    },

    // Create new customer
    create: async (customerData) => {
        return apiCall('/customers', {
            method: 'POST',
            body: JSON.stringify(customerData),
        });
    },
};

// Order API calls
export const orderAPI = {
    // Get all orders
    getAll: async () => {
        return apiCall('/orders');
    },

    // Get order by ID
    getById: async (id) => {
        return apiCall(`/orders/${id}`);
    },

    // Get orders by customer email
    getByCustomerEmail: async (email) => {
        return apiCall(`/orders/customer/${encodeURIComponent(email)}`);
    },

    // Create new order
    create: async (orderData) => {
        return apiCall('/orders', {
            method: 'POST',
            body: JSON.stringify(orderData),
        });
    },

    // Update order status
    updateStatus: async (id, status) => {
        return apiCall(`/orders/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        });
    },
};

// Export default API object with all services
const api = {
    pizzas: pizzaAPI,
    customers: customerAPI,
    orders: orderAPI,
};

export default api;


