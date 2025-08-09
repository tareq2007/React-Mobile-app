import React, { useState } from 'react';

const Login = ({ page = "login" }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Example POST to Django API
    fetch('http://localhost:8000/api/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setMessages([{ text: data.error, type: 'error' }]);
        } else {
          setMessages([{ text: 'Login successful!', type: 'success' }]);
        }
      })
      .catch(() => setMessages([{ text: 'Server error', type: 'error' }]));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#e0e5ec] dark:bg-[#1f2937]">
      <div className="bg-[#e0e5ec] dark:bg-[#2d3748] p-10 rounded-3xl shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] dark:shadow-[10px_10px_30px_#1a202c,-10px_-10px_30px_#2d3748] w-full max-w-md transition duration-300">

        {/* Logo & Heading */}
        <div className="text-center mb-6">
          <img src="/images/cart.png" alt="Logo" className="w-12 h-12 rounded-full mx-auto mb-4 drop-shadow" />
          <h2 className="text-3xl font-semibold text-gray-700 dark:text-white">
            {page === 'register' ? 'Register an Account' : 'Account Login'}
          </h2>
          <p className="text-gray-500 dark:text-gray-300 text-sm mt-1">
            {page === 'register' ? 'Create a new developer account' : 'Hello Developer, Welcome Back!'}
          </p>
        </div>

        {/* Messages */}
        {messages.length > 0 && (
          <div className="mb-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-md text-white ${
                  msg.type === 'success'
                    ? 'bg-green-500'
                    : msg.type === 'error'
                    ? 'bg-red-500'
                    : 'bg-blue-500'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {page === 'register' ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Username</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-xl bg-[#e0e5ec] dark:bg-[#2d3748] shadow-inner border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-2 rounded-xl bg-[#e0e5ec] dark:bg-[#2d3748] shadow-inner border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:text-white"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full px-4 py-2 rounded-xl bg-[#e0e5ec] dark:bg-[#2d3748] shadow-inner border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 rounded-xl bg-[#e0e5ec] dark:bg-[#2d3748] shadow-inner border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                />
              </div>
            </>
          )}

          <div>
            <button
              type="submit"
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-xl shadow-[5px_5px_15px_#bebebe,-5px_-5px_15px_#ffffff] dark:shadow-[5px_5px_15px_#1a202c,-5px_-5px_15px_#2d3748] transition"
            >
              {page === 'register' ? 'Sign Up' : 'Log In'}
            </button>
          </div>
        </form>

        {/* Links */}
        <div className="text-center mt-6 text-sm text-gray-600 dark:text-gray-300">
          {page === 'register' ? (
            <>
              Already have an account?{' '}
              <a href="/login" className="text-indigo-600 hover:underline">Log In</a>
            </>
          ) : (
            <>
              Don’t have an account?{' '}
              <a href="/register" className="px-4 py-2 text-dark rounded-lg shadow hover:bg-indigo-700 hover:text-white transition">
                Sign Up
              </a>
              <br />
              <a href="/forgot" className="text-gray-500 hover:underline">Forgot Password?</a>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default Login;
