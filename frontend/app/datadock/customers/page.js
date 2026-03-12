import DashboardLayout from '@/layout/DashboardLayout';
import CustomersListView from '@/views/CustomersListView';

export default function CustomersPage() {
    return (
        <DashboardLayout>
            <CustomersListView />
        </DashboardLayout>
    );
}