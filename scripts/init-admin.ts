import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

function generateCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = 'QG-'
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  code += '-'
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  code += '-'
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

async function main() {
  // Créer les 80 codes de formation
  const existingCodes = await prisma.formationCode.count()
  
  if (existingCodes === 0) {
    const codes = []
    for (let i = 0; i < 80; i++) {
      codes.push({
        code: generateCode()
      })
    }
    
    await prisma.formationCode.createMany({
      data: codes
    })
    console.log('✅ 80 codes de formation créés')
  } else {
    console.log(`ℹ️ ${existingCodes} codes existent déjà`)
  }

  // Créer l'administrateur
  const adminExists = await prisma.user.findFirst({
    where: { isAdmin: true }
  })

  if (!adminExists) {
    // Créer un code spécial pour l'admin
    const adminCode = 'ADMIN-SIG-2024-MASTER'
    await prisma.formationCode.create({
      data: { code: adminCode, isUsed: true, usedBy: 'Admin' }
    })

    const admin = await prisma.user.create({
      data: {
        nom: 'ADF',
        prenom: 'Géraud',
        code: adminCode,
        isAdmin: true
      }
    })
    console.log('✅ Administrateur créé avec le code:', adminCode)
    console.log('   ID Admin:', admin.id)
  } else {
    console.log('ℹ️ Administrateur existe déjà')
    console.log('   Code admin:', adminExists.code)
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
