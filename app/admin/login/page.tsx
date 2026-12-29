
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (username === 'admin' && password === 'alyne123') {
      sessionStorage.setItem('alyne-admin', 'true');
      router.push('/admin');
    } else {
      setError('Username atau password salah.');
    }
  }

  return (
    <main className="min-h-screen w-full bg-[#F7F2EA] text-[#493629] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md bg-[#FFFCF7] border border-[#E8DCCB] rounded-3xl p-8 shadow-sm">
        <div className="text-center mb-8">
          <Link href="/" className="font-serif text-3xl tracking-[0.25em] font-bold text-[#493629]">
            ALYNE
          </Link>

          <p className="text-xs tracking-[0.3em] uppercase text-[#98765B] mt-4">
            Store Management
          </p>

          <h1 className="font-serif text-3xl mt-3 text-[#493629]">
            Admin Login
          </h1>

          <p className="text-sm text-[#806D5C] mt-2">
            Sign in to manage your store.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-[#493629]">Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full mt-2 p-3 rounded-xl border border-[#D8C5AE] bg-white text-[#493629] placeholder:text-[#B5A18C] outline-none focus:border-[#98765B]"
              placeholder="Enter username"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[#493629]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-2 p-3 rounded-xl border border-[#D8C5AE] bg-white outline-none focus:border-[#98765B]"
              placeholder="Enter password"
              required
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#493629] text-white py-3 rounded-full tracking-widest text-xs hover:bg-[#76563F] transition"
          >
            SIGN IN
          </button>
        </form>

        <Link
          href="/"
          className="block text-center text-sm text-[#806D5C] mt-6 hover:text-[#493629]"
        >
          Back to Store
        </Link>
      </div>
    </main>
  );
}
