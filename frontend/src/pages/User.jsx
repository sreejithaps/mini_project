import React from 'react'

import {registerUser} from '../api/index.js'


export default function User() {
const [form, setForm] = React.useState({
    name: '',
    email: '',
    password: '',
    role: 'User',
})
const [submitted, setSubmitted] = React.useState(false)

const handleChange = (e) => {
    const { name, value } = e.target
    setForm((p) => ({ ...p, [name]: value }))
}

const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password.length < 8) {
        alert('Password must be at least 8 characters')
        return
    }
    setSubmitted(true)
    registerUser(form)

    
}

return (
    <>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
                <div className="flex flex-col items-center mb-6">
                    <svg
                        className="h-12 w-12 text-indigo-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zM12 14v7" />
                    </svg>
                    <h2 className="mt-4 text-2xl font-extrabold text-gray-900">Create your account</h2>
                    <p className="mt-1 text-sm text-gray-600">Sign up to get started with your account.</p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                            Name
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Jane Doe"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            minLength={8}
                            value={form.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                        <p className="mt-1 text-xs text-gray-500">Minimum 8 characters</p>
                    </div>

                    <fieldset className="mt-1">
                        <legend className="text-sm font-medium text-gray-700">Role</legend>
                        <div className="mt-2 flex items-center space-x-6">
                            <label className="inline-flex items-center">
                                <input
                                    type="radio"
                                    name="role"
                                    value="Admin"
                                    checked={form.role === 'Admin'}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-indigo-600 border-gray-300"
                                />
                                <span className="ml-2 text-sm text-gray-700">Admin</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="radio"
                                    name="role"
                                    value="User"
                                    checked={form.role === 'User'}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-indigo-600 border-gray-300"
                                />
                                <span className="ml-2 text-sm text-gray-700">User</span>
                            </label>
                        </div>
                    </fieldset>

                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Create account
                        </button>
                    </div>
                </form>

                {submitted && (
                    <p className="mt-6 text-center text-sm text-green-600">Registration submitted (demo)</p>
                )}

                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account? <a href="#" className="text-indigo-600 hover:underline">Sign in</a>
                </p>
            </div>
        </div>
    </>
)
}


