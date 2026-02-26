import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Assets from './pages/Assets'

function App() {
    return (
        <BrowserRouter>
            <div className='min-h-screen bg-gray-50'>
                <nav className='bg-white shadow'>
                    <div className='max-w-7xl mx-auto px-8 py-4'>
                        <div className='flex gap-8'>
                            <Link
                                to='/dashboard'
                                className='text-lg font-semibold hover:text-blue-600 transition'
                            >
                                Dashboard
                            </Link>
                            <Link
                                to='/assets'
                                className='text-lg font-semibold hover:text-blue-600 transition'
                            >
                                Assets
                            </Link>
                        </div>
                    </div>
                </nav>
                <Routes>
                    <Route
                        path='/'
                        element={<Navigate to='/dashboard' replace />}
                    />
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='/assets' element={<Assets />} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
