import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Vérifier si un utilisateur est admin et récupérer son ID
export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json()

    if (!code) {
      return NextResponse.json({ success: false, message: 'Code requis' }, { status: 400 })
    }

    const user = await db.user.findUnique({
      where: { code },
      select: { id: true, nom: true, prenom: true, code: true, isAdmin: true, isActive: true }
    })

    if (!user) {
      return NextResponse.json({ success: false, message: 'Utilisateur non trouvé' }, { status: 404 })
    }

    if (!user.isActive) {
      return NextResponse.json({ success: false, message: 'Compte désactivé. Contactez l\'administrateur.' }, { status: 403 })
    }

    return NextResponse.json({ success: true, user })

  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
