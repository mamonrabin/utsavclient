
"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#F8F2E8] px-5 py-16 text-[#3B1118]">
      <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center">

        <div className="border border-[#3B1118]/15 bg-[#FBF8F2] px-6 py-9 sm:px-10">
          <div className="mb-8 text-center">
            <h1 className="font-serif text-3xl">
              Welcome back
            </h1>

            <p className="mt-3 text-sm text-[#3B1118]/60">
              Sign in to continue your TITAS journey.
            </p>
          </div>

          <form className="space-y-6">
            <div>
              <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em]">
                Email address
              </label>

              <input
                type="email"
                placeholder="Your email"
                required
                className="h-12 w-full border-b border-[#3B1118]/30 bg-transparent px-1 text-sm outline-none transition-colors placeholder:text-[#3B1118]/40 focus:border-[#3B1118]"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[10px] font-semibold uppercase tracking-[0.15em]">
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-[10px] underline underline-offset-4"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Your password"
                  required
                  className="h-12 w-full border-b border-[#3B1118]/30 bg-transparent px-1 pr-10 text-sm outline-none placeholder:text-[#3B1118]/40 focus:border-[#3B1118]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 text-[#3B1118]/60"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="group flex h-13 w-full items-center justify-between bg-[#3B1118] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E8D0] transition-colors hover:bg-[#57202A]"
            >
              Sign in
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#3B1118]/15" />
            <span className="text-[10px] uppercase tracking-widest text-[#3B1118]/50">
              New to TITAS?
            </span>
            <div className="h-px flex-1 bg-[#3B1118]/15" />
          </div>

          <p className="text-center text-sm text-[#3B1118]/70">
            Don&lsquo;t have an account?{" "}
            <Link
              href="/account/register"
              className="font-semibold text-[#3B1118] underline underline-offset-4"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default SignIn;
