import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.user.create({
    data: {
      email: 'admin@roys.com',
      name: 'Admin Roy',
      password: 'password123', // plain text for prototype, normally hashed
      role: 'ADMIN',
    },
  })

  const counselor1 = await prisma.user.create({
    data: {
      email: 'counselor1@roys.com',
      name: 'Sarah Counselor',
      password: 'password123',
      role: 'COUNSELOR',
    },
  })

  const student1 = await prisma.user.create({
    data: {
      email: 'student1@gmail.com',
      name: 'John Student',
      password: 'password123',
      role: 'STUDENT',
      applications: {
        create: [
          {
            university: 'Oxford University',
            course: 'MSc Computer Science',
            stage: 'UNDER_REVIEW',
          }
        ]
      },
      visas: {
        create: [
          {
            country: 'UK',
            stage: 'IN_PREPARATION',
          }
        ]
      }
    },
  })

  const student2 = await prisma.user.create({
    data: {
      email: 'student2@gmail.com',
      name: 'Emma Student',
      password: 'password123',
      role: 'STUDENT',
      applications: {
        create: [
          {
            university: 'University of Toronto',
            course: 'BSc Psychology',
            stage: 'OFFER_RECEIVED',
          }
        ]
      },
      visas: {
        create: [
          {
            country: 'Canada',
            stage: 'SUBMITTED',
          }
        ]
      }
    },
  })

  await prisma.lead.createMany({
    data: [
      {
        name: 'Alice Prospect',
        email: 'alice@example.com',
        phone: '1234567890',
        source: 'Website Form',
        score: 80,
        stage: 'NEW_LEAD',
        assignedToId: counselor1.id,
      },
      {
        name: 'Bob Prospect',
        email: 'bob@example.com',
        phone: '0987654321',
        source: 'Referral',
        score: 40,
        stage: 'CONTACTED',
        assignedToId: counselor1.id,
      },
      {
        name: 'Charlie Prospect',
        email: 'charlie@example.com',
        phone: '5551234567',
        source: 'Google Ads',
        score: 95,
        stage: 'APPLICATION',
        assignedToId: counselor1.id,
      }
    ]
  })

  console.log('Seed completed')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
