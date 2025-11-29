import { getUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { MapPin, Clock, DollarSign, User } from "lucide-react";
import { revalidatePath } from "next/cache";

async function getJob(id: string) {
  try {
    const job = await prisma.job.findUnique({
      where: { id },
      include: {
        postedby: {
          select: {
            name: true,
            email: true,
          },
        },
        applications: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
    return job;
  } catch (error) {
    console.error("Error fetching job:", error);
    return null;
  }
}

async function applyForJob(jobId: string, userId: string) {
  "use server";
  
  try {
    await prisma.application.create({
      data: {
        jobId,
        userId,
      },
    });
    revalidatePath(`/jobs/${jobId}`);
  } catch (error) {
    console.error("Error applying for job:", error);
    throw new Error("Failed to apply for job");
  }
}

export default async function JobDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const job = await getJob(params.id);
  const user = await getUser();

  if (!job) {
    notFound();
  }

  const hasApplied = user?.id 
    ? job.applications.some(app => app.userId === user.id)
    : false;

  const isJobPoster = user?.id === job.postedById;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="px-6 py-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {job.title}
              </h1>
              <h2 className="text-xl text-gray-700 font-semibold mb-4">
                {job.company}
              </h2>
            </div>
            <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
              {job.type}
            </span>
          </div>

          <div className="flex flex-wrap gap-6 mb-6 text-gray-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>{job.location}</span>
            </div>
            {job.salary && (
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                <span>{job.salary}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>Posted {new Date(job.postedAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>By {job.postedby.name || "Anonymous"}</span>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Job Description
            </h3>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {job.description}
              </p>
            </div>
          </div>

          {user && !isJobPoster && (
            <div className="border-t pt-6 mt-6">
              {hasApplied ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">
                    ✓ You have already applied for this position
                  </p>
                </div>
              ) : (
                <form
                  action={async () => {
                    "use server";
                    if (user?.id) {
                      await applyForJob(job.id, user.id);
                    }
                  }}
                >
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Apply for this Job
                  </button>
                </form>
              )}
            </div>
          )}

          {!user && (
            <div className="border-t pt-6 mt-6">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="text-gray-700 mb-4">
                  Please sign in to apply for this position
                </p>
                <a
                  href="/auth/signin"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors inline-block"
                >
                  Sign In to Apply
                </a>
              </div>
            </div>
          )}

          {isJobPoster && (
            <div className="border-t pt-6 mt-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Applications ({job.applications.length})
              </h3>
              {job.applications.length === 0 ? (
                <p className="text-gray-600">No applications yet.</p>
              ) : (
                <div className="space-y-3">
                  {job.applications.map((application) => (
                    <div
                      key={application.id}
                      className="bg-gray-50 p-4 rounded-lg flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium text-gray-900">
                          {application.user.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {application.user.email}
                        </p>
                        <p className="text-sm text-gray-500">
                          Applied {new Date(application.appliedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                        {application.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}