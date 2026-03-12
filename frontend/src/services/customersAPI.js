export const fetchCustomers = async () => {
    const res = await fetch('/api/customers');
    return res.json();
};

export const addCustomerAPI = async (customer) => {
    const res = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customer)
    });
    return res.json();
};

export const updateCustomerAPI = async (id, updated) => {
    console.warn('updateCustomerAPI persistent implementation pending');
    return Promise.resolve(updated);
};

export const deleteCustomerAPI = async (id) => {
    console.warn('deleteCustomerAPI persistent implementation pending');
    return Promise.resolve(id);
};