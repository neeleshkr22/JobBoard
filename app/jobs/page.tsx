import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { MapPin, Clock, DollarSign } from "lucide-react";

async function getJobs() {
  try {
    const jobs = await prisma.job.findMany({
      include: {
        postedby: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        postedAt: "desc",
      },
    });
    return jobs;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }
}

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Browse Jobs</h1>
        <p className="text-gray-600">
          Discover your next career opportunity from our curated job listings
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No jobs posted yet
          </h3>
          <p className="text-gray-600 mb-6">
            Be the first to post a job and find great talent!
          </p>
          <Link
            href="/jobs/post"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Post a Job
          </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {job.title}
                  </h3>
                  <p className="text-lg text-gray-700 font-medium">
                    {job.company}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                    {job.type}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>
                {job.salary && (
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    {job.salary}
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {new Date(job.postedAt).toLocaleDateString()}
                </div>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-3">
                {job.description}
              </p>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  Posted by {job.postedby.name || "Anonymous"}
                </span>
                <Link
                  href={`/jobs/${job.id}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}