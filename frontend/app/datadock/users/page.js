import DashboardLayout from '@/layout/DashboardLayout';
import UsersListView from '@/views/UsersListView';

export default function UsersPage() {
    return (
        <DashboardLayout>
            <UsersListView />
        </DashboardLayout>
    );
}