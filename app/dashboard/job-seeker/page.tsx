import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SignOutButton } from "@clerk/nextjs";

export default async function JobSeekerDashboard() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await db.user.findUnique({
    where: { clerkId: userId },
    include: {
      jobSeekerProfile: {
        include: {
          applications: {
            include: {
              job: {
                include: {
                  employer: {
                    select: {
                      companyName: true,
                    },
                  },
                },
              },
            },
            orderBy: { createdAt: "desc" },
          },
        },
      },
    },
  });

  if (!user || user.role !== "JOB_SEEKER") redirect("/onboarding");

  const applications = user.jobSeekerProfile?.applications || [];
  const pendingCount = applications.filter((a) => a.status === "PENDING").length;
  const reviewedCount = applications.filter((a) => a.status === "REVIEWED").length;
  const acceptedCount = applications.filter((a) => a.status === "ACCEPTED").length;

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <div className="bg-[#1a1a1a] border-b border-[#2a2a2a]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">Job Seeker Dashboard</h1>
              <p className="text-gray-400">
                {user.jobSeekerProfile?.firstName} {user.jobSeekerProfile?.lastName}
              </p>
            </div>
            <div className="flex gap-4 items-center">
              <Link
                href="/profile"
                className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
              >
                Profile
              </Link>
              <Link
                href="/jobs"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
              >
                Browse Jobs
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
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Total Applications</div>
            <div className="text-3xl font-bold text-indigo-400">{applications.length}</div>
          </div>
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Pending</div>
            <div className="text-3xl font-bold text-amber-400">{pendingCount}</div>
          </div>
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Reviewed</div>
            <div className="text-3xl font-bold text-purple-400">{reviewedCount}</div>
          </div>
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
            <div className="text-sm text-gray-400 mb-1">Accepted</div>
            <div className="text-3xl font-bold text-emerald-400">{acceptedCount}</div>
          </div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">My Applications</h2>
          {applications.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <p className="text-gray-400 mb-4">No applications yet</p>
              <Link
                href="/jobs"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
              >
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((application) => (
                <div
                  key={application.id}
                  className="border border-[#2a2a2a] bg-[#1f1f1f] rounded-xl p-6 hover:border-indigo-500/50 transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {application.job.title}
                      </h3>
                      <div className="flex gap-4 text-sm text-gray-400">
                        <span>🏢 {application.job.employer.companyName || "Company"}</span>
                        <span>📍 {application.job.location}</span>
                        <span>💼 {application.job.jobType}</span>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        application.status === "PENDING"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : application.status === "REVIEWED"
                          ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                          : application.status === "ACCEPTED"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}
                    >
                      {application.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      Applied on {new Date(application.createdAt).toLocaleDateString()}
                    </div>
                    <Link
                      href={`/jobs/${application.job.id}`}
                      className="px-4 py-2 text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                    >
                      View Job
                    </Link>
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
