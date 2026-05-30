import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bell, Menu, X, LayoutDashboard, Users, Activity, Search } from "lucide-react";
import Logo from "./Logo";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", path: "/", icon: LayoutDashboard },
    { label: "Flocks", path: "/flocks", icon: Users },
    { label: "Activities", path: "/activities", icon: Activity },
    { label: "Search & Filter", path: "/search", icon: Search },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/" || location.pathname === "/dashboard";
    }
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-b from-[#FFF5EE] to-white border-b border-[#FFE3D1]/45 backdrop-blur-md shadow-sm">
        <div className="w-full px-4 sm:px-6 md:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Left: Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0">
                <Logo />
              </Link>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4">
              {/* Notification Bell */}
              <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#e74728] rounded-full"></span>
              </button>

              {/* User Profile */}
              <div className="hidden sm:flex items-center gap-3 pl-2 border-l border-slate-200">
                <div className="w-10 h-10 bg-gradient-to-br from-[#ef7f23] to-[#e74728] rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-md">
                  A
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-800">Ankit</p>
                  <p className="text-[10px] text-slate-500">Super Admin</p>
                </div>
              </div>

              {/* Mobile Menu Toggle Button */}
              <div className="flex items-center md:hidden pl-2 border-l border-slate-200 sm:border-0 sm:pl-0">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 text-slate-500 hover:text-slate-700 focus:outline-none"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#FFE3D1]/45 bg-white px-4 pt-2 pb-4 space-y-1 shadow-lg absolute top-20 left-0 right-0 z-50">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl text-base font-medium transition ${
                    active
                      ? "bg-[#FFF5EE] text-[#e74728]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
            
            {/* Mobile Profile Section */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between px-3 sm:hidden">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#ef7f23] to-[#e74728] rounded-full flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Ankit</p>
                  <p className="text-xs text-slate-500">Super Admin</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Split Layout */}
      <div className="flex flex-1 w-full mx-auto">
        {/* Left Side Navigation (Desktop Only) */}
        <aside className="hidden md:block w-64 bg-[#fffdfb] border-r border-[#FFE3D1]/30 p-6 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto flex-shrink-0">
          <nav className="space-y-2">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-sm font-bold tracking-tight transition duration-150 ease-in-out ${
                    active
                      ? "bg-[#FFF5EE] text-[#e74728]"
                      : "text-slate-600 hover:bg-[#FFF9F6] hover:text-slate-900"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${active ? "text-[#e74728]" : "text-slate-400"}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Content Container */}
        <main className="flex-1 min-w-0 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
