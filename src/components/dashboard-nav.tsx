"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  FileText, 
  GraduationCap, 
  Plane,
  KanbanSquare,
  BarChart3,
  Calendar
} from "lucide-react"

interface NavItem {
  name: string
  href: string
  icon: React.ElementType
}

const adminNav: NavItem[] = [
  { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { name: "Counselors", href: "/dashboard/admin/counselors", icon: Users },
  { name: "Analytics", href: "/dashboard/admin/analytics", icon: BarChart3 },
  { name: "Workflows", href: "/dashboard/admin/workflows", icon: Settings },
]

const counselorNav: NavItem[] = [
  { name: "Pipeline", href: "/dashboard/counselor", icon: KanbanSquare },
  { name: "My Students", href: "/dashboard/counselor/students", icon: Users },
  { name: "Calendar", href: "/dashboard/counselor/calendar", icon: Calendar },
]

const studentNav: NavItem[] = [
  { name: "Timeline", href: "/dashboard/student", icon: LayoutDashboard },
  { name: "Applications", href: "/dashboard/student/applications", icon: GraduationCap },
  { name: "Visa Progress", href: "/dashboard/student/visa", icon: Plane },
  { name: "Documents", href: "/dashboard/student/documents", icon: FileText },
]

export default function DashboardNav({ role }: { role: string }) {
  const pathname = usePathname()

  let navItems: NavItem[] = []
  if (role === "ADMIN") navItems = adminNav
  else if (role === "COUNSELOR") navItems = counselorNav
  else if (role === "STUDENT") navItems = studentNav

  return (
    <nav className="space-y-1 px-3">
      {navItems.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex items-center gap-3 px-3 py-2 rounded-md transition-colors
              ${isActive 
                ? "bg-blue-50 text-blue-700 font-medium" 
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}
            `}
          >
            <item.icon className={`h-5 w-5 ${isActive ? "text-blue-700" : "text-gray-400"}`} />
            <span className="text-sm">{item.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}
