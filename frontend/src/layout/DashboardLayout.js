const DashboardLayout = ({ children }) => {
    return (
        <div style={{ display: 'flex', height: '100vh' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                <Header />
                <main style={{
                    padding: '20px',
                    flex: 1,
                    minHeight: 0,        // ← Allows flex child to shrink below content size
                    overflow: 'hidden',  // ← Prevents main from expanding beyond viewport
                    display: 'flex',     // ← Needed so TableContainer fills the space
                    flexDirection: 'column'
                }}>
                    {children}
                </main>
            </div>
        </div>
    );
};