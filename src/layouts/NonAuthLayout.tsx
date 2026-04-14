import { Outlet } from 'react-router-dom'

const NonAuthLayout = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="p-6">
        <h1 className="text-3xl font-bold">MidNight Cinema Non Auth</h1>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default NonAuthLayout