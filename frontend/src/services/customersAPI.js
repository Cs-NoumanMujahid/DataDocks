export const fetchCustomers = async () => {
    const res = await fetch('/api/customers', { cache: 'no-store' });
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
    console.log(`Calling update API for ID: ${id}`, updated);
    const res = await fetch(`/api/customers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
        cache: 'no-store'
    });
    const data = await res.json();
    console.log('Update API response:', data);
    if (!res.ok) throw new Error(data.message || 'Failed to update customer');
    return data;
};

export const deleteCustomerAPI = async (id) => {
    console.log(`Calling delete API for ID: ${id}`);
    const res = await fetch(`/api/customers/${id}`, {
        method: 'DELETE',
        cache: 'no-store'
    });
    const data = await res.json();
    console.log('Delete API response:', data);
    if (!res.ok) throw new Error(data.message || 'Failed to delete customer');
    return data;
};