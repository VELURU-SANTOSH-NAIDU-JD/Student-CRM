import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import PipelineClient from "./PipelineClient"

export default async function CounselorDashboard() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "COUNSELOR") {
    return <div>Unauthorized</div>
  }

  const initialLeads = await prisma.lead.findMany({
    where: { assignedToId: session.user.id }
  })

  return <PipelineClient initialLeads={initialLeads} />
}
