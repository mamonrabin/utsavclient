
"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#F8F2E8] px-5 py-16 text-[#3B1118]">
      <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center">
        <div className="border border-[#3B1118]/15 bg-[#FBF8F2] px-6 py-9 sm:px-10">

          <div className="mb-8 text-center">
            <h1 className="font-serif text-3xl">
              Join the celebration
            </h1>

            <p className="mt-3 text-sm text-[#3B1118]/60">
              Create your account and discover something beautiful.
            </p>
          </div>

          <form className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em]">
                Full name
              </label>

              <input
                type="text"
                placeholder="Your full name"
                required
                className="h-12 w-full border-b border-[#3B1118]/30 bg-transparent px-1 text-sm outline-none placeholder:text-[#3B1118]/40 focus:border-[#3B1118]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em]">
                Email address
              </label>

              <input
                type="email"
                placeholder="Your email"
                required
                className="h-12 w-full border-b border-[#3B1118]/30 bg-transparent px-1 text-sm outline-none placeholder:text-[#3B1118]/40 focus:border-[#3B1118]"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em]">
                Phone number
              </label>

              <input
                type="tel"
                placeholder="Your phone number"
                className="h-12 w-full border-b border-[#3B1118]/30 bg-transparent px-1 text-sm outline-none placeholder:text-[#3B1118]/40 focus:border-[#3B1118]"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  required
                  minLength={8}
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

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-3 pt-2 text-xs leading-5 text-[#3B1118]/70">
              <input
                type="checkbox"
                required
                className="mt-1 accent-[#3B1118]"
              />

              <span>
                I agree to the{" "}
                <Link href="/terms" className="underline underline-offset-4">
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline underline-offset-4">
                  Privacy Policy
                </Link>.
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="group flex h-13 w-full items-center justify-between bg-[#3B1118] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E8D0] transition-colors hover:bg-[#57202A]"
            >
              Create account

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#3B1118]/15" />
            <span className="text-[10px] uppercase tracking-widest text-[#3B1118]/50">
              Already a member?
            </span>
            <div className="h-px flex-1 bg-[#3B1118]/15" />
          </div>

          <p className="text-center text-sm text-[#3B1118]/70">
            Already have an account?{" "}
            <Link
              href="/account/login"
              className="font-semibold text-[#3B1118] underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>
        </div>

        
      </div>
    </main>
  );
};

export default SignUp;
