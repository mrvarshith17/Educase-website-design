'use client';

import React from "react"

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

interface UserData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  agency: string;
  profileImage?: string;
}

export default function ProfileCard() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    } else {
      router.push('/login');
    }
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('user');
    router.push('/');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        if (user) {
          const updatedUser = { ...user, profileImage: imageData };
          setUser(updatedUser);
          localStorage.setItem('currentUser', JSON.stringify(updatedUser));
          localStorage.setItem('user', JSON.stringify(updatedUser));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerImageUpload = () => {
    fileInputRef.current?.click();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-80 rounded-xl bg-white shadow-lg flex flex-col" style={{ minHeight: '85vh' }}>
        {/* Header */}
        <div className="h-10 px-3 font-semibold flex items-center" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
          Account Settings
        </div>

        {/* Profile Section */}
        <div className="flex-1 bg-gray-100 p-3 flex flex-col">
          <div className="flex items-center gap-3">
            {/* Avatar with Camera Icon */}
            <div className="relative">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0 overflow-hidden"
                style={{ backgroundColor: '#6C2EFF' }}
              >
                {user.profileImage ? (
                  <img src={user.profileImage || "/placeholder.svg"} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  getInitials(user.fullName)
                )}
              </div>
              {/* Camera Icon Button */}
              <button
                onClick={triggerImageUpload}
                className="absolute bottom-0 right-0 bg-[#6C2EFF] text-white rounded-full p-1.5 flex items-center justify-center shadow-md hover:bg-[#5a1fe8] transition-colors"
                type="button"
              >
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
              </button>
              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800" style={{ fontFamily: "'Lato', sans-serif" }}>
                {user.fullName}
              </p>
              <p className="text-xs text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
                {user.email}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="my-4 border-t border-dashed border-gray-400"></div>

          {/* Description */}
          <p className="text-xs text-gray-700 leading-relaxed mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>

          {/* User Details */}
          <div className="space-y-3 text-xs" style={{ fontFamily: "'Lato', sans-serif" }}>
            <div>
              <p className="font-semibold text-gray-700">Phone:</p>
              <p className="text-gray-600">{user.phone}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Company:</p>
              <p className="text-gray-600">{user.company}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Agency:</p>
              <p className="text-gray-600">{user.agency === 'yes' ? 'Yes' : 'No'}</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="mt-auto w-full py-2 px-4 text-sm font-medium rounded-lg text-white bg-[#6C2EFF] hover:bg-[#5a1fe8] transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
