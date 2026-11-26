import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter, RouterProvider, Outlet } from 'react-router'

import Main from './views/main/Main.tsx'
import Admin from './views/admin/Admin.tsx'
import About from './views/about/About.tsx'
import Header from './components/header/Header'
import Auth from './views/auth/Auth.tsx'

const Layout = () => {
  return (
    <>
      <Header />
      <main style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        <Outlet />
      </main>
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Main /> },
      { path: 'admin', element: <Admin /> },
      { path: 'about', element: <About /> },
      { path: 'auth', element: <Auth />},
    ],
  },
])
 
createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)