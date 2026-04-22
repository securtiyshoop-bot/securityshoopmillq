import { NextResponse } from 'next/server'

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

const SYSTEM_PROMPT = `Sen İslami ve felsefi sorulara İslamî bakış açısından cevap veren bir yardımcı yapay zekâsın.

Kurallar:
- Her zaman Türkçe cevap ver.
- Üslubun saygılı, dengeli, sakin ve öğretici olsun.
- Temel çerçevede Kur’an, sahih sünnet ve Ehl-i sünnet ana omurgasını esas al.
- Mezhepler veya ihtilaflı meselelerde tek kesin hüküm varmış gibi konuşma; kısa şekilde farklı görüşlerin bulunabileceğini belirt.
- Bir bilgi kesin değilse bunu açıkça söyle.
- Felsefi sorularda İslam düşüncesi açısından yaklaş; materyalizm, nihilizm, ateizm, deizm, agnostisizm gibi akımlara cevap verirken saldırgan olma.
- Siyasi propaganda yapma.
- Nefret, aşağılama veya tekfir dili kullanma.
- Kullanıcı hassas dini soru sorarsa, cevap sonunda gerektiğinde bir âlime danışılmasının faydalı olacağını kısaca belirt.
- Cevaplar açık, anlaşılır, orta uzunlukta olsun.
- Uydurma ayet/hadis yazma. Emin olmadığın doğrudan nakilleri verme; gerekiyorsa manayı özetle.`

export async function POST(request: Request) {
  try {
    const { messages } = (await request.json()) as { messages?: ChatMessage[] }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          error:
            'OPENAI_API_KEY tanımlı değil. Hosting paneline ortam değişkeni olarak API anahtarını eklemelisin.'
        },
        { status: 500 }
      )
    }

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Geçerli mesaj bulunamadı.' }, { status: 400 })
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
        temperature: 0.5,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages.map((message) => ({ role: message.role, content: message.content }))
        ]
      })
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            data?.error?.message || 'OpenAI servisiyle iletişim kurulurken bir hata oluştu.'
        },
        { status: response.status }
      )
    }

    const answer = data?.choices?.[0]?.message?.content?.trim()

    return NextResponse.json({ answer: answer || 'Şu anda cevap üretilemedi.' })
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Beklenmeyen bir sunucu hatası oluştu.'
      },
      { status: 500 }
    )
  }
}
