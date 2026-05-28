import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Genres from './pages/Genres';
import Authors from './pages/Authors';
import AdminBooks from './pages/admin/Books';
import { Button, Navbar, Dropdown, Avatar } from 'flowbite-react';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <div className="text-center mt-10 p-5 font-bold">Loading app state...</div>;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !isAdmin) return <Navigate to="/" />;

  return children;
}

function App() {
  const { user, logout, isAdmin, loading } = useAuth();

  if (loading) return <div className="text-center mt-20 text-xl font-bold">Initializing BookStore...</div>;

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar fluid rounded border>
          <Navbar.Brand as={Link} to="/">
            <span className="self-center whitespace-nowrap text-xl font-bold dark:text-white">BookStore</span>
          </Navbar.Brand>
          <div className="flex md:order-2">
            {user ? (
              <Dropdown
                arrowIcon={false}
                inline
                label={
                  <Avatar alt="User settings" img="https://ui-avatars.com/api/?name=" rounded />
                }
              >
                <Dropdown.Header>
                  <span className="block text-sm">{user.name}</span>
                  <span className="block truncate text-sm font-medium">{user.email}</span>
                </Dropdown.Header>
                {isAdmin && (
                  <>
                    <Dropdown.Item onClick={() => window.location.href='/admin/books'}>Admin Books</Dropdown.Item>
                    <Dropdown.Item onClick={() => window.location.href='/admin/genres'}>Admin Genres</Dropdown.Item>
                    <Dropdown.Item onClick={() => window.location.href='/admin/authors'}>Admin Authors</Dropdown.Item>
                    <Dropdown.Divider />
                  </>
                )}
                <Dropdown.Item onClick={logout}>Sign out</Dropdown.Item>
              </Dropdown>
            ) : (
              <div className="flex gap-2">
                <Link to="/login">
                  <Button color="gray" size="sm">Login</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Register</Button>
                </Link>
              </div>
            )}
            <Navbar.Toggle />
          </div>
          <Navbar.Collapse>
            <Navbar.Link as={Link} to="/" active>Home</Navbar.Link>
            {isAdmin && (
              <Navbar.Link as={Link} to="/admin/books" className="text-blue-600 font-bold">Admin Dashboard</Navbar.Link>
            )}
          </Navbar.Collapse>
        </Navbar>

        <main className="flex-grow max-w-screen-xl mx-auto p-4 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Admin Routes */}
            <Route path="/admin/books" element={<ProtectedRoute adminOnly><AdminBooks /></ProtectedRoute>} />
            <Route path="/admin/genres" element={<ProtectedRoute adminOnly><Genres /></ProtectedRoute>} />
            <Route path="/admin/authors" element={<ProtectedRoute adminOnly><Authors /></ProtectedRoute>} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t p-4 text-center text-gray-500 text-sm mt-10">
          &copy; 2026 BookStore E-Commerce. All rights reserved.
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
