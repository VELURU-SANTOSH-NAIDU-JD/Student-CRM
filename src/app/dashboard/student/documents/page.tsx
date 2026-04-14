import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { FileUp, CheckCircle2, AlertCircle, Clock, File } from "lucide-react"

export default async function StudentDocumentsPage() {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "STUDENT") {
    return <div>Unauthorized</div>
  }

  // Mock document checklist for prototype
  const documents = [
    { id: 1, name: "Passport (Front & Back)", status: "APPROVED", lastUpdated: "2 weeks ago" },
    { id: 2, name: "IELTS/TOEFL Scorecard", status: "APPROVED", lastUpdated: "1 week ago" },
    { id: 3, name: "Undergraduate Transcripts", status: "PENDING_REVIEW", lastUpdated: "2 days ago" },
    { id: 4, name: "Statement of Purpose (SOP)", status: "ACTION_REQUIRED", feedback: "Please revise paragraph 2 to highlight leadership experience.", lastUpdated: "1 day ago" },
    { id: 5, name: "Letters of Recommendation (x2)", status: "MISSING", lastUpdated: null },
    { id: 6, name: "Financial Affidavit", status: "MISSING", lastUpdated: null },
  ]

  const getStatusConfig = (status: string) => {
    switch(status) {
      case "APPROVED": return { icon: CheckCircle2, color: "text-green-600", bg: "bg-green-100", label: "Approved" }
      case "PENDING_REVIEW": return { icon: Clock, color: "text-yellow-600", bg: "bg-yellow-100", label: "Under Review" }
      case "ACTION_REQUIRED": return { icon: AlertCircle, color: "text-red-600", bg: "bg-red-100", label: "Action Required" }
      default: return { icon: AlertCircle, color: "text-gray-400", bg: "bg-gray-100", label: "Missing" }
    }
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Document Vault</h1>
          <p className="text-sm text-gray-500">Securely upload and manage your core application and visa documents.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md font-medium text-sm hover:bg-slate-800 transition-colors shadow-sm">
          <FileUp className="h-4 w-4" /> Upload Document
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex-1">
        <ul className="divide-y divide-gray-200">
          {documents.map((doc) => {
            const statusConfig = getStatusConfig(doc.status)
            const StatusIcon = statusConfig.icon
            
            return (
              <li key={doc.id} className="p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg text-blue-600 mt-1 sm:mt-0">
                    <File className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">{doc.name}</h3>
                    {doc.lastUpdated && (
                      <p className="text-sm text-gray-500 mt-0.5">Updated {doc.lastUpdated}</p>
                    )}
                    {doc.feedback && (
                      <p className="text-sm text-red-600 mt-2 bg-red-50 py-1.5 px-3 rounded text-balance border border-red-100">
                        <span className="font-semibold">Counselor Note:</span> {doc.feedback}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 sm:gap-2 ml-14 sm:ml-0">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusConfig.bg} ${statusConfig.color}`}>
                    <StatusIcon className="h-3.5 w-3.5" />
                    {statusConfig.label}
                  </span>
                  
                  {doc.status !== "APPROVED" && (
                    <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                      {doc.status === "MISSING" ? "Upload now" : "Replace file"}
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
