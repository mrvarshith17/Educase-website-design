'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!formData.email) {
      newErrors.email = 'Enter email address';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Enter password';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Real-time validation for touched fields
    if (touched[name as keyof typeof touched]) {
      if (name === 'email') {
        if (!value) {
          setErrors((prev) => ({ ...prev, email: 'Enter email address' }));
        } else if (!validateEmail(value)) {
          setErrors((prev) => ({ ...prev, email: 'Please enter a valid email' }));
        } else {
          setErrors((prev) => ({ ...prev, email: undefined }));
        }
      } else if (name === 'password') {
        if (!value) {
          setErrors((prev) => ({ ...prev, password: 'Enter password' }));
        } else {
          setErrors((prev) => ({ ...prev, password: undefined }));
        }
      }
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate on blur
    if (name === 'email') {
      if (!value) {
        setErrors((prev) => ({ ...prev, email: 'Enter email address' }));
      } else if (!validateEmail(value)) {
        setErrors((prev) => ({ ...prev, email: 'Please enter a valid email' }));
      } else {
        setErrors((prev) => ({ ...prev, email: undefined }));
      }
    } else if (name === 'password') {
      if (!value) {
        setErrors((prev) => ({ ...prev, password: 'Enter password' }));
      } else {
        setErrors((prev) => ({ ...prev, password: undefined }));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setLoading(true);
      setTimeout(() => {
        try {
          // Check if user exists in localStorage
          const storedUser = localStorage.getItem('user');
          
          if (storedUser) {
            const user = JSON.parse(storedUser);
            // Verify credentials match
            if (user.email === formData.email && user.password === formData.password) {
              localStorage.setItem('currentUser', JSON.stringify(user));
              router.push('/profile');
            } else {
              setErrors({ email: 'Invalid email or password' });
            }
          } else {
            setErrors({ email: 'User not found. Please sign up first.' });
          }
        } catch (err) {
          console.log('[v0] Login error:', err);
          setErrors({ email: 'Error logging in' });
        }
        setLoading(false);
      }, 500);
    }
  };

  const isFormValid = formData.email && formData.password && !errors.email && !errors.password;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-80 rounded-2xl bg-white shadow-lg p-6 flex flex-col" style={{ minHeight: '85vh' }}>
        <div className="mb-6">
          <h1 className="font-bold text-2xl mb-3 leading-tight text-gray-900" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            Signin to your <br /> PopX account
          </h1>
          <p className="text-sm" style={{ color: '#999999', fontFamily: "'Lato', sans-serif" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Email Field */}
          <div className="relative pt-3">
            <label 
              className="absolute top-0 left-3 text-xs font-semibold px-1 bg-white pointer-events-none" 
              style={{ color: '#6c2eff', fontFamily: "'Lato', sans-serif" }}
            >
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C2EFF] focus:border-transparent bg-white"
              placeholder="Enter email address"
              style={{ fontFamily: "'Lato', sans-serif" }}
            />
            {errors.email && touched.email && (
              <p className="text-xs text-red-500 mt-2">{errors.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="relative pt-3">
            <label 
              className="absolute top-0 left-3 text-xs font-semibold px-1 bg-white pointer-events-none" 
              style={{ color: '#6c2eff', fontFamily: "'Lato', sans-serif" }}
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C2EFF] focus:border-transparent bg-white"
              placeholder="Enter password"
              style={{ fontFamily: "'Lato', sans-serif" }}
            />
            {errors.password && touched.password && (
              <p className="text-xs text-red-500 mt-2">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || (!formData.email || !formData.password)}
            className="w-full py-3 px-4 text-sm font-medium rounded-lg text-white transition-colors"
            style={{
              backgroundColor: loading || (!formData.email || !formData.password) ? '#b3b3b3' : '#6C2EFF',
              cursor: loading || (!formData.email || !formData.password) ? 'not-allowed' : 'pointer',
              fontFamily: "'Lato', sans-serif",
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
