import React from 'react'

function Navbar() {  
const [isLoggedIn, setIsLoggedIn] = React.useState(false);

React.useEffect(() => {
    const session = localStorage.getItem('authToken');
    console.log('Session token:', session);
    setIsLoggedIn(!!session);
}, []);

const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsLoggedIn(false);
    window.location.href = '/';
};
    
return (
    <header className="w-full bg-linear-to-r from-indigo-600 to-purple-600 dark:from-gray-900 dark:to-gray-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                {/* Brand */}
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-white bg-opacity-20 backdrop-blur-md flex items-center justify-center font-bold text-lg hover:bg-opacity-30 transition">
                        E
                    </div>
                    <div className="hidden sm:block">
                        <span className="font-bold text-lg"></span>
                        <div className="text-xs text-indigo-100">Mini Project</div>
                    </div>
                </div>

                {/* Desktop nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    <a href="/" className="text-sm font-medium hover:text-indigo-200 transition duration-200">Home</a>
                    <a href="#" className="text-sm font-medium hover:text-indigo-200 transition duration-200">About</a>
                    <a href="/user" className="text-sm font-medium hover:text-indigo-200 transition duration-200">User</a>
                    <a href="#" className="text-sm font-medium hover:text-indigo-200 transition duration-200">Contact</a>
                    {isLoggedIn ? (
                        <button
                            onClick={handleLogout}
                            className="text-sm font-medium hover:text-indigo-200 transition duration-200"
                        >
                            Logout
                        </button>
                    ) : (
                        <a href="/" className="text-sm font-medium hover:text-indigo-200 transition duration-200">Login</a>
                    )}

                </nav>

                {/* Right controls */}
                {/* <div className="flex items-center space-x-3">
                    <div className="hidden sm:flex items-center bg-white bg-opacity-20 backdrop-blur-md rounded-lg px-3 py-2 focus-within:bg-opacity-30 transition">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                        </svg>
                        <input
                            className="ml-2 bg-transparent placeholder-white placeholder-opacity-70 outline-none text-sm w-32 sm:w-48 text-white"
                            placeholder="Search..."
                            aria-label="Search"
                        />
                    </div>

                    <button
                        onClick={() => {
                            const root = document.documentElement;
                            if (root.classList.contains('dark')) {
                                root.classList.remove('dark');
                                try { localStorage.setItem('theme', 'light'); } catch (e) {}
                            } else {
                                root.classList.add('dark');
                                try { localStorage.setItem('theme', 'dark'); } catch (e) {}
                            }
                        }}
                        className="p-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 transition duration-200"
                        aria-label="Toggle color mode"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4.22 4.22a1 1 0 011.42 0L6.64 5.2a1 1 0 11-1.42 1.42L4.22 5.64a1 1 0 010-1.42zM2 10a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zM4.22 15.78a1 1 0 010-1.42L5.2 13.36a1 1 0 011.42 1.42l-1.0 1.0a1 1 0 01-1.42 0zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM15.78 15.78a1 1 0 01-1.42 0l-1.0-1.0a1 1 0 011.42-1.42l1.0 1.0a1 1 0 010 1.42zM17 9a1 1 0 100 2h1a1 1 0 100-2h-1zM15.78 4.22a1 1 0 00-1.42 0l-1.0 1.0a1 1 0 101.42 1.42l1.0-1.0a1 1 0 000-1.42zM10 6a4 4 0 100 8 4 4 0 000-8z" />
                        </svg>
                    </button>

                    <input id="menu-toggle" type="checkbox" className="peer hidden" />
                    <label htmlFor="menu-toggle" className="p-2 md:hidden rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 cursor-pointer transition duration-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </label>
                </div> */}
            </div>

            {/* Mobile nav */}
            <nav className="peer-checked:block hidden md:hidden pb-4">
                <ul className="flex flex-col space-y-1">
                    <li><a href="/" className="block px-3 py-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition">Home</a></li>
                    <li><a href="#" className="block px-3 py-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition">About</a></li>
                    <li><a href="/user" className="block px-3 py-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition">Docs</a></li>
                    <li><a href="#" className="block px-3 py-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition">Contact</a></li>
                </ul>
            </nav>
        </div>
    </header>
)
}

export default Navbar