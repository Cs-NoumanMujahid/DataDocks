import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CUSTOMERS_FILE = path.join(process.cwd(), 'src', 'data', 'customers.json');

const getCustomers = () => {
    if (!fs.existsSync(CUSTOMERS_FILE)) return [];
    const data = fs.readFileSync(CUSTOMERS_FILE, 'utf-8');
    return JSON.parse(data);
};

const saveCustomers = (customers) => {
    fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify(customers, null, 2));
};

export async function GET() {
    return NextResponse.json(getCustomers());
}

export async function POST(req) {
    const customer = await req.json();
    const customers = getCustomers();
    const maxId = customers.length > 0 ? Math.max(...customers.map(c => c.id)) : 0;
    const newCustomer = { ...customer, id: maxId + 1 };
    customers.push(newCustomer);
    saveCustomers(customers);
    return NextResponse.json(newCustomer, { status: 201 });
}
