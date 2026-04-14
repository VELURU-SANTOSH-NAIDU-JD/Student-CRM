import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { University, MapPin, ExternalLink, MessageCircle } from "lucide-react"

export default async function StudentApplicationsPage() {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "STUDENT") {
    return <div>Unauthorized</div>
  }

  const applications = await prisma.application.findMany({
    where: { studentId: session.user.id },
    orderBy: { createdAt: 'desc' }
  })

  // Stage mapping for UI colors and descriptive text
  const STAGES: Record<string, { color: string, desc: string }> = {
    DRAFT: { color: "bg-gray-100 text-gray-800", desc: "Application is being drafted" },
    SUBMITTED: { color: "bg-blue-100 text-blue-800", desc: "Sent to university" },
    UNDER_REVIEW: { color: "bg-yellow-100 text-yellow-800", desc: "University evaluating profile" },
    OFFER_RECEIVED: { color: "bg-green-100 text-green-800", desc: "Offer of Admission received" },
    DEPOSIT_PENDING: { color: "bg-orange-100 text-orange-800", desc: "Awaiting fee deposit" },
    FINALIZED: { color: "bg-purple-100 text-purple-800", desc: "Enrollment confirmed" }
  }

  return (
    <div className="space-y-6 h-full flex flex-col max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">My Applications</h1>
          <p className="text-sm text-gray-500">Track and manage your university submissions.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium text-sm hover:bg-blue-500 transition-colors shadow-sm">
          + Add Application
        </button>
      </div>

      {applications.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center shadow-sm">
          <University className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No applications started</h3>
          <p className="mt-1 text-sm text-gray-500">You haven't started any university applications yet. Consult with your counselor to begin shortlisting.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {applications.map(app => {
            const stageInfo = STAGES[app.stage] || STAGES["DRAFT"]
            return (
              <div key={app.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <University className="h-6 w-6 text-blue-600" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${stageInfo.color}`}>
                      {app.stage.replace(/_/g, " ")}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{app.university}</h3>
                  <div className="text-gray-500 font-medium text-sm mt-1">{app.course}</div>
                  
                  <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> External Campus</span>
                    <span className="text-gray-300">|</span>
                    <span>Applied: {new Date(app.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="px-6 py-4 bg-gray-50/50 flex items-center justify-between mt-auto">
                  <p className="text-xs text-gray-500 italic">{stageInfo.desc}</p>
                  <div className="flex gap-3">
                    <button className="text-gray-400 hover:text-blue-600 transition-colors" title="Message Counselor">
                      <MessageCircle className="h-4 w-4" />
                    </button>
                    <button className="text-gray-400 hover:text-blue-600 transition-colors" title="Application Portal">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
