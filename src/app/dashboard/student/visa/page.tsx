import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Plane, AlertCircle, CheckCircle2, ChevronRight, FileText } from "lucide-react"

export default async function VisaProgressPage() {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "STUDENT") {
    return <div>Unauthorized</div>
  }

  const visas = await prisma.visa.findMany({
    where: { studentId: session.user.id },
    orderBy: { createdAt: 'desc' }
  })

  // Simulated static visa steps for a generic process
  const VISA_STEPS = [
    { id: "IN_PREPARATION", label: "Preparation & Document Gathering" },
    { id: "SUBMITTED", label: "Application Submitted to Embassy" },
    { id: "BIOMETRICS_DONE", label: "Biometrics Completed" },
    { id: "INTERVIEW_DONE", label: "Visa Interview Attended" },
    { id: "APPROVED", label: "Visa Approved" },
  ]

  return (
    <div className="space-y-6 h-full flex flex-col max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Visa Processing Tracker</h1>
        <p className="text-sm text-gray-500">Monitor your visa status and complete any pending counselor requirements.</p>
      </div>

      {visas.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center shadow-sm">
          <Plane className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No active visa processes</h3>
          <p className="mt-1 text-sm text-gray-500">Your visa process usually begins after accepting an offer from a university.</p>
        </div>
      ) : (
        visas.map((visa) => {
          // Find the index of current stage
          const currentStageIndex = VISA_STEPS.findIndex(s => s.id === visa.stage)
          const isRefused = visa.stage === "REFUSED"
          const isRefiled = visa.stage === "REFILED"

          return (
            <div key={visa.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-slate-50">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-lg shadow-sm">
                    <Plane className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{visa.country} Visa</h2>
                    <p className="text-sm text-gray-500 font-medium tracking-wide uppercase mt-0.5">Reference: VSA-{visa.id.slice(-6).toUpperCase()}</p>
                  </div>
                </div>
                
                {isRefused ? (
                  <span className="px-4 py-2 bg-red-100 text-red-800 font-bold rounded-md flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" /> Refused
                  </span>
                ) : (
                  <span className={`px-4 py-2 font-bold rounded-md flex items-center gap-2 ${visa.stage === "APPROVED" ? "bg-green-100 text-green-800" : "bg-indigo-100 text-indigo-800"}`}>
                    {visa.stage.replace(/_/g, " ")}
                  </span>
                )}
              </div>

              <div className="p-8">
                {/* Visual Tracker */}
                <div className="relative">
                  {/* Background line */}
                  <div className="absolute top-4 left-4 right-4 h-1 bg-gray-200 rounded"></div>
                  
                  {/* Foreground progress line */}
                  {!isRefused && (
                    <div 
                      className="absolute top-4 left-4 h-1 bg-indigo-600 rounded transition-all duration-500"
                      style={{ width: `${Math.max(0, (currentStageIndex / (VISA_STEPS.length - 1)) * 100)}%` }}
                    ></div>
                  )}

                  <div className="relative flex justify-between">
                    {VISA_STEPS.map((step, idx) => {
                      const isCompleted = currentStageIndex >= idx && !isRefused
                      const isCurrent = currentStageIndex === idx && !isRefused
                      
                      return (
                        <div key={step.id} className="flex flex-col items-center">
                          <div className={`
                            h-8 w-8 rounded-full border-4 flex items-center justify-center z-10 bg-white
                            ${isCompleted ? "border-indigo-600 text-indigo-600" : "border-gray-200 text-gray-300"}
                            ${isCurrent ? "ring-4 ring-indigo-100" : ""}
                          `}>
                            {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <div className="h-2 w-2 rounded-full bg-gray-300"></div>}
                          </div>
                          <p className={`mt-3 text-xs w-24 text-center font-medium ${isCurrent ? 'text-indigo-700' : 'text-gray-500'}`}>
                            {step.label}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                 <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600">
                   <FileText className="h-4 w-4" /> Download Checklist
                 </button>
                 <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center">
                   Book Mock Interview <ChevronRight className="h-4 w-4 ml-1" />
                 </button>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
