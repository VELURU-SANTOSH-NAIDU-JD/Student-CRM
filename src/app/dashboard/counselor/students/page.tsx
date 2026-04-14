import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Search, Mail, FileText, CheckCircle2 } from "lucide-react"

export default async function StudentsPage() {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "COUNSELOR") {
    return <div>Unauthorized</div>
  }

  // Fetch students and include their applications and visas
  const students = await prisma.user.findMany({
    where: { role: "STUDENT" },
    include: {
      applications: true,
      visas: true,
    },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">My Students</h1>
          <p className="text-sm text-gray-500">Manage enrolled students and track their specific application/visa progress.</p>
        </div>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search students..." 
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm outline-none"
          />
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex-1">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Student Name
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Contact
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Applications
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Visa Status
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-sm text-gray-500">
                  No enrolled students found. Convert leads to see them here.
                </td>
              </tr>
            ) : (
              students.map((student) => {
                const latestApp = student.applications[0]
                const latestVisa = student.visas[0]

                return (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                          {student.name?.charAt(0) || "U"}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                          <div className="text-sm text-gray-500">Enrolled: {new Date(student.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center gap-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        {student.email}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {latestApp ? (
                        <div className="flex flex-col">
                          <span className="text-sm text-gray-900">{latestApp.university}</span>
                          <span className="text-xs text-blue-600 bg-blue-50 w-fit px-2 py-0.5 rounded-full mt-1 border border-blue-100 uppercase font-medium">
                            {latestApp.stage.replace(/_/g, ' ')}
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400 italic">No applications</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {latestVisa ? (
                        <div className="flex flex-col">
                          <span className="text-sm text-gray-900">{latestVisa.country}</span>
                          <span className="text-xs text-purple-600 bg-purple-50 w-fit px-2 py-0.5 rounded-full mt-1 border border-purple-100 uppercase font-medium flex items-center gap-1">
                            {latestVisa.stage === "APPROVED" && <CheckCircle2 className="h-3 w-3" />}
                            {latestVisa.stage.replace(/_/g, ' ')}
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400 italic">Not initiated</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 flex items-center justify-end gap-1 ml-auto">
                        <FileText className="h-4 w-4" />
                        Details
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
