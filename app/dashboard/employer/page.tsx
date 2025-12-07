import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import CreateJobForm from "@/components/jobs/CreateJobForm";
import { SignOutButton } from "@clerk/nextjs";

export default async function EmployerDashboard() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await db.user.findUnique({
    where: { clerkId: userId },
    include: {
      employerProfile: {
        include: {
          jobs: {
            include: {
              _count: {
                select: { applications: true },
              },
            },
            orderBy: { createdAt: "desc" },
          },
        },
      },
    },
  });

  if (!user || user.role !== "EMPLOYER") redirect("/onboarding");

  const jobs = user.employerProfile?.jobs || [];
  const totalApplications = jobs.reduce((sum, job) => sum + job._count.applications, 0);

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <div className="bg-[#1a1a1a] border-b border-[#2a2a2a]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">Employer Dashboard</h1>
              <p className="text-gray-400">{user.employerProfile?.companyName || "Your Company"}</p>
            </div>
            <div className="flex gap-4 items-center">
              <Link
                href="/profile"
                className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
              >
                Profile
              </Link>

              <SignOutButton>
                <button className="px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all">
                  Sign Out
                </button>
              </SignOutButton>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Active Jobs</div>
            <div className="text-3xl font-bold text-indigo-400">
              {jobs.filter((j) => j.status === "ACTIVE").length}
            </div>
          </div>
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Total Applications</div>
            <div className="text-3xl font-bold text-emerald-400">{totalApplications}</div>
          </div>
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Total Jobs Posted</div>
            <div className="text-3xl font-bold text-purple-400">{jobs.length}</div>
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Post a New Job</h2>
          <CreateJobForm />
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Your Job Postings</h2>
          {jobs.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>No jobs posted yet. Create your first job posting above!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="border border-[#2a2a2a] bg-[#1f1f1f] rounded-xl p-6 hover:border-indigo-500/50 transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{job.title}</h3>
                      <div className="flex gap-4 text-sm text-gray-400">
                        <span>📍 {job.location}</span>
                        <span>💼 {job.jobType}</span>
                        {job.salaryMin && job.salaryMax && (
                          <span className="text-emerald-400">
                            💰 ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${job.status === "ACTIVE"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-gray-500/10 text-gray-400 border border-gray-500/20"
                        }`}
                    >
                      {job.status}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-4 line-clamp-2">{job.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      {job._count.applications} application{job._count.applications !== 1 ? "s" : ""}
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={`/jobs/${job.id}`}
                        className="px-4 py-2 text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                      >
                        View Details
                      </Link>
                      <Link
                        href={`/dashboard/employer/applications/${job.id}`}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
                      >
                        View Applications
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
