import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import LeadsClient from "./LeadsClient"

export default async function LeadsPage({ searchParams }: { searchParams: { stage?: string } }) {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "COUNSELOR") {
    return <div>Unauthorized</div>
  }

  const stage = searchParams.stage || "NEW_LEAD"

  // Fetch ALL leads assigned to counselor so client can seed localStorage completely
  const initialLeads = await prisma.lead.findMany({
    where: { 
      assignedToId: session.user.id
    },
    orderBy: { createdAt: "desc" }
  })

  return <LeadsClient initialLeads={initialLeads} currentStage={stage} />
}
