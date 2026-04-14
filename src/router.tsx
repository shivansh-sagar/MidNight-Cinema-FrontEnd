import { createBrowserRouter } from 'react-router-dom'
import AuthLayout from './layouts/AuthLayout'
import NonAuthLayout from './layouts/NonAuthLayout'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'

const router = createBrowserRouter([
  {
    path: '/',
    element: <NonAuthLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
    ],
  },
  {
    path: '/dashboard',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
])

export default router
