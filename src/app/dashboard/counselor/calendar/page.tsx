import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { Clock, Video, User } from "lucide-react"

// Mock upcoming appointments for the Calendar
const appointments = [
  {
    id: 1,
    title: "Initial Consultation",
    student: "Alice Prospect",
    time: "10:00 AM - 10:45 AM",
    date: "Today",
    type: "Zoom Meeting",
    typeIcon: Video,
    color: "bg-blue-50 border-blue-200 text-blue-700"
  },
  {
    id: 2,
    title: "Visa Mock Interview",
    student: "John Student",
    time: "2:00 PM - 3:00 PM",
    date: "Today",
    type: "In-Person",
    typeIcon: User,
    color: "bg-purple-50 border-purple-200 text-purple-700"
  },
  {
    id: 3,
    title: "University Shortlisting",
    student: "Bob Prospect",
    time: "11:30 AM - 12:15 PM",
    date: "Tomorrow",
    type: "Google Meet",
    typeIcon: Video,
    color: "bg-blue-50 border-blue-200 text-blue-700"
  },
  {
    id: 4,
    title: "Pre-departure Briefing",
    student: "Emma Student",
    time: "4:00 PM - 5:00 PM",
    date: "Tomorrow",
    type: "Zoom Meeting",
    typeIcon: Video,
    color: "bg-green-50 border-green-200 text-green-700"
  }
]

export default async function CalendarPage() {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "COUNSELOR") {
    return <div>Unauthorized</div>
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Your Calendar</h1>
          <p className="text-sm text-gray-500">Manage your virtual meetings and office appointments.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium text-sm hover:bg-blue-500 transition-colors shadow-sm">
          + New Appointment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Simple Left side List */}
        <div className="lg:col-span-1 border border-gray-200 bg-white rounded-xl shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="font-semibold text-gray-900">Upcoming Appointments</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {appointments.map(apt => (
              <div key={apt.id} className={`p-4 rounded-lg border ${apt.color} flex flex-col gap-2`}>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-sm">{apt.title}</span>
                  <span className="text-xs font-bold uppercase py-0.5 px-2 bg-white/50 rounded-full">{apt.date}</span>
                </div>
                <div className="text-sm font-medium">With: {apt.student}</div>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {apt.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <apt.typeIcon className="w-3.5 h-3.5" /> {apt.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side Calendar View Mockup */}
        <div className="lg:col-span-2 border border-gray-200 bg-white rounded-xl shadow-sm flex flex-col overflow-hidden p-6">
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-lg font-semibold">April 2026</h2>
             <div className="flex gap-2">
                <button className="p-1 border border-gray-200 rounded text-gray-500 hover:bg-gray-50">&lt;</button>
                <button className="px-3 border border-gray-200 rounded text-sm font-medium hover:bg-gray-50">Today</button>
                <button className="p-1 border border-gray-200 rounded text-gray-500 hover:bg-gray-50">&gt;</button>
             </div>
           </div>
           
           <div className="flex-1 border border-gray-200 rounded-lg flex items-center justify-center bg-gray-50">
              <div className="text-center text-gray-400">
                 <p className="font-medium text-lg mb-2">Interactive Calendar Grid</p>
                 <p className="text-sm max-w-sm mx-auto">In the fully integrated version, a grid view component like FullCalendar or React-Big-Calendar would render directly here.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
