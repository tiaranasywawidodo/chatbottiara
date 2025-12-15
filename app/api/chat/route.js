import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { messages } = await req.json();

    const GROQ_API_KEY = process.env.GROQ_API_KEY; // ambil dari environment

    const res = await fetch('https://api.groq.com/v1/query', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: '*[_type=="post"]' }),
    });

    if (!res.ok) return NextResponse.json({ error: 'Gagal fetch dari GROQ' }, { status: 500 });

    const data = await res.json();
    const reply = data.result?.[0]?.title || 'Tidak ada data.';

    return NextResponse.json({ message: reply });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Terjadi error server' }, { status: 500 });
  }
}
