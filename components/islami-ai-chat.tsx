'use client'

import { FormEvent, useState } from 'react'
import { Send, Sparkles, Loader2, ShieldAlert } from 'lucide-react'

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

const starters = [
  'Allah’ın varlığına dair deliller nelerdir?',
  'Kader ile insan iradesi nasıl birlikte anlaşılır?',
  'İslam’a göre hayatın anlamı nedir?',
  'Bir filozofun şüpheciliğine İslami açıdan nasıl cevap verilir?'
]

export default function IslamiAiChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Selamün aleyküm. İslami ve felsefi sorularını, Kur’an, sünnet ve klasik İslam düşüncesi ekseninde; saygılı ve anlaşılır bir dille cevaplayabilirim. Dilersen sorunu yaz.'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const askQuestion = async (question: string) => {
    const trimmed = question.trim()
    if (!trimmed || loading) return

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: trimmed }]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/islami-ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: nextMessages.slice(-8)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || 'Bir hata oluştu.')
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.answer || 'Şu anda cevap üretilemedi.' }
      ])
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Beklenmeyen bir hata oluştu.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await askQuestion(input)
  }

  return (
    <section id="islami-ai" className="py-24 bg-gradient-to-br from-white to-amber-50/80">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-200 bg-white/80 text-amber-800 font-medium mb-5">
              <Sparkles className="w-4 h-4" />
              İslami Bakış Açılı Yapay Zekâ
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-luxury-gradient mb-4 heading-luxury">
              Sorunu Sor, Cevabını Al
            </h2>
            <p className="text-lg md:text-xl text-amber-800 max-w-3xl mx-auto leading-relaxed">
              Bu asistan; İslami ve felsefi sorulara İslamî bakış açısından, sade ve saygılı cevaplar üretmek için tasarlanmıştır.
            </p>
          </div>

          <div className="luxury-card rounded-3xl p-4 md:p-6">
            <div className="grid gap-4 mb-5 md:grid-cols-2">
              {starters.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => askQuestion(starter)}
                  className="text-left rounded-2xl border border-amber-200 bg-white/80 px-4 py-4 text-amber-900 hover:border-amber-400 hover:bg-amber-50 transition"
                >
                  {starter}
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-amber-200 bg-white/90 shadow-sm overflow-hidden">
              <div className="max-h-[460px] overflow-y-auto p-4 md:p-6 space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-4 py-3 whitespace-pre-wrap leading-7 ${
                        message.role === 'user'
                          ? 'bg-amber-600 text-white'
                          : 'bg-amber-50 text-amber-950 border border-amber-100'
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-3 rounded-2xl px-4 py-3 bg-amber-50 text-amber-900 border border-amber-100">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Cevap hazırlanıyor...
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-amber-100 p-4 md:p-5 bg-white">
                <form onSubmit={handleSubmit} className="space-y-3">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="İslami veya felsefi sorunu buraya yaz..."
                    rows={4}
                    className="w-full resize-none rounded-2xl border border-amber-200 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 bg-amber-50/40 text-amber-950"
                  />

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div className="inline-flex items-start gap-2 text-sm text-amber-800 bg-amber-50 rounded-2xl px-3 py-2 border border-amber-100">
                      <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>
                        Cevaplar bilgilendirme amaçlıdır. Dini hükümlerde en güvenilir yol, ehil bir âlime veya yetkin kaynağa danışmaktır.
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading || !input.trim()}
                      className="inline-flex items-center justify-center gap-2 luxury-button disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      Gönder
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>

                {error && (
                  <p className="mt-3 text-sm text-red-600">{error}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
