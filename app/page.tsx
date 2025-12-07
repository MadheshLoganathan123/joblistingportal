import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Link from "next/link";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    const user = await db.user.findUnique({
      where: { clerkId: userId },
    });

    if (user?.role) {
      if (user.role === "EMPLOYER") {
        redirect("/dashboard/employer");
      } else {
        redirect("/dashboard/job-seeker");
      }
    } else {
      redirect("/onboarding");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#1a1a2e] to-[#0f0f0f]">
      <div className="container mx-auto px-4 py-16">
        <nav className="flex justify-between items-center mb-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
            JobPortal
          </div>
          <div className="flex gap-4">
            <Link
              href="/sign-in"
              className="px-6 py-2 text-gray-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/25"
            >
              Get Started
            </Link>
          </div>
        </nav>

        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Find Your Dream Job or
            <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent"> Hire Top Talent</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Connect employers with job seekers. Post jobs, apply to opportunities, and build your career.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/sign-up"
              className="px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-all text-lg font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
            >
              Start Hiring
            </Link>
            <Link
              href="/jobs"
              className="px-8 py-4 bg-[#1a1a1a] text-white border border-[#2a2a2a] rounded-xl hover:border-indigo-500 hover:bg-[#1f1f1f] transition-all text-lg font-semibold"
            >
              Browse Jobs
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-8 rounded-2xl hover:border-indigo-500/50 transition-all group">
            <div className="w-14 h-14 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-indigo-500/20 transition-colors">
              <svg className="w-7 h-7 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">For Employers</h3>
            <p className="text-gray-400 leading-relaxed">Post jobs, manage applications, and find the perfect candidates for your team.</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-8 rounded-2xl hover:border-emerald-500/50 transition-all group">
            <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-emerald-500/20 transition-colors">
              <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">For Job Seekers</h3>
            <p className="text-gray-400 leading-relaxed">Browse opportunities, apply with ease, and track your applications in one place.</p>
          </div>

          <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-8 rounded-2xl hover:border-purple-500/50 transition-all group">
            <div className="w-14 h-14 bg-purple-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-purple-500/20 transition-colors">
              <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">Fast & Easy</h3>
            <p className="text-gray-400 leading-relaxed">Simple interface, powerful features. Get started in minutes, not hours.</p>
          </div>
        </div>

        <div className="mt-24 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-indigo-300 bg-clip-text text-transparent mb-2">1000+</div>
              <div className="text-gray-400">Active Jobs</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent mb-2">500+</div>
              <div className="text-gray-400">Companies</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent mb-2">5000+</div>
              <div className="text-gray-400">Job Seekers</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
