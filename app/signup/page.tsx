'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  company: string;
  agency: string;
}

interface Errors {
  fullName?: string;
  phone?: string;
  email?: string;
  password?: string;
  company?: string;
  agency?: string;
}

export default function Signup() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  };

  const validateForm = () => {
    const newErrors: Errors = {};

    if (!formData.fullName) {
      newErrors.fullName = 'Enter full name';
    }

    if (!formData.phone) {
      newErrors.phone = 'Enter phone number';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.email) {
      newErrors.email = 'Enter email address';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Enter password';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.company) {
      newErrors.company = 'Enter company name';
    }

    if (!formData.agency) {
      newErrors.agency = 'Please select an option';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (touched[name as keyof FormData]) {
      validateField(name, value);
    }
  };

  const validateField = (name: string, value: string) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'fullName':
        if (!value) {
          newErrors.fullName = 'Enter full name';
        } else {
          delete newErrors.fullName;
        }
        break;
      case 'phone':
        if (!value) {
          newErrors.phone = 'Enter phone number';
        } else if (!validatePhone(value)) {
          newErrors.phone = 'Please enter a valid 10-digit phone number';
        } else {
          delete newErrors.phone;
        }
        break;
      case 'email':
        if (!value) {
          newErrors.email = 'Enter email address';
        } else if (!validateEmail(value)) {
          newErrors.email = 'Please enter a valid email';
        } else {
          delete newErrors.email;
        }
        break;
      case 'password':
        if (!value) {
          newErrors.password = 'Enter password';
        } else if (value.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        } else {
          delete newErrors.password;
        }
        break;
      case 'company':
        if (!value) {
          newErrors.company = 'Enter company name';
        } else {
          delete newErrors.company;
        }
        break;
      case 'agency':
        if (!value) {
          newErrors.agency = 'Please select an option';
        } else {
          delete newErrors.agency;
        }
        break;
    }

    setErrors(newErrors);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
    validateField(name, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setLoading(true);
      setTimeout(() => {
        localStorage.setItem('user', JSON.stringify(formData));
        localStorage.setItem('currentUser', JSON.stringify(formData));
        router.push('/profile');
        setLoading(false);
      }, 500);
    }
  };

  const isFormValid =
    formData.fullName &&
    formData.phone &&
    formData.email &&
    formData.password &&
    formData.company &&
    formData.agency &&
    Object.keys(errors).length === 0;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-80 rounded-2xl bg-white shadow-lg p-6 flex flex-col" style={{ minHeight: '85vh' }}>
        <div className="mb-6 flex items-start justify-between">
          <h1 className="font-bold text-2xl leading-tight text-gray-900" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            Create your <br /> PopX account
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-1 overflow-y-auto">
          {/* Full Name */}
          <div className="relative pt-3">
            <label 
              className="absolute top-0 left-3 text-xs font-semibold px-1 bg-white pointer-events-none" 
              style={{ color: '#6c2eff', fontFamily: "'Lato', sans-serif" }}
            >
              Full Name<span style={{ color: '#6c2eff' }}>*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C2EFF] focus:border-transparent bg-white"
              placeholder="Enter full name"
              style={{ fontFamily: "'Lato', sans-serif" }}
            />
            {errors.fullName && touched.fullName && (
              <p className="text-xs text-red-500 mt-2">{errors.fullName}</p>
            )}
          </div>

          {/* Phone */}
          <div className="relative pt-3">
            <label 
              className="absolute top-0 left-3 text-xs font-semibold px-1 bg-white pointer-events-none" 
              style={{ color: '#6c2eff', fontFamily: "'Lato', sans-serif" }}
            >
              Phone number<span style={{ color: '#6c2eff' }}>*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C2EFF] focus:border-transparent bg-white"
              placeholder="Enter phone number"
              style={{ fontFamily: "'Lato', sans-serif" }}
            />
            {errors.phone && touched.phone && (
              <p className="text-xs text-red-500 mt-2">{errors.phone}</p>
            )}
          </div>

          {/* Email */}
          <div className="relative pt-3">
            <label 
              className="absolute top-0 left-3 text-xs font-semibold px-1 bg-white pointer-events-none" 
              style={{ color: '#6c2eff', fontFamily: "'Lato', sans-serif" }}
            >
              Email address<span style={{ color: '#6c2eff' }}>*</span>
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

          {/* Password */}
          <div className="relative pt-3">
            <label 
              className="absolute top-0 left-3 text-xs font-semibold px-1 bg-white pointer-events-none" 
              style={{ color: '#6c2eff', fontFamily: "'Lato', sans-serif" }}
            >
              Password<span style={{ color: '#6c2eff' }}>*</span>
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

          {/* Company */}
          <div className="relative pt-3">
            <label 
              className="absolute top-0 left-3 text-xs font-semibold px-1 bg-white pointer-events-none" 
              style={{ color: '#6c2eff', fontFamily: "'Lato', sans-serif" }}
            >
              Company name
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C2EFF] focus:border-transparent bg-white"
              placeholder="Enter company name"
              style={{ fontFamily: "'Lato', sans-serif" }}
            />
            {errors.company && touched.company && (
              <p className="text-xs text-red-500 mt-2">{errors.company}</p>
            )}
          </div>

          {/* Agency Radio */}
          <div>
            <label className="block text-xs font-semibold mb-3" style={{ color: '#6c2eff', fontFamily: "'Lato', sans-serif" }}>
              Are you an Agency?
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-3 text-sm cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={formData.agency === 'yes'}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="w-4 h-4"
                  style={{ accentColor: '#6C2EFF' }}
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-3 text-sm cursor-pointer" style={{ fontFamily: "'Lato', sans-serif" }}>
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={formData.agency === 'no'}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="w-4 h-4"
                  style={{ accentColor: '#6C2EFF' }}
                />
                <span>No</span>
              </label>
            </div>
            {errors.agency && touched.agency && (
              <p className="text-xs text-red-500 mt-1">{errors.agency}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !isFormValid}
            className="w-full py-3 px-4 text-sm font-medium rounded-lg text-white transition-colors mt-auto"
            style={{
              backgroundColor: loading || !isFormValid ? '#b3b3b3' : '#6C2EFF',
              cursor: loading || !isFormValid ? 'not-allowed' : 'pointer',
              fontFamily: "'Lato', sans-serif",
            }}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
