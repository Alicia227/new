import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Récupérer les messages
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const otherUserId = searchParams.get('otherUserId')

    if (!userId || !otherUserId) {
      return NextResponse.json({ success: false, message: 'IDs utilisateurs requis' }, { status: 400 })
    }

    // Récupérer les messages entre les deux utilisateurs
    const messages = await db.message.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: userId }
        ]
      },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: { select: { id: true, nom: true, prenom: true, isAdmin: true } }
      }
    })

    // Marquer les messages reçus comme lus
    await db.message.updateMany({
      where: {
        senderId: otherUserId,
        receiverId: userId,
        isRead: false
      },
      data: { isRead: true }
    })

    return NextResponse.json({ success: true, messages })

  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// POST - Envoyer un message
export async function POST(request: NextRequest) {
  try {
    const { senderId, receiverId, content } = await request.json()

    if (!senderId || !receiverId || !content) {
      return NextResponse.json({ success: false, message: 'Données incomplètes' }, { status: 400 })
    }

    const message = await db.message.create({
      data: {
        senderId,
        receiverId,
        content: content.trim()
      },
      include: {
        sender: { select: { id: true, nom: true, prenom: true, isAdmin: true } }
      }
    })

    return NextResponse.json({ success: true, message })

  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// PUT - Obtenir le nombre de messages non lus
export async function PUT(request: NextRequest) {
  try {
    const { userId } = await request.json()

    if (!userId) {
      return NextResponse.json({ success: false, message: 'ID utilisateur requis' }, { status: 400 })
    }

    const unreadCount = await db.message.count({
      where: { receiverId: userId, isRead: false }
    })

    return NextResponse.json({ success: true, unreadCount })

  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
