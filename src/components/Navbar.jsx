import React, { useState, useEffect } from 'react'
import logo from '../assets/Frame 2.png'
import { NavLink, useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation(); // Untuk mobile menu active state

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Program', path: '/program' },
        { name: 'Projects', path: '/projects' },
        { name: 'Testimonials', path: '/testimonials' },
        { name: 'Contact', path: '/contact' }
    ]

    // Efek scroll untuk navbar
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Prevent body scroll ketika mobile menu open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isMobileMenuOpen])

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
                : 'bg-white/90 backdrop-blur-sm py-4'
                }`}>
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="flex justify-between items-center">

                        {/* Logo */}
                        <div>
                            <img src={logo} alt="nav" className="h-10 w-auto" />
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `text-gray-700 hover:text-blue-600 font-medium transition-colors duration-300 relative group ${isActive ? 'text-blue-600' : ''}`
                                    }
                                >
                                    {item.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                                </NavLink>
                            ))}
                        </div>


                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                        >
                            <div className="relative w-6 h-6">
                                <span className={`absolute top-1 left-0 w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 top-3' : ''
                                    }`}></span>
                                <span className={`absolute top-3 left-0 w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''
                                    }`}></span>
                                <span className={`absolute top-5 left-0 w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 top-3' : ''
                                    }`}></span>
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ${isMobileMenuOpen
                ? 'bg-black/30 backdrop-blur-sm'
                : 'bg-transparent pointer-events-none'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Content */}
            <div className={`md:hidden fixed top-0 right-0 bottom-0 z-50 w-4/5 max-w-sm bg-white shadow-2xl transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                }`}>
                <div className="h-full flex flex-col">
                    {/* Menu Header */}
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <img src={logo} alt="nav" className="h-10 w-auto" />
                                <span className="text-xl font-bold text-gray-900">RUANG EKSPRESI</span>
                            </div>
                            <button
                                className="p-2 hover:bg-gray-100 rounded-lg"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Menu Items */}
                    <div className="flex-1 overflow-y-auto p-6">
                        <div className="space-y-2">
                            <div className="space-y-1">
                                {navItems.map((item) => (
                                    <NavLink
                                        key={item.name}
                                        to={item.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `block px-4 py-3 rounded-lg transition-colors ${isActive
                                                ? 'bg-blue-50 text-blue-600 font-semibold'
                                                : 'text-gray-700 hover:bg-gray-100'
                                            }`
                                        }
                                    >
                                        <div className="flex items-center justify-between">
                                            <span>{item.name}</span>
                                            {location.pathname === item.path && (
                                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                            )}
                                        </div>
                                    </NavLink>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-gray-200">
                            <button className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg flex items-center justify-center mb-4">
                                Join Now
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>

                            <div className="text-center text-gray-600">
                                <p className="mb-2">📧 info@ruangekspresi.com</p>
                                <p>📱 +62 812 3456 7890</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </>

    )
}

export default Navbar;