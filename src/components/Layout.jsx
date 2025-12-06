export function Layout({ children }) {
    return (
        <div className="min-h-screen bg-neutral-50/50">
            <div className="max-w-6xl mx-auto p-6 md:p-12 lg:p-16">
                {children}
            </div>
        </div>
    );
}
