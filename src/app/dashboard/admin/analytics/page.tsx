import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { BarChart3, PieChart, LineChart, TrendingUp, Filter } from "lucide-react"

export default async function AdminAnalyticsPage() {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "ADMIN") {
    return <div>Unauthorized</div>
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Advanced Analytics</h1>
          <p className="text-sm text-gray-500">Deep dive into conversion rates, ROI, and intake forecasting.</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md font-medium text-sm hover:bg-gray-50 transition-colors shadow-sm">
          <Filter className="h-4 w-4" /> Filter: Last 30 Days
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Full Width Line Chart Mockup */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col min-h-[350px]">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-semibold text-gray-900">Revenue & Enrollment Forecasting</h3>
             <LineChart className="text-gray-400 h-5 w-5" />
           </div>
           <div className="flex-1 border-2 border-dashed border-blue-100 rounded-lg bg-blue-50/50 flex flex-col items-center justify-center text-blue-400 p-8">
              <TrendingUp className="h-10 w-10 mb-2 opacity-50" />
              <p className="font-medium">Forecasting Chart visualization</p>
              <p className="text-sm opacity-80 mt-1 max-w-md text-center">Implementation would utilize libraries like Recharts or Chart.js mapped to monthly enrolled student metrics.</p>
           </div>
        </div>

        {/* Funnel Chart Mockup */}
        <div className="lg:col-span-1 bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col min-h-[300px]">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-semibold text-gray-900">Conversion Funnel</h3>
             <BarChart3 className="text-gray-400 h-5 w-5" />
           </div>
           <div className="flex-1 flex flex-col justify-between gap-2">
              <div className="w-full bg-blue-100 h-10 rounded text-center text-xs font-bold text-blue-800 flex items-center justify-center">1,200 Leads</div>
              <div className="w-[80%] mx-auto bg-blue-200 h-10 rounded text-center text-xs font-bold text-blue-900 flex items-center justify-center">950 Counseled</div>
              <div className="w-[60%] mx-auto bg-blue-300 h-10 rounded text-center text-xs font-bold text-blue-900 flex items-center justify-center">600 Applied</div>
              <div className="w-[40%] mx-auto bg-blue-500 h-10 rounded text-center text-xs font-bold text-white flex items-center justify-center">350 Offers Received</div>
              <div className="w-[20%] mx-auto bg-blue-700 h-10 rounded text-center text-xs font-bold text-white flex items-center justify-center">150 Enrolled</div>
           </div>
        </div>

        {/* Pie Chart Mockup */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex flex-col min-h-[300px]">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-semibold text-gray-900">Demographics & Lead Source</h3>
             <PieChart className="text-gray-400 h-5 w-5" />
           </div>
           <div className="flex-1 border-2 border-dashed border-gray-200 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 p-8">
              <p className="font-medium text-sm">Traffic Acquisition Pie Charts map to external CRM sources (Facebook, Organic Web, Referral).</p>
           </div>
        </div>
      </div>
    </div>
  )
}
