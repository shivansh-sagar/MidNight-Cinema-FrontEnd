import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
    return (
        <div className="min-h-screen bg-black text-white">
            <nav className="p-4 border-b border-gray-800">
                <h2 className="text-2xl font-bold text-red-600">MidNight Cinema Auth</h2>
            </nav>
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default AuthLayout