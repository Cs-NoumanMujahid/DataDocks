import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const USERS_FILE = path.join(process.cwd(), 'src', 'data', 'users.json');

const getUsers = () => {
    if (!fs.existsSync(USERS_FILE)) return [];
    try {
        const data = fs.readFileSync(USERS_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading users file:', error);
        return [];
    }
};

const saveUsers = (users) => {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

export async function PATCH(req, { params }) {
    const { id } = params;
    const body = await req.json();
    const users = getUsers();
    const index = users.findIndex((u) => String(u.id) === String(id));

    if (index === -1) {
        return NextResponse.json({ success: false, message: 'User not found' }, { status: 404 });
    }

    users[index] = { ...users[index], ...body, id: users[index].id }; // Preserve original ID
    saveUsers(users);
    return NextResponse.json({ success: true, data: users[index] });
}

export async function PUT(req, { params }) {
    return PATCH(req, { params });
}

export async function DELETE(req, { params }) {
    const { id } = params;
    let users = getUsers();
    const initialLength = users.length;
    users = users.filter((u) => String(u.id) !== String(id));

    if (users.length === initialLength) {
        return NextResponse.json({ success: false, message: 'User not found' }, { status: 404 });
    }

    saveUsers(users);
    return NextResponse.json({ success: true, message: 'User deleted successfully' });
}
