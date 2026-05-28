import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Genres from './pages/Genres';
import Authors from './pages/Authors';
import AdminBooks from './pages/admin/Books';
import { Button, Dropdown, Avatar } from 'flowbite-react';
import { useEffect, useState } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();
  if (loading) return <div className="flex justify-center py-20">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !isAdmin) return <Navigate to="/" />;
  return children;
}

function App() {
  const { user, logout, isAdmin, loading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (loading) return <div className="flex justify-center items-center h-screen font-bold text-[#007979]">Initializing...</div>;

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Stable Custom Navbar */}
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link to="/" className="text-2xl font-black text-[#007979] tracking-tighter mr-8">BOOKSTORE</Link>
                
                {/* Desktop Menu with requested gap-10 */}
                <div className="hidden md:flex items-center gap-10">
                  <Link to="/" className="text-gray-600 hover:text-[#007979] font-medium transition-colors">Home</Link>
                  {isAdmin && (
                    <>
                      <Link to="/admin/books" className="text-gray-600 hover:text-[#007979] font-medium transition-colors">Inventory</Link>
                      <Link to="/admin/genres" className="text-gray-600 hover:text-[#007979] font-medium transition-colors">Genres</Link>
                      <Link to="/admin/authors" className="text-gray-600 hover:text-[#007979] font-medium transition-colors">Authors</Link>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4">
                {user ? (
                  <Dropdown
                    arrowIcon={false}
                    inline
                    label={
                      <Avatar alt="User settings" img={`https://ui-avatars.com/api/?name=${user.name}&background=007979&color=fff`} rounded />
                    }
                  >
                    <Dropdown.Header>
                      <span className="block text-sm font-bold">{user.name}</span>
                      <span className="block truncate text-xs text-gray-500">{user.email}</span>
                    </Dropdown.Header>
                    {isAdmin && (
                      <Dropdown.Item as={Link} to="/admin/books" className="font-bold text-[#007979]">Dashboard</Dropdown.Item>
                    )}
                    <Dropdown.Item onClick={logout} className="text-red-600">Sign out</Dropdown.Item>
                  </Dropdown>
                ) : (
                  <div className="flex items-center gap-3">
                    <Link to="/login" className="text-sm font-semibold text-gray-600 hover:text-[#007979]">Login</Link>
                    <Link to="/register" className="bg-[#007979] hover:bg-[#006060] text-white px-5 py-2 rounded-full text-sm font-bold transition-all">Sign Up</Link>
                  </div>
                )}
                
                {/* Mobile Toggle */}
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-b border-gray-100 py-4 px-4 space-y-3">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 font-medium">Home</Link>
              {isAdmin && (
                <>
                  <Link to="/admin/books" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 font-medium">Inventory</Link>
                  <Link to="/admin/genres" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 font-medium">Genres</Link>
                  <Link to="/admin/authors" onClick={() => setIsMenuOpen(false)} className="block text-gray-600 font-medium">Authors</Link>
                </>
              )}
            </div>
          )}
        </nav>

        <main className="flex-grow max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin/books" element={<ProtectedRoute adminOnly><AdminBooks /></ProtectedRoute>} />
            <Route path="/admin/genres" element={<ProtectedRoute adminOnly><Genres /></ProtectedRoute>} />
            <Route path="/admin/authors" element={<ProtectedRoute adminOnly><Authors /></ProtectedRoute>} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-gray-100 py-8 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} BookStore. All rights reserved.
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
