let customers = [
    { id: 1, userId: 1, name: 'John Doe', phone: '1234567890', status: 'active' },
    { id: 2, userId: 2, name: 'Jane Doe', phone: '0987654321', status: 'inactive' },
];

export const fetchCustomers = () => Promise.resolve(customers);

export const addCustomerAPI = (customer) => {
    const newCustomer = { ...customer, id: customers.length + 1 };
    customers = [...customers, newCustomer];
    return Promise.resolve(newCustomer);
};

export const updateCustomerAPI = (id, updated) => {
    customers = customers.map(c => c.id === id ? { ...c, ...updated } : c);
    return Promise.resolve(updated);
};

export const deleteCustomerAPI = (id) => {
    customers = customers.filter(c => c.id !== id);
    return Promise.resolve(id);
};