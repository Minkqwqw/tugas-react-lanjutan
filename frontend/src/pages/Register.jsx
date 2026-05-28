import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Button, Label, TextInput, Alert } from 'flowbite-react';

export default function Register() {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Simple validation
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password, username);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-12 px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-[#007979] p-8 text-white text-center">
          <h1 className="text-3xl font-black tracking-tight uppercase">Join Us</h1>
          <p className="text-[#b3e0e0] mt-2">Start your reading journey today</p>
        </div>

        <div className="p-8">
          {error && <Alert color="failure" className="mb-6 rounded-xl">{error}</Alert>}
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <div className="mb-2 block">
                <Label htmlFor="name" value="Nama Lengkap" className="font-bold text-xs uppercase text-gray-400 tracking-widest" />
              </div>
              <TextInput
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="mb-2 block">
                <Label htmlFor="username" value="Username" className="font-bold text-xs uppercase text-gray-400 tracking-widest" />
              </div>
              <TextInput
                id="username"
                type="text"
                placeholder="johndoe123"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            
            <div>
              <div className="mb-2 block">
                <Label htmlFor="email" value="Email" className="font-bold text-xs uppercase text-gray-400 tracking-widest" />
              </div>
              <TextInput
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div>
              <div className="mb-2 block">
                <Label htmlFor="password" value="Password" className="font-bold text-xs uppercase text-gray-400 tracking-widest" />
              </div>
              <TextInput
                id="password"
                type="password"
                placeholder="Min. 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button 
              type="submit" 
              isProcessing={loading} 
              className="bg-[#007979] hover:bg-[#006060] enabled:hover:bg-[#006060] rounded-xl shadow-lg mt-2 font-bold"
            >
              Create Account
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-50 text-center">
            <p className="text-gray-500 text-sm">
              Already have an account? <Link to="/login" className="font-black text-[#007979] hover:underline">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
