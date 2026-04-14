import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { Zap, Plus, ArrowRight, Mail, MessageSquare, AlertTriangle } from "lucide-react"

export default async function AdminWorkflowsPage() {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "ADMIN") {
    return <div>Unauthorized</div>
  }

  // Static mock UI for automation workflows
  const workflows = [
    {
      id: 1,
      name: "Abandoned Assessment Recovery",
      trigger: "Form abandoned > 2 hours",
      action: "Send automated email sequence #2",
      actionIcon: Mail,
      active: true
    },
    {
      id: 2,
      name: "Visa Mock Interview Reminder",
      trigger: "Visa stage = 'INTERVIEW_DONE' minus 2 days",
      action: "WhatsApp auto-message to Student",
      actionIcon: MessageSquare,
      active: true
    },
    {
      id: 3,
      name: "SLA Lead Re-assignment",
      trigger: "Lead uncontacted > 48 hours",
      action: "Flag Manager & Reassign Counselor",
      actionIcon: AlertTriangle,
      active: false
    }
  ]

  return (
    <div className="space-y-6 max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Automation Workflows</h1>
          <p className="text-sm text-gray-500">Configure trigger-based rules to automate CRM processes and messaging.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md font-medium text-sm hover:bg-slate-800 transition-colors shadow-sm">
          <Plus className="h-4 w-4" /> Create Workflow
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex-1">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
           <h3 className="font-semibold text-gray-800 flex items-center gap-2">
             <Zap className="h-4 w-4 text-amber-500 fill-amber-500" /> Active Rulesets
           </h3>
           <span className="text-xs text-gray-500">2 of 3 enabled</span>
        </div>
        <ul className="divide-y divide-gray-100">
          {workflows.map((flow) => (
            <li key={flow.id} className={`p-6 hover:bg-gray-50 transition-colors ${!flow.active && 'opacity-60 grayscale'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{flow.name}</h4>
                    <span className={`px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-full border ${flow.active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>
                      {flow.active ? 'Live' : 'Paused'}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-x-3 gap-y-2 mt-4">
                    <div className="flex items-center gap-2 text-sm bg-blue-50 text-blue-800 px-3 py-1.5 rounded-md border border-blue-100 w-fit">
                      <span className="font-semibold text-blue-900">IF:</span> {flow.trigger}
                    </div>
                    <ArrowRight className="hidden sm:block h-4 w-4 text-gray-400" />
                    <div className="flex items-center gap-2 text-sm bg-purple-50 text-purple-800 px-3 py-1.5 rounded-md border border-purple-100 w-fit">
                      <span className="font-semibold text-purple-900">THEN:</span> 
                      <flow.actionIcon className="h-3.5 w-3.5" />
                      {flow.action}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <button className="text-sm font-medium text-gray-600 hover:text-blue-600 bg-white border border-gray-200 px-4 py-2 rounded shadow-sm">
                    Edit Logic
                  </button>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={flow.active} readOnly />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
