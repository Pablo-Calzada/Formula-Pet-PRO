import Header from './Header';

export default function AppShell({ children }: {children: React.ReactNode}) {
    return (
        <div className="flex h-screen bg-neutral-950 overflow-hidden font-sans">
            {/* <Sidebar/> */}
            <div className="flex flex-col flex-1 overflow-hidden">
                <Header />
                <main className="flex-1 overflow-y-auto p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}