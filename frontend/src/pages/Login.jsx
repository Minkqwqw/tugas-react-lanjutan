import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Button, Label, TextInput, Alert, Checkbox } from 'flowbite-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'The credentials you entered are incorrect.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-12 px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-primary-500 p-8 text-white text-center">
          <h1 className="text-3xl font-black tracking-tight">Welcome Back</h1>
          <p className="text-primary-100 mt-2">Login to manage your bookshelf</p>
        </div>
        
        <div className="p-8">
          {error && <Alert color="failure" className="mb-6 rounded-xl">{error}</Alert>}
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <div className="mb-2 block">
                <Label htmlFor="email" value="Email or Username" className="font-semibold text-gray-700" />
              </div>
              <TextInput
                id="email"
                type="text"
                placeholder="admin / user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded-xl shadow-sm"
              />
            </div>
            
            <div>
              <div className="mb-2 block">
                <Label htmlFor="password" value="Password" className="font-semibold text-gray-700" />
              </div>
              <TextInput
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="rounded-xl shadow-sm"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" className="text-primary-500 focus:ring-primary-500" />
                <Label htmlFor="remember" className="text-gray-500 text-sm">Remember me</Label>
              </div>
              <a href="#" className="text-sm font-bold text-primary-600 hover:underline">Forgot?</a>
            </div>

            <Button 
              type="submit" 
              isProcessing={loading} 
              className="bg-primary-500 hover:bg-primary-600 enabled:hover:bg-primary-600 py-1 rounded-xl shadow-lg transition-all"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-50 text-center">
            <p className="text-gray-500 text-sm">
              New to BookStore? <Link to="/register" className="font-black text-primary-600 hover:underline">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
