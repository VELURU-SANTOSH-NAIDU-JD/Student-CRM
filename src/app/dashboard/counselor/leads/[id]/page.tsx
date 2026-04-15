import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import LeadProfileClient from "./LeadProfileClient"

export default async function LeadProfilePage(props: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)
  
  if (!session || session.user.role !== "COUNSELOR") {
    return <div>Unauthorized</div>
  }

  const { id } = await props.params

  const initialLead = await prisma.lead.findUnique({
    where: { 
      id: id,
      assignedToId: session.user.id
    }
  })

  // We skip notFound() if lead is purely local for now, but usually it's best to have fallback
  // Wait, if it's not found in DB but it IS in localStorage, the client component can handle it.
  // Actually, we'll just pass null if not found.

  return <LeadProfileClient initialLead={initialLead} leadId={id} />
}
