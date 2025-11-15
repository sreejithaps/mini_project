import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'   
import { Outlet } from 'react-router'

function Layout() {
  return (
    <>
        <Navbar />
        <main className="min-h-screen bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-4">
            <Outlet />
        </main>
        <Footer />
    
    </>
  )
}

export default Layout