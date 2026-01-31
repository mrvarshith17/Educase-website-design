'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Landing() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-80 rounded-xl bg-white shadow-lg p-6 flex flex-col justify-end" style={{ minHeight: '85vh' }}>
        <div className="flex-1 flex flex-col justify-end">
          <h1 className="font-bold text-2xl mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
            Welcome to PopX
          </h1>
          <p className="text-lg mb-5" style={{ color: '#7a7a7a', fontFamily: "'Lato', sans-serif" }}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/signup">
            <button
              className="w-full py-3 px-4 text-sm font-medium rounded-lg text-white bg-[#6C2EFF] hover:bg-[#5a1fe8] transition-colors"
              onClick={() => router.push('/signup')}
            >
              Create Account
            </button>
          </Link>
          <Link href="/login">
            <button
              className="w-full py-3 px-4 text-sm font-medium rounded-lg text-[#4A2AAD] bg-[#D6C6FF] hover:bg-[#c9b6ff] transition-colors"
              onClick={() => router.push('/login')}
            >
              Already Registered? Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
