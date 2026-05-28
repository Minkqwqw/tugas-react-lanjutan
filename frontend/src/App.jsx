import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Genres from './pages/Genres';
import Authors from './pages/Authors';
import AdminBooks from './pages/admin/Books';
import { Button, Navbar, Dropdown, Avatar } from 'flowbite-react';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div></div>;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !isAdmin) return <Navigate to="/" />;

  return children;
}

function App() {
  const { user, logout, isAdmin, loading } = useAuth();

  if (loading) return <div className="flex justify-center items-center h-screen bg-gray-50"><div className="animate-pulse text-primary-500 font-bold text-xl">Loading BookStore...</div></div>;

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar fluid className="bg-white/90 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100 px-4 py-3">
          <Navbar.Brand as={Link} to="/" className="flex items-center gap-2">
            <div className="bg-primary-500 p-1.5 rounded-lg shadow-inner">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            </div>
            <span className="self-center whitespace-nowrap text-2xl font-black tracking-tighter text-primary-500">BOOK<span className="text-primary-400">STORE</span></span>
          </Navbar.Brand>
          
          <div className="flex md:order-2 gap-3">
            {user ? (
              <Dropdown
                arrowIcon={false}
                inline
                label={
                  <Avatar alt="User settings" img={`https://ui-avatars.com/api/?name=${user.name}&background=007979&color=fff`} rounded className="ring-2 ring-primary-100" />
                }
              >
                <Dropdown.Header>
                  <span className="block text-sm font-bold text-gray-900">{user.name}</span>
                  <span className="block truncate text-xs text-gray-500">{user.email}</span>
                </Dropdown.Header>
                {isAdmin && (
                  <>
                    <Dropdown.Header className="bg-gray-50/50 py-1"><span className="text-[10px] font-bold text-primary-500 uppercase tracking-widest">Admin Control</span></Dropdown.Header>
                    <Dropdown.Item as={Link} to="/admin/books">Manage Inventory</Dropdown.Item>
                    <Dropdown.Item as={Link} to="/admin/genres">Manage Genres</Dropdown.Item>
                    <Dropdown.Item as={Link} to="/admin/authors">Manage Authors</Dropdown.Item>
                    <Dropdown.Divider />
                  </>
                )}
                <Dropdown.Item onClick={logout} className="text-red-600 font-medium">Sign out</Dropdown.Item>
              </Dropdown>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="text-sm font-semibold text-gray-600 hover:text-primary-500 transition-colors hidden sm:block">Login</Link>
                <Link to="/register" className="btn-primary py-1.5 px-5 text-sm rounded-full">Sign Up</Link>
              </div>
            )}
            <Navbar.Toggle />
          </div>
          
          <Navbar.Collapse className="[&>ul]:md:gap-10 [&>ul]:gap-2">
            <Navbar.Link as={Link} to="/" className="text-base font-medium transition-all hover:text-primary-500">Home</Navbar.Link>
            <Navbar.Link href="#" className="text-base font-medium transition-all hover:text-primary-500">Categories</Navbar.Link>
            <Navbar.Link href="#" className="text-base font-medium transition-all hover:text-primary-500">New Arrivals</Navbar.Link>
            {isAdmin && (
              <Navbar.Link as={Link} to="/admin/books" className="text-primary-500 font-extrabold border-b-2 border-primary-500 md:border-none hover:bg-primary-50 md:hover:bg-transparent">Dashboard</Navbar.Link>
            )}
          </Navbar.Collapse>
        </Navbar>

        <main className="flex-grow w-full py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Admin Routes */}
              <Route path="/admin/books" element={<ProtectedRoute adminOnly><AdminBooks /></ProtectedRoute>} />
              <Route path="/admin/genres" element={<ProtectedRoute adminOnly><Genres /></ProtectedRoute>} />
              <Route path="/admin/authors" element={<ProtectedRoute adminOnly><Authors /></ProtectedRoute>} />
            </Routes>
          </div>
        </main>
        
        <footer className="bg-white border-t border-gray-100 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-2">
                <span className="text-2xl font-black tracking-tighter text-primary-500 mb-4 block">BOOK<span className="text-primary-400">STORE</span></span>
                <p className="text-gray-500 max-w-sm">The world's largest collection of literature, now available at your fingertips. Discover, read, and grow with us.</p>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-gray-900">Explore</h4>
                <ul className="space-y-2 text-gray-500">
                  <li><a href="#" className="hover:text-primary-500 transition-colors">All Books</a></li>
                  <li><a href="#" className="hover:text-primary-500 transition-colors">Categories</a></li>
                  <li><a href="#" className="hover:text-primary-500 transition-colors">Special Offers</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-gray-900">Account</h4>
                <ul className="space-y-2 text-gray-500">
                  <li><Link to="/login" className="hover:text-primary-500 transition-colors">Login</Link></li>
                  <li><Link to="/register" className="hover:text-primary-500 transition-colors">Create Account</Link></li>
                  <li><a href="#" className="hover:text-primary-500 transition-colors">Settings</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-100 mt-12 pt-8 text-center text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} BookStore. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
