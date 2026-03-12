import Header from '../components/Header/Header';
import Sidebar from '../components/Sidebar/Sidebar';

const DashboardLayout = ({ children }) => {
    return (
        <div style={{ display: 'flex', height: '100vh' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Header />
                <main style={{ padding: '20px', flex: 1 }}>{children}</main>
            </div>
        </div>
    );
};

export default DashboardLayout;