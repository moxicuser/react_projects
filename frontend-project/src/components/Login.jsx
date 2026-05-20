import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      if (isRegister) {
        await authService.register(username, email, password);
        setMessage('Account created. Login with the same username and password.');
        setIsRegister(false);
        setEmail('');
        setPassword('');
      } else {
        const response = await authService.login(username, password);
        login(response.data.user);
        navigate('/dashboard');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-emerald-950 p-4">
      <section className="w-full max-w-md rounded-lg bg-white p-8 shadow-xl">
        <h1 className="text-center text-3xl font-bold text-emerald-950">CCSMS</h1>
        <p className="mt-2 text-center text-sm text-slate-600">Tuzamurane Farmers Cooperative</p>

        {message && (
          <div className={`mt-6 rounded-md p-3 text-sm ${message.includes('created') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-500 focus:outline-none" />
          </div>

          {isRegister && (
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-500 focus:outline-none" />
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-emerald-500 focus:outline-none" />
          </div>

          <button disabled={loading} className="w-full rounded-md bg-emerald-700 py-2 font-semibold text-white hover:bg-emerald-800 disabled:bg-slate-400">
            {loading ? 'Processing...' : isRegister ? 'Create Account' : 'Login'}
          </button>
        </form>

        <button onClick={() => setIsRegister((value) => !value)} className="mt-5 w-full text-sm font-semibold text-emerald-700 hover:text-emerald-900">
          {isRegister ? 'Back to login' : 'Create a login account'}
        </button>
      </section>
    </main>
  );
};

export default Login;
