import { prisma } from "@/lib/prisma"
import { Users, BookOpen, GraduationCap, Plane, TrendingUp } from "lucide-react"

export default async function AdminDashboard() {
  const [totalLeads, totalCounselors, totalStudents, totalApplications] = await Promise.all([
    prisma.lead.count(),
    prisma.user.count({ where: { role: "COUNSELOR" } }),
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.application.count(),
  ])

  const stats = [
    { name: "Total Leads", value: totalLeads, icon: Users, change: "+12%", trend: "up" },
    { name: "Active Students", value: totalStudents, icon: GraduationCap, change: "+4%", trend: "up" },
    { name: "Applications", value: totalApplications, icon: BookOpen, change: "+18%", trend: "up" },
    { name: "Counselors", value: totalCounselors, icon: Users, change: "0%", trend: "neutral" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Admin Overview</h1>
        <p className="text-sm text-gray-500">Monitor platform metrics and team performance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rounded-xl border border-gray-200 bg-white p-6 flex flex-col gap-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">{stat.name}</span>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-md">
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
              <span className={`text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-gray-500"}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Charts Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm min-h-[300px] flex flex-col">
          <h3 className="text-sm font-semibold text-gray-900 mb-6">Lead Conversions (Mock)</h3>
          <div className="flex-1 border-2 border-dashed border-gray-100 rounded-lg flex items-center justify-center">
            <span className="text-gray-400 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Chart Data Visualization Space
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm min-h-[300px] flex flex-col">
          <h3 className="text-sm font-semibold text-gray-900 mb-6">Country Demand (Mock)</h3>
          <div className="flex-1 border-2 border-dashed border-gray-100 rounded-lg flex items-center justify-center">
             <span className="text-gray-400 flex items-center gap-2">
               <Plane className="h-5 w-5" />
               Chart Data Visualization Space
             </span>
          </div>
        </div>
      </div>
    </div>
  )
}
