import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { CheckCircle2, Circle, Clock } from "lucide-react"

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "STUDENT") {
    return <div>Unauthorized</div>
  }

  const studentWithData = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      applications: true,
      visas: true,
    }
  })

  // Determine global progress based on applications and visas
  const applications = studentWithData?.applications || []
  const visas = studentWithData?.visas || []

  const timelineSteps = [
    { label: "Profile Created", completed: true },
    { label: "Documents Uploaded", completed: true },
    { label: "Application Submitted", completed: applications.length > 0 },
    { label: "Offer Received", completed: applications.some(a => ["OFFER_RECEIVED", "DEPOSIT_PENDING", "FINALIZED"].includes(a.stage)) },
    { label: "Visa Process Started", completed: visas.length > 0 },
    { label: "Visa Approved", completed: visas.some(v => v.stage === "APPROVED") },
  ]

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Welcome Back, {session.user.name?.split(" ")[0]}!</h1>
        <p className="text-sm text-gray-500">Track your application journey and complete pending tasks.</p>
      </div>

      {/* Timeline Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Your Journey</h3>
        <div className="relative">
          <div className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-gray-100"></div>
          <div className="space-y-6">
            {timelineSteps.map((step, index) => (
              <div key={index} className="flex items-center gap-4 relative z-10">
                <div className="bg-white rounded-full">
                  {step.completed ? (
                    <CheckCircle2 className="h-8 w-8 text-green-500 fill-green-50" />
                  ) : (
                    <Circle className="h-8 w-8 text-gray-300 fill-white" />
                  )}
                </div>
                <div className={`font-medium ${step.completed ? "text-gray-900" : "text-gray-500"}`}>
                  {step.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Applications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-semibold text-gray-900">University Applications</h3>
             <button className="text-sm text-blue-600 font-medium hover:underline">View All</button>
          </div>
          <div className="flex-1 space-y-4">
            {applications.length === 0 ? (
              <p className="text-sm text-gray-500">No applications started yet.</p>
            ) : (
              applications.map(app => (
                <div key={app.id} className="p-4 border border-gray-100 rounded-lg bg-gray-50 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-900">{app.university}</p>
                    <p className="text-sm text-gray-500">{app.course}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-500" />
                    <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-1 rounded-full uppercase">
                      {app.stage.replace(/_/g, " ")}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Visa Progress */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-semibold text-gray-900">Visa Processing</h3>
          </div>
          <div className="flex-1 space-y-4">
            {visas.length === 0 ? (
              <p className="text-sm text-gray-500">No visa process started yet.</p>
            ) : (
              visas.map(visa => (
                <div key={visa.id} className="p-4 border border-gray-100 rounded-lg bg-gray-50 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-900">{visa.country} Visa</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-purple-700 bg-purple-100 px-2 py-1 rounded-full uppercase">
                      {visa.stage.replace(/_/g, " ")}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
