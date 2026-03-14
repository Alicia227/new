import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { nom, prenom, code } = await request.json();

    if (!nom || !prenom || !code) {
      return NextResponse.json(
        { success: false, message: 'Tous les champs sont obligatoires.' },
        { status: 400 }
      );
    }

    const formationCode = await db.formationCode.findUnique({
      where: { code }
    });

    if (!formationCode) {
      return NextResponse.json(
        { success: false, message: 'Code de formation invalide. Ce code n\'existe pas dans notre système.' },
        { status: 400 }
      );
    }

    if (formationCode.isUsed) {
      const existingUser = await db.user.findUnique({
        where: { code }
      });

      if (existingUser) {
        // Vérifier si le compte est actif
        if (!existingUser.isActive) {
          return NextResponse.json(
            { success: false, message: 'Votre compte a été désactivé. Contactez l\'administrateur.' },
            { status: 403 }
          );
        }

        if (existingUser.nom.toLowerCase() === nom.trim().toLowerCase() && 
            existingUser.prenom.toLowerCase() === prenom.trim().toLowerCase()) {
          return NextResponse.json({
            success: true,
            message: 'Reconnexion réussie !',
            user: {
              id: existingUser.id,
              nom: existingUser.nom,
              prenom: existingUser.prenom,
              code: existingUser.code,
              isAdmin: existingUser.isAdmin
            },
            isReconnection: true
          });
        } else {
          return NextResponse.json(
            { success: false, message: 'Ce code a déjà été utilisé par une autre personne. Vérifiez vos identifiants (nom et prénom exacts).' },
            { status: 400 }
          );
        }
      }
      
      return NextResponse.json(
        { success: false, message: 'Ce code de formation a déjà été utilisé.' },
        { status: 400 }
      );
    }

    const user = await db.user.create({
      data: {
        nom: nom.trim(),
        prenom: prenom.trim(),
        code
      }
    });

    await db.formationCode.update({
      where: { code },
      data: {
        isUsed: true,
        usedBy: `${prenom.trim()} ${nom.trim()}`,
        usedAt: new Date()
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Inscription réussie !',
      user: {
        id: user.id,
        nom: user.nom,
        prenom: user.prenom,
        code: user.code,
        isAdmin: user.isAdmin
      },
      isReconnection: false
    });

  } catch (error) {
    console.error('Erreur:', error);
    return NextResponse.json(
      { success: false, message: 'Une erreur est survenue. Veuillez réessayer.' },
      { status: 500 }
    );
  }
}
