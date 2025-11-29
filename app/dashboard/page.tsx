import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Briefcase, FileText, Users } from "lucide-react";

async function getUserStats(userId: string) {
  try {
    const [postedJobs, applications] = await Promise.all([
      prisma.job.findMany({
        where: { postedById: userId },
        include: {
          applications: true,
        },
        orderBy: { postedAt: "desc" },
      }),
      prisma.application.findMany({
        where: { userId },
        include: {
          job: {
            select: {
              title: true,
              company: true,
            },
          },
        },
        orderBy: { appliedAt: "desc" },
      }),
    ]);

    return { postedJobs, applications };
  } catch (error) {
    console.error("Error fetching user stats:", error);
    return { postedJobs: [], applications: [] };
  }
}

export default async function DashboardPage() {
  const user = await requireAuth();
  const { postedJobs, applications } = await getUserStats(user.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-600">
          Manage your job postings and track your applications
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Jobs Posted</p>
              <p className="text-2xl font-semibold text-gray-900">
                {postedJobs.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Applications Sent</p>
              <p className="text-2xl font-semibold text-gray-900">
                {applications.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Total Applications Received
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {postedJobs.reduce((total, job) => total + job.applications.length, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Posted Jobs */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">
                Your Job Postings
              </h2>
              <Link
                href="/jobs/post"
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Post New Job
              </Link>
            </div>
          </div>
          <div className="p-6">
            {postedJobs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No jobs posted yet</p>
                <Link
                  href="/jobs/post"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Post Your First Job
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {postedJobs.map((job) => (
                  <div
                    key={job.id}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900">{job.title}</h3>
                      <span className="text-sm text-gray-500">
                        {job.applications.length} applications
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{job.company}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">
                        Posted {new Date(job.postedAt).toLocaleDateString()}
                      </span>
                      <Link
                        href={`/jobs/${job.id}`}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Applications */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">
                Your Applications
              </h2>
              <Link
                href="/jobs"
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Browse Jobs
              </Link>
            </div>
          </div>
          <div className="p-6">
            {applications.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No applications sent yet</p>
                <Link
                  href="/jobs"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  Browse Jobs
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((application) => (
                  <div
                    key={application.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900">
                        {application.job.title}
                      </h3>
                      <span
                        className={`text-sm px-2 py-1 rounded-full ${
                          application.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-800"
                            : application.status === "ACCEPTED"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {application.status}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">
                      {application.job.company}
                    </p>
                    <span className="text-sm text-gray-500">
                      Applied {new Date(application.appliedAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}