"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex">
      {/* Left section - branding */}
      <div className="hidden md:flex flex-1 bg-black text-white items-center justify-center">
        <h1 className="text-5xl font-bold">Uber</h1>
      </div>

      {/* Right section - login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-6">
          <h2 className="text-3xl font-bold">What’s your phone number or email?</h2>
          
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Enter phone number or email"
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900"
            >
              Continue
            </button>
          </form>

          <p className="text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link href="/register" className="text-black font-medium hover:underline">
              Sign up
            </Link>
          </p>

          <div className="flex items-center gap-2">
            <div className="flex-1 border-t border-gray-300" />
            <span className="text-gray-500 text-sm">or</span>
            <div className="flex-1 border-t border-gray-300" />
          </div>

          {/* Social logins */}
          <div className="space-y-3">
            <button className="w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-50">
              Continue with Google
            </button>
            <button className="w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-50">
              Continue with Apple
            </button>
            <button className="w-full border border-gray-300 py-3 rounded-lg hover:bg-gray-50">
              Continue with Facebook
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
