import { NextRequest, NextResponse } from 'next/server'

interface ContactBody {
  name: string
  email: string
  message: string
}

export async function POST(req: NextRequest) {
  let body: ContactBody

  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Ugyldig anmodning' }, { status: 400 })
  }

  const { name, email, message } = body

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Alle felter er påkrævet' }, { status: 422 })
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Ugyldig email-adresse' }, { status: 422 })
  }

  // TODO: wire up an email provider here (e.g. Resend, Nodemailer, SendGrid).
  // For now we log to the server console so the form is structurally complete.
  console.log('[Kontaktformular] Ny besked:', { name, email, message })

  return NextResponse.json({ ok: true }, { status: 200 })
}
