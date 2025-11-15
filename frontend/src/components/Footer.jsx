import React from 'react'

function Footer() {
  return (
    <>
    <footer className="bg-gray-800 text-gray-200 py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
            <div className="text-lg font-semibold">MyApp</div>

            <nav className="mt-3 md:mt-0">
                <ul className="flex space-x-4 text-sm">
                    <li><a href="#" className="hover:text-white">Home</a></li>
                    <li><a href="#" className="hover:text-white">About</a></li>
                    <li><a href="#" className="hover:text-white">Contact</a></li>
                </ul>
            </nav>

            <div className="mt-3 md:mt-0 text-sm">&copy; {new Date().getFullYear()} MyApp. All rights reserved.</div>
        </div>
    </footer>

    </>
  )
}

export default Footer