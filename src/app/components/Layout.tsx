import { Outlet, Link, useLocation, useNavigate } from "react-router";
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  Award,
  Bell,
  FileBarChart,
  User,
  LogOut,
  Leaf,
  Menu,
  X
} from "lucide-react";
import { facultyProfile } from "../data/mockData";
import { useState, useEffect } from "react";

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: PlusCircle, label: 'Add Activity', path: '/dashboard/add-activity' },
  { icon: FileText, label: 'My Activities', path: '/dashboard/my-activities' },
  { icon: Award, label: 'Scores & Evaluation', path: '/dashboard/scores' },
  
  { icon: User, label: 'Profile', path: '/dashboard/profile' },
];

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Check authentication on mount and location change
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [location.pathname, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F5F7F5]">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-64 bg-white border-r border-gray-200 shadow-sm">
        <div className="flex h-full flex-col">
          {/* Logo & Title */}
          <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5 bg-gradient-to-r from-[#388E3C] to-[#2E7D32]">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <Leaf className="h-6 w-6 text-[#388E3C]" />
            </div>
            <div>
              <h2 className="text-white text-sm">Green Campus</h2>
              <p className="text-xs text-green-100">Faculty Portal</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-[#C8E6C9] text-[#388E3C]'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="border-t border-gray-200 p-3">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 transition-all duration-200 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-[#388E3C]" />
          <h2 className="text-[#388E3C]">Green Campus</h2>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-5 bg-gradient-to-r from-[#388E3C] to-[#2E7D32]">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                  <Leaf className="h-6 w-6 text-[#388E3C]" />
                </div>
                <div>
                  <h2 className="text-white text-sm">Green Campus</h2>
                  <p className="text-xs text-green-100">Faculty Portal</p>
                </div>
              </div>

              <nav className="flex-1 space-y-1 px-3 py-4">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                        isActive
                          ? 'bg-[#C8E6C9] text-[#388E3C]'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-gray-200 p-3">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 transition-all duration-200 hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 hidden lg:flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm">
          <h1 className="text-gray-800">Faculty Coordinator Portal</h1>
          <div className="flex items-center gap-4">
            <Link to="/dashboard/notifications" className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#388E3C] to-[#2E7D32] flex items-center justify-center text-white text-sm">
                {facultyProfile.avatar}
              </div>
              <div>
                <p className="text-sm text-gray-900">{facultyProfile.name}</p>
                <p className="text-xs text-gray-500">{facultyProfile.department}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
