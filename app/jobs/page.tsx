import Link from "next/link";
import { searchJobs } from "@/actions/job";

interface JobsPageProps {
  searchParams?: Promise<{
    keyword?: string;
    location?: string;
    salaryMin?: string;
    salaryMax?: string;
    jobType?: string;
  }>;
}

export default async function JobsPage(props: JobsPageProps) {
  const searchParams = await props.searchParams;
  const filters = {
    keyword: searchParams?.keyword || undefined,
    location: searchParams?.location || undefined,
    salaryMin: searchParams?.salaryMin ? Number(searchParams.salaryMin) : undefined,
    salaryMax: searchParams?.salaryMax ? Number(searchParams.salaryMax) : undefined,
    jobType: searchParams?.jobType || undefined,
  };

  const res = await searchJobs(filters);
  const jobs = res.success && res.jobs ? res.jobs : [];

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <div className="bg-[#1a1a1a] border-b border-[#2a2a2a]">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-white">Browse Jobs</h1>
            <Link href="/" className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Filter Jobs</h2>
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4" method="GET">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Keyword
              </label>
              <input
                type="text"
                name="keyword"
                defaultValue={searchParams?.keyword || ""}
                className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#3a3a3a] rounded-xl text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                placeholder="Job title, skills..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Location
              </label>
              <input
                type="text"
                name="location"
                defaultValue={searchParams?.location || ""}
                className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#3a3a3a] rounded-xl text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                placeholder="City, state, or remote"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Job Type
              </label>
              <select
                name="jobType"
                defaultValue={searchParams?.jobType || ""}
                className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#3a3a3a] rounded-xl text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
              >
                <option value="">All Types</option>
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="REMOTE">Remote</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Min Salary
              </label>
              <input
                type="number"
                name="salaryMin"
                defaultValue={searchParams?.salaryMin || ""}
                className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#3a3a3a] rounded-xl text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                placeholder="$0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Max Salary
              </label>
              <input
                type="number"
                name="salaryMax"
                defaultValue={searchParams?.salaryMax || ""}
                className="w-full px-4 py-3 bg-[#1f1f1f] border border-[#3a3a3a] rounded-xl text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                placeholder="$200,000"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-all font-medium shadow-lg shadow-indigo-500/20"
              >
                Search Jobs
              </button>
            </div>
          </form>
        </div>

        <div className="mb-4 text-gray-400">
          {jobs.length} job{jobs.length !== 1 ? "s" : ""} found
        </div>

        <div className="space-y-4">
          {jobs.length === 0 ? (
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-12 text-center">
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
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <p className="text-gray-400 text-lg">No jobs found matching your criteria</p>
              <p className="text-gray-500 mt-2">Try adjusting your filters</p>
            </div>
          ) : (
            jobs.map((job: any) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="block bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl hover:border-indigo-500/50 transition-all p-6 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                      {job.title}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        🏢 {job.employer?.companyName || "Company"}
                      </span>
                      <span className="flex items-center gap-1">
                        📍 {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        💼 {job.jobType.replace("_", " ")}
                      </span>
                      {(job.salaryMin || job.salaryMax) && (
                        <span className="flex items-center gap-1 text-emerald-400">
                          💰 ${job.salaryMin?.toLocaleString() || "0"} - $
                          {job.salaryMax?.toLocaleString() || "0"}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="ml-4">
                    <span className="px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-lg text-sm font-medium border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
                      View Details →
                    </span>
                  </div>
                </div>
                <p className="text-gray-400 line-clamp-2">{job.description}</p>
                <div className="mt-4 text-sm text-gray-500">
                  Posted {new Date(job.createdAt).toLocaleDateString()}
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
