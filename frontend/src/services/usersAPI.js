export const fetchUsers = async () => {
    const res = await fetch('/api/users', { cache: 'no-store' });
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
    const res = await fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
        cache: 'no-store'
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update user');
    return data;
};

export const deleteUserAPI = async (id) => {
    const res = await fetch(`/api/users/${id}`, {
        method: 'DELETE',
        cache: 'no-store'
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete user');
    return data;
};