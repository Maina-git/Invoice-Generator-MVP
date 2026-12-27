
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import ProfileDropdown from '../layout/ProfileDropdown';

const Header = () => {

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

    const isAuthenticated = true;

    const user = {
        name: "Alex",
        email: "alex@timetoprogram.com",
        avatar: ""
    };

    const logout = () => {
        console.log("Logging out...");
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
            isScrolled
                ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-violet-100'
                : 'bg-gray-50/95'
        }`}>

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 shadow-md shadow-violet-200">
                            <FileText className="w-6 h-6 text-white" />
                        </div>

                        <span className="text-xl font-bold tracking-tight text-gray-900">
                            AI <span className="text-violet-700">Invoice</span> App
                        </span>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-9">
                        <a href="#features" className="text-sm font-medium text-gray-600 hover:text-violet-700 transition-colors">
                            Features
                        </a>

                        <a href="#features" className="text-sm font-medium text-gray-600 hover:text-violet-700 transition-colors">
                            Testimonials
                        </a>

                        <a href="#features" className="text-sm font-medium text-gray-600 hover:text-violet-700 transition-colors">
                            FAQ
                        </a>
                    </div>

                    {/* Authentication */}
                    <div className="hidden md:flex items-center gap-4">

                        {isAuthenticated ? (

                            <ProfileDropdown
                                isOpen={profileDropdownOpen}
                                onToggle={() => {
                                    setProfileDropdownOpen(prev => !prev);
                                }}
                                avatar={user.avatar}
                                companyName={user.name}
                                email={user.email}
                                onLogout={logout}
                            />

                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-sm font-semibold text-gray-700 hover:text-violet-700 transition-colors"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/signup"
                                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}

                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(prev => !prev)}
                            className="p-2 rounded-lg text-gray-700 hover:bg-violet-100 hover:text-violet-700 transition-colors"
                        >
                            {isMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>

                </div>
            </div>
        </header>
    );
};

export default Header;
