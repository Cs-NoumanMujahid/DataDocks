import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const USERS_FILE = path.join(process.cwd(), 'src', 'data', 'users.json');

const getUsers = () => {
    if (!fs.existsSync(USERS_FILE)) return [];
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data);
};

const saveUsers = (users) => {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

export async function GET() {
    return NextResponse.json(getUsers());
}

export async function POST(req) {
    const { name, email, password } = await req.json();
    const users = getUsers();
    
    if (users.find(u => u.email === email)) {
        return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const maxId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;
    const newUser = { id: maxId + 1, username: name, email, password };
    users.push(newUser);
    saveUsers(users);

    return NextResponse.json(newUser, { status: 201 });
}
