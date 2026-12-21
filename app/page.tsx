"use client";

import { useState } from "react";

export default function Home() {
  const [signup, setSignup] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-5 text-white">
      <div className="w-full max-w-md bg-slate-900 p-7 rounded-2xl">

        <h1 className="text-3xl font-bold text-yellow-400 text-center">
          ONE RUPEE WORLD
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-8">
          One Rupee Can Make A Difference
        </p>

        <h2 className="text-xl text-center font-bold mb-6">
          {signup ? "Create Account" : "Welcome Back"}
        </h2>

        <form className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Login system will be connected in next step!");
          }}>

          <input
            type="email"
            placeholder="Enter Your Email"
            required
            className="w-full p-3 rounded-lg bg-slate-800 border border-gray-700"
          />

          <input
            type="password"
            placeholder="Enter Password"
            required
            minLength={6}
            className="w-full p-3 rounded-lg bg-slate-800 border border-gray-700"
          />

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black p-3 rounded-lg font-bold"
          >
            {signup ? "SIGN UP" : "LOGIN"}
          </button>
        </form>

        <button
          onClick={() => setSignup(!signup)}
          className="w-full text-yellow-400 mt-6"
        >
          {signup
            ? "Already have an account? Login"
            : "Create New Account"}
        </button>

      </div>
    </main>
  );
}
