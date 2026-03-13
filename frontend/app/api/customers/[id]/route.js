import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CUSTOMERS_FILE = path.join(process.cwd(), 'src', 'data', 'customers.json');

const getCustomers = () => {
    if (!fs.existsSync(CUSTOMERS_FILE)) {
        return [];
    }
    try {
        const data = fs.readFileSync(CUSTOMERS_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading customers file:', error);
        return [];
    }
};

const saveCustomers = (customers) => {
    fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify(customers, null, 2));
};

export async function PATCH(req, { params }) {
    const { id } = params;
    const body = await req.json();
    
    const customers = getCustomers();
    const index = customers.findIndex((c) => String(c.id) === String(id));

    if (index === -1) {
        return NextResponse.json({ 
            success: false, 
            message: `Customer with ID ${id} not found.` 
        }, { status: 404 });
    }

    customers[index] = { ...customers[index], ...body, id: customers[index].id }; 
    saveCustomers(customers);
    return NextResponse.json({ success: true, data: customers[index] });
}

export async function PUT(req, { params }) {
    return PATCH(req, { params });
}

export async function DELETE(req, { params }) {
    const { id } = params;
    let customers = getCustomers();
    const initialLength = customers.length;
    
    customers = customers.filter((c) => String(c.id) !== String(id));

    if (customers.length === initialLength) {
        return NextResponse.json({ 
            success: false, 
            message: `Customer with ID ${id} not found.` 
        }, { status: 404 });
    }

    saveCustomers(customers);
    return NextResponse.json({ success: true, message: 'Customer deleted successfully' });
}
