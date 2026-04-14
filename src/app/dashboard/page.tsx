import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/lib/auth"

export default async function DashboardIndex() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  // Redirect to role-specific dashboard
  switch (session.user.role) {
    case "ADMIN":
      redirect("/dashboard/admin")
    case "COUNSELOR":
      redirect("/dashboard/counselor")
    case "STUDENT":
      redirect("/dashboard/student")
    default:
      redirect("/login")
  }
}
