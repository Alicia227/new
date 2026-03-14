import { db } from '../src/lib/db'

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
  console.log('🌱 Initialisation de la base de données...\n')

  // Créer les 80 codes de formation
  const existingCodes = await db.formationCode.count()
  
  if (existingCodes === 0) {
    const codes = []
    for (let i = 0; i < 80; i++) {
      codes.push({
        code: generateCode()
      })
    }
    
    await db.formationCode.createMany({
      data: codes
    })
    console.log('✅ 80 codes de formation créés')
  } else {
    console.log(`ℹ️ ${existingCodes} codes existent déjà`)
  }

  // Créer l'administrateur
  const adminExists = await db.user.findFirst({
    where: { isAdmin: true }
  })

  if (!adminExists) {
    // Créer un code spécial pour l'admin
    const adminCode = 'ADMIN-SIG-2024-MASTER'
    await db.formationCode.create({
      data: { code: adminCode, isUsed: true, usedBy: 'Admin' }
    })

    const admin = await db.user.create({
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

  // Afficher quelques codes disponibles
  const availableCodes = await db.formationCode.findMany({
    where: { isUsed: false },
    take: 5
  })
  
  console.log('\n📋 Exemples de codes disponibles:')
  availableCodes.forEach(c => console.log(`   - ${c.code}`))
  
  console.log('\n✨ Initialisation terminée !')
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect())
