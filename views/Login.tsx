import React, { useState } from 'react';
import { User, THEME } from '../types';
import { Loader2 } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('luoyuan881105');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate Network Delay
    setTimeout(() => {
      if (username === 'luoyuan881105' && password === '123456') {
        const mockUser: User = {
          id: 'u_001',
          username: 'Luoyuan',
          humilityScore: 50,
          empathyHistory: []
        };
        onLoginSuccess(mockUser);
      } else {
        setError('Invalid credentials. The Gate of Dreams remains closed.');
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-20">
      <div className="glass-card w-full max-w-md p-8 rounded-2xl border-t border-[#DAA520]/30 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#DAA520]/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#3CB371]/10 rounded-full blur-2xl"></div>

        <div className="text-center mb-8 relative z-10">
          <h1 className="text-4xl font-serif-sc text-[#DAA520] mb-2 tracking-widest">造梦府</h1>
          <p className="text-sm text-gray-400 font-light tracking-wide uppercase">Dream Forge Nexus</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6 relative z-10">
          <div>
            <label className="block text-xs font-serif-sc text-[#DAA520] mb-2">通行证 | IDENTITY</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 text-[#E5E5E5] focus:border-[#3CB371] focus:outline-none transition-colors"
              placeholder="Username"
            />
          </div>
          <div>
            <label className="block text-xs font-serif-sc text-[#DAA520] mb-2">密钥 | KEY</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 text-[#E5E5E5] focus:border-[#3CB371] focus:outline-none transition-colors"
              placeholder="Password"
            />
          </div>

          {error && (
            <div className="text-red-400 text-xs text-center font-light animate-pulse">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#DAA520] to-[#B8860B] text-black font-bold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'ENTER | 入梦'}
          </button>
        </form>
        
        <div className="mt-8 text-center">
           <p className="text-[10px] text-gray-600">齐物 · 共生 · 演化</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
