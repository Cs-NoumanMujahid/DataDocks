export default function Sidebar() {
    return (
        <aside style={{ width: '250px', background: '#333', color: '#fff', padding: '20px' }}>
            <nav>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li style={{ marginBottom: '10px' }}><a href="/datadock" style={{ color: '#fff', textDecoration: 'none' }}>Dashboard</a></li>
                    <li style={{ marginBottom: '10px' }}><a href="/datadock/users" style={{ color: '#fff', textDecoration: 'none' }}>Users</a></li>
                    <li style={{ marginBottom: '10px' }}><a href="/datadock/customers" style={{ color: '#fff', textDecoration: 'none' }}>Customers</a></li>
                </ul>
            </nav>
        </aside>
    );
}
