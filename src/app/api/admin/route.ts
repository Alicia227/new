import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Récupérer tous les utilisateurs (admin seulement)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const adminCode = searchParams.get('adminCode')

    // Vérifier que c'est l'admin
    const admin = await db.user.findFirst({
      where: { code: adminCode || '', isAdmin: true }
    })

    if (!admin) {
      return NextResponse.json({ success: false, message: 'Accès non autorisé' }, { status: 403 })
    }

    // Récupérer tous les utilisateurs avec leurs stats
    const users = await db.user.findMany({
      where: { isAdmin: false },
      orderBy: { createdAt: 'desc' },
      include: {
        sentMessages: {
          where: { receiverId: admin.id },
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      }
    })

    // Compter les messages non lus pour chaque utilisateur
    const usersWithUnread = await Promise.all(
      users.map(async (user) => {
        const unreadCount = await db.message.count({
          where: { senderId: user.id, receiverId: admin.id, isRead: false }
        })
        return {
          ...user,
          unreadMessages: unreadCount
        }
      })
    )

    return NextResponse.json({ success: true, users: usersWithUnread })

  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// POST - Actions admin (désactiver/réactiver utilisateur)
export async function POST(request: NextRequest) {
  try {
    const { adminCode, action, userId, reason } = await request.json()

    // Vérifier que c'est l'admin
    const admin = await db.user.findFirst({
      where: { code: adminCode, isAdmin: true }
    })

    if (!admin) {
      return NextResponse.json({ success: false, message: 'Accès non autorisé' }, { status: 403 })
    }

    if (action === 'toggle_active') {
      const user = await db.user.findUnique({ where: { id: userId } })
      if (!user) {
        return NextResponse.json({ success: false, message: 'Utilisateur non trouvé' }, { status: 404 })
      }

      const updatedUser = await db.user.update({
        where: { id: userId },
        data: { isActive: !user.isActive }
      })

      // Envoyer un message système à l'utilisateur
      if (!user.isActive) {
        await db.message.create({
          data: {
            senderId: admin.id,
            receiverId: userId,
            content: `Votre compte a été réactivé. Vous pouvez maintenant accéder à la formation.`
          }
        })
      } else {
        await db.message.create({
          data: {
            senderId: admin.id,
            receiverId: userId,
            content: `Votre compte a été désactivé. Raison: ${reason || 'Violation des règles de la plateforme'}. Contactez l'administrateur pour plus d'informations.`
          }
        })
      }

      return NextResponse.json({ 
        success: true, 
        user: updatedUser,
        message: updatedUser.isActive ? 'Utilisateur réactivé' : 'Utilisateur désactivé'
      })
    }

    return NextResponse.json({ success: false, message: 'Action inconnue' }, { status: 400 })

  } catch (error) {
    console.error('Erreur:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
