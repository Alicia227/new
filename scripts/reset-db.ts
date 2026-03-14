import { db } from '../src/lib/db'

// Les 80 codes spécifiques fournis par l'utilisateur
const VALID_CODES = [
  "QG-7XK92-LM4PZ-AB81", "QG-4TQ38-KD9XA-PM72", "QG-9AZ71-RX4LM-JP60", "QG-2MP84-LQ7ZN-TX19",
  "QG-8DL53-ZQ6AT-RP40", "QG-6VR21-JX9KP-ZA73", "QG-5BX74-NL2QD-KM81", "QG-1QT39-ZP8AR-MX52",
  "QG-3LM60-XK4QA-ZT92", "QG-0RP81-LD7XA-JM36", "QG-5TA91-ZX3KL-RM84", "QG-8JX47-KQ2PA-TL93",
  "QG-6MN02-LA8ZX-RQ71", "QG-9KL54-XM7PD-JT83", "QG-3QA27-ZL6TX-KM90", "QG-2XZ71-TR8LM-PA45",
  "QG-7PL84-KA9ZX-MQ62", "QG-4AR29-ZX6LP-TK17", "QG-1ZM56-KT9XA-RL88", "QG-8KQ71-XL2MP-ZA36",
  "QG-6PT48-ZA1LM-KQ79", "QG-0ZX63-MT9PL-RA52", "QG-3XA92-LK4QZ-PT18", "QG-7LM34-ZA9KX-RP65",
  "QG-9KT51-XA8PL-MQ77", "QG-5RM20-ZQ1XA-LT84", "QG-8PL46-XT9KM-ZA31", "QG-1QA72-KX8LM-ZT53",
  "QG-2LM81-ZX5QT-RP90", "QG-4TX37-LA8MP-KQ11", "QG-7RP26-KA9XT-LM63", "QG-3ZL80-QT6XM-PA74",
  "QG-5XA19-LM7KT-ZP62", "QG-8LM42-KT1ZX-RA53", "QG-6PT91-XA3LQ-ZM24", "QG-1KM64-LA7ZX-QT82",
  "QG-9TX33-ZP4LM-KA71", "QG-2RL87-QX5MP-ZA90", "QG-4XA11-LM8KT-ZP39", "QG-7ZT25-KQ3XA-LM66",
  "QG-5LM83-XP4KT-ZA17", "QG-3XA50-KL7QT-RP91", "QG-6PT71-ZX2LM-KA45", "QG-9LM26-XA3KQ-ZT74",
  "QG-1ZT55-QP8LM-KA63", "QG-4KA80-LX7PT-ZM92", "QG-2XA19-KL5QT-RP37", "QG-7LM64-XA9KP-ZT51",
  "QG-8PT42-ZA6LM-KQ10", "QG-3KA75-XT1LM-ZP68", "QG-5LM22-KQ8XA-ZT96", "QG-6PT77-XM4LA-ZA31",
  "QG-9KA54-ZT3LM-XP81", "QG-1LM87-QA5ZT-KX24", "QG-2ZT68-LA9XP-KM73", "QG-4KA35-XM7ZT-LP60",
  "QG-7LM12-KQ9XA-ZT18", "QG-8ZT45-LA2KM-XP79", "QG-3KA64-XM8ZT-LP40", "QG-5ZT71-KA3LM-XP52",
  "QG-6LM93-XT5KA-ZP77", "QG-9ZT34-LM2XA-KQ90", "QG-1KA56-XM8ZT-LP71", "QG-2ZT18-KQ4XA-LM66",
  "QG-4LM75-XP9KA-ZT80", "QG-7ZT91-LA5KM-XP32", "QG-8LM40-KQ3XA-ZT74", "QG-3ZT52-LM7XA-KP86",
  "QG-5KA19-XT8LM-ZP47", "QG-6ZT66-LA2KM-XP55", "QG-9LM21-KQ5XA-ZT33", "QG-1ZT89-LM6XA-KP77",
  "QG-2LM44-XP3KA-ZT91", "QG-4ZT15-LA8KM-XP62", "QG-7LM37-KQ1XA-ZT84", "QG-8ZT58-LM9XA-KP22",
  "QG-3LM70-XP6KA-ZT55", "QG-5ZT41-LA4KM-XP99", "QG-6LM82-KQ7XA-ZT13", "QG-9ZT63-LM1XA-KP48"
]

// Code admin spécial
const ADMIN_CODE = 'ADMIN-SIG-2024-MASTER'

async function main() {
  console.log('🔄 Réinitialisation complète de la base de données...\n')

  // 1. Supprimer toutes les données existantes
  console.log('🗑️  Suppression des données existantes...')
  await db.message.deleteMany({})
  console.log('   - Messages supprimés')
  await db.user.deleteMany({})
  console.log('   - Utilisateurs supprimés')
  await db.formationCode.deleteMany({})
  console.log('   - Codes supprimés')

  // 2. Créer les 80 codes de formation
  console.log('\n📝 Création des 80 codes de formation...')
  for (const code of VALID_CODES) {
    await db.formationCode.create({ data: { code } })
  }
  console.log(`   ✅ ${VALID_CODES.length} codes créés`)

  // 3. Créer le code admin
  console.log('\n👑 Création du compte administrateur...')
  await db.formationCode.create({
    data: { code: ADMIN_CODE, isUsed: true, usedBy: 'Admin' }
  })

  const admin = await db.user.create({
    data: {
      nom: 'ADF',
      prenom: 'Géraud',
      code: ADMIN_CODE,
      isAdmin: true,
      isActive: true
    }
  })
  console.log(`   ✅ Admin créé: ${admin.prenom} ${admin.nom}`)
  console.log(`   📧 Code admin: ${ADMIN_CODE}`)

  // 4. Vérification
  const totalCodes = await db.formationCode.count()
  const totalUsers = await db.user.count()

  console.log('\n📊 Résumé:')
  console.log(`   - Codes de formation: ${totalCodes}`)
  console.log(`   - Utilisateurs: ${totalUsers}`)

  console.log('\n✨ Réinitialisation terminée avec succès!')
  console.log('\n🔐 Code administrateur: ADMIN-SIG-2024-MASTER')
  console.log('👤 Nom: ADF, Prénom: Géraud')
}

main()
  .catch((e) => {
    console.error('❌ Erreur:', e)
    process.exit(1)
  })
  .finally(() => db.$disconnect())
