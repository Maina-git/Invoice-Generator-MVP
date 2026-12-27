
import React from 'react';
import { ChevronDown, UserRound, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileDropdown = ({
    isOpen,
    onToggle,
    avatar,
    companyName,
    email,
    onLogout
}) => {

    const navigate = useNavigate();

    return (
        <div className="relative">

            {/* Profile Button */}
            <button
                onClick={onToggle}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-violet-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-violet-200"
            >

                {/* Avatar */}
                {avatar ? (
                    <img
                        src={avatar}
                        alt="Avatar"
                        className="w-10 h-10 rounded-full object-cover border-2 border-violet-200"
                    />
                ) : (
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-purple-700 shadow-sm">
                        <span className="text-white text-sm font-bold">
                            {companyName?.charAt(0).toUpperCase() || 'U'}
                        </span>
                    </div>
                )}

                {/* Company Details */}
                <div className="hidden sm:block text-left">
                    <p className="text-sm font-semibold text-gray-800">
                        {companyName}
                    </p>
                    <p className="text-xs text-gray-500">
                        {email}
                    </p>
                </div>

                {/* Dropdown Icon */}
                <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-violet-600' : ''
                    }`}
                />

            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-xl shadow-gray-200/70 border border-gray-100 overflow-hidden z-50">

                    {/* Dropdown Header */}
                    <div className="px-5 py-4 bg-gradient-to-br from-violet-50 to-purple-50 border-b border-violet-100">

                        <p className="text-sm font-bold text-gray-800">
                            {companyName}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                            {email}
                        </p>

                    </div>

                    {/* View Profile */}
                    <div className="p-2">

                        <button
                            onClick={() => navigate('/profile')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-violet-50 hover:text-violet-700 transition-colors duration-200"
                        >
                            <UserRound className="w-5 h-5 text-violet-600" />
                            View Profile
                        </button>

                    </div>

                    {/* Sign Out */}
                    <div className="p-2 border-t border-gray-100">

                        <button
                            onClick={onLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors duration-200"
                        >
                            <LogOut className="w-5 h-5" />
                            Sign Out
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
};

export default ProfileDropdown;
