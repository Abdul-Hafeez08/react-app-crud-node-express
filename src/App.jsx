import React from 'react'
import { Navigate, createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './AppLayout'
import Home from './layouts/pages/Home'
import About from './layouts/pages/About'
import Contact from './layouts/pages/Contact'
import Dashboard from './layouts/pages/Dashboard'
import Users from './layouts/dashboardLayouts/Users'
import Settings from './layouts/dashboardLayouts/Settings'
import Login from './Folder/Login'
import Welcome from './Folder/Welcome'
import Register from './Folder/Register'
import { getToken } from './Folder/auth'

function ProtectedRoute({ children }) {
  return getToken() ? children : <Navigate to="/" replace />
}

export default function App() {

  const router = createBrowserRouter([

    {
      path: '/',
      element: <Login />
    },
    {
      path: '/register',
      element: <Register />
    },
    {
      path: '/welcome',
      element: <ProtectedRoute><Welcome /></ProtectedRoute>
    },

    {
      path: '/a',
      element: <AppLayout />,
      children: [
        {
          path: '',
          element: <Home />
        },
        {
          path: 'about',
          element: <Settings />
        },
        {
          path: 'contact',
          element: <Users />
        },
      ]
    },
    {
      path: 'dashboard',
      element: <Dashboard />,
      children: [
        {
          path: "users",
          element: <Users />
        },
        {
          path: "settings",
          element: <Settings />
        },
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router} />
    </div>

  )
}
