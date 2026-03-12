let users = [
    { id: 1, username: 'Nouman Mujahid', email: 'noumannorm648@gmail.com', password: '123456' },
    { id: 2, username: 'Adil Shakeel', email: 'adilshakeel123@gmail.com', password: '4641010' },
];

export const fetchUsers = () => Promise.resolve(users);

export const addUserAPI = (user) => {
    const newUser = { ...user, id: users.length + 1 };
    users = [...users, newUser];
    return Promise.resolve(newUser);
};

export const updateUserAPI = (id, updated) => {
    users = users.map(u => u.id === id ? { ...u, ...updated } : u);
    return Promise.resolve(updated);
};

export const deleteUserAPI = (id) => {
    users = users.filter(u => u.id !== id);
    return Promise.resolve(id);
};