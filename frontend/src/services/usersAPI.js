export const fetchUsers = async () => {
    const res = await fetch('/api/users');
    return res.json();
};

export const addUserAPI = async (user) => {
    const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    });
    return res.json();
};

export const updateUserAPI = async (id, updated) => {
    // Current route doesn't support PATCH, but keeping the signature
    console.warn('updateUserAPI persistent implementation pending');
    return Promise.resolve(updated);
};

export const deleteUserAPI = async (id) => {
    // Current route doesn't support DELETE, but keeping the signature
    console.warn('deleteUserAPI persistent implementation pending');
    return Promise.resolve(id);
};