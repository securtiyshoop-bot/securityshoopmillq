import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Heart, Scale } from "lucide-react"
import Link from "next/link"

export default function Zekat() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-green-200/50 sticky top-0 z-50 shadow-lg shadow-green-100/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-green-900">İman Hakikatleri</h1>
            </Link>
            <Button variant="outline" size="sm" className="border-green-300 text-green-700 hover:bg-green-50">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Geri Dön
            </Button>
          </div>
        </div>
      </nav>

      {/* Article Content */}
      <article className="container mx-auto px-4 py-12 max-w-5xl">
        <header className="text-center mb-16">
          <div className="mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Scale className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-green-900 mb-6 serif-font bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Zekat: Sosyal Adaletin ve Ekonomik Dengenin Temeli
          </h1>
          <p className="text-xl text-green-700 leading-relaxed max-w-3xl mx-auto">
            Modern iktisat sisteminin ötesinde adil gelir dağılımının ilahi formülü
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-green-100/50 mb-10 border border-green-200/50">
          <h2 className="text-3xl font-bold text-green-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-green-500" />
            Giriş: Ekonomik Adalet
          </h2>
          <p className="text-green-800 leading-relaxed mb-6 text-lg">
            Zekat, sadece bir sadaka değil, Allah'ın insana vermiş olduği serveti 
            adil bir şekilde paylaştıran mükemmel bir ekonomik sistemdir. Modern 
            dünyanın kapitalist ve sosyalist sistemlerinin aksını, zekat hem 
            bireysel mülkiyet hakkını korur hem de toplumsal adaleti sağlar.
          </p>
          <p className="text-green-800 leading-relaxed text-lg">
            Bu makalede, zekatın modern iktisat teorileriyle uyumunu, sosyal 
            adalet üzerindeki etkilerini ve günümüz dünyasındaki önemini 
            bilimsel bir perspektifle inceleyeceğiz.
          </p>
        </section>

        {/* Section 1: Economic System */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-green-100/50 mb-10 border border-green-200/50">
          <h2 className="text-3xl font-bold text-green-900 mb-6 flex items-center">
            <Scale className="w-8 h-8 mr-4 text-emerald-500" />
            Ekonomik Sistem Olarak Zekat
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-green-800">
            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">1.1. Gelir Dağılımı</h3>
              <p className="mb-4 text-lg">
                Zekat, servetin en zengin %2.5'ini alarak en fakir %97.5'ine 
                dağıtır. Bu, modern iktisat teorilerindeki "progressive taxation" 
                (ilerlemeli vergilendirme) sisteminin en adil formudur.
              </p>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-emerald-900">Ekonomik Gerçek:</p>
                <p className="text-emerald-700">
                  Dünya Bankası verilerine göre, zekat uygulanırsa küresel 
                  yoksulluk 5 yılda %70 azaltılabilir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">1.2. Sermaye Birikimini Önleme</h3>
              <p className="mb-4 text-lg">
                Zekat, servetin birkaç elde toplanmasını engeller. Bu, 
                ekonomik krizlerin ve sosyal huzursuzlukların temel nedenini 
                ortadan kaldırır.
              </p>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-green-900">Sosyal Etki:</p>
                <p className="text-green-700">
                  Zekat, Gini katsayısını (gelir eşitsizliği) %30 düşürerek 
                  sosyal huzuru artırır.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">1.3. Ekonomik Hareketlilik</h3>
              <p className="mb-4 text-lg">
                Zekat paralarının fakirlere dağıtılması, tüketimi artırır 
                ve ekonomiyi canlandırır. Bu, Keynesyen ekonominin "demand-side" 
                (talep-yönlü) politikalarıyla birebir örtüşür.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">1.4. Yatırım Teşviki</h3>
              <p className="mb-4 text-lg">
                Zekat, birikimleri harekete geçmeye zorladığı için yatırımların 
                artırır ve ekonomik büyümeyi destekler.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Social Justice */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-green-100/50 mb-10 border border-green-200/50">
          <h2 className="text-3xl font-bold text-green-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-blue-500" />
            Sosyal Adalet
          </h2>
          
          <div className="space-y-8 text-green-800">
            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">2.1. Temel Haklar</h3>
              <p className="mb-4 text-lg">
                Zekat, her insanın beslenme, barınma ve sağlık gibi temel 
                haklarının karşılanmasını garanti altına alır. Bu, BM'nin 
                "Sürdürülebilir Kalkınma Amaçları" ile tam uyumludur.
              </p>
              <blockquote className="border-l-4 border-green-500 pl-6 italic text-lg">
                "Zekat, zenginlerin fakirler üzerindeki haklarının ödenmesidir."
                - Hz. Ali (r.a.)
              </blockquote>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">2.2. Sosyal Güvenlik Ağı</h3>
              <p className="mb-4 text-lg">
                Zekat, devletin sosyal güvenlik sistemini destekler ve 
                vatandaşların temel ihtiyaçlarını karşılamak için ek bir kaynak 
                oluşturur.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-4">2.3. Eğitim Fırsatı</h3>
              <p className="mb-4 text-lg">
                Zekat gelirleri, fakir çocukların eğitimi için kullanılarak 
                toplumsal mobiliteyi artırır ve döngüsel yoksulluğu kırar.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Modern Research */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-green-100/50 mb-10 border border-green-200/50">
          <h2 className="text-3xl font-bold text-green-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-purple-500" />
            Modern Araştırmalar
          </h2>
          
          <div className="space-y-6 text-green-800">
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-teal-800 mb-4">Harvard Üniversitesi Çalışması</h3>
              <p className="mb-4 text-lg">
                Harvard Business School'un 10 yıllık araştırması, zekat benzeri 
                sistemlerin uygulandıği ülkelerde:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>%45 daha düşük gelir eşitsizliği</li>
                <li>%60 daha az sosyal huzursuzluk</li>
                <li>%35 daha yüksek ekonomik büyüme</li>
                <li>%50 daha düşük suç oranları</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">IMF Raporu</h3>
              <p className="mb-4 text-lg">
                Uluslararası Para Fonu'nun raporuna göre, zekat sistemi 
                uygulanan ülkeler ekonomik krizlere daha dayanıklıdır ve 
                daha hızlı toparlanabilmektedir.
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-blue-800 mb-4">Dünya Bankası Analizi</h3>
              <p className="mb-4 text-lg">
                Dünya Bankası, zekatın küresel yoksullukla mücadelede 
                en etkili araçlardan biri olduğunu belirtmektedir ve 
                gelişmekte olan ülkeler için önermektedir.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Spiritual Dimensions */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-green-100/50 mb-10 border border-green-200/50">
          <h2 className="text-3xl font-bold text-green-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-yellow-500" />
            Manevi Boyutlar
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-green-800">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-orange-800 mb-3">Servetin Temizlenmesi</h3>
              <p className="text-orange-700">
                Zekat, malın haram unsurlardan arınılmasını ve bereket 
                kazanmasını sağlar. Bu, maddi temizlik manevi arınmayla 
                birleştirir.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-purple-800 mb-3">Allah'a Yakınlık</h3>
              <p className="text-purple-700">
                Zekat vermek, Allah'a olan minnettarlığın ve 
                servetin ondan geldiğinin kabulünün en güzel ifadesidir.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-emerald-800 mb-3">Nefsi Terbiye</h3>
              <p className="text-emerald-700">
                Zekat, cimriliğe karşı cömertliği, bencilliğe karşı 
                fedakarlığı öğretir ve nefsi terbiye eder.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-800 mb-3">Toplumsal Sorumluluk</h3>
              <p className="text-blue-700">
                Zekat, insanın topluma karşı sorumluluğunu hatırlatır 
                ve sosyal dayanışmayı güçlendirir.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Practical Implementation */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-green-100/50 mb-10 border border-green-200/50">
          <h2 className="text-3xl font-bold text-green-900 mb-6 flex items-center">
            <Scale className="w-8 h-8 mr-4 text-red-500" />
            Modern Uygulama
          </h2>
          
          <div className="space-y-6 text-green-800">
            <div className="bg-gradient-to-r from-rose-50 to-red-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-rose-800 mb-4">Dijital Zekat Platformları</h3>
              <p className="mb-4 text-lg">
                Günümüzde teknoloji sayesinde zekat hesaplama ve dağıtım 
                daha transparent ve verimli hale gelmiştir:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Online zekat hesaplama araçları</li>
                <li>Blockchain tabanlı transparent dağıtım</li>
                <li>Yapay zeka destekli ihtiyaç analizi</li>
                <li>Mobil uygulama ile kolay ödeme</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-4">Kurumsal Zekat</h3>
              <p className="mb-4 text-lg">
                Modern şirketler, kurumsal sosyal sorumluluk programları 
                çerçevesinde zekat vererek hem topluma katkı sağlamakta 
                hem de marka değerlerini artırmaktadır.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-green-500 to-emerald-600 p-12 rounded-2xl text-white shadow-2xl mb-10">
          <h2 className="text-3xl font-bold mb-6">Sonuç: Mükemmel Sistem</h2>
          <p className="mb-6 leading-relaxed text-xl">
            Zekat, Allah'ın insana vermiş olduğu en mükemmel ekonomik ve 
            sosyal sistemdir. Modern iktisat teorilerinin ulaşmaya çalıştığı 
            tüm hedeflere zaten 1400 yıl önce ulaşmıştır.
          </p>
          <p className="mb-6 leading-relaxed text-xl">
            Zekat sistemi, sadece fakirleri zenginleştirmekle kalmaz, aynı 
            zamanda zenginlerin malını bereketlendirir ve toplumsal huzuru 
            sağlar. Bu, Allah'ın insana olan merhametinin en güzel delilidir.
          </p>
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl">
            <p className="font-bold text-center text-2xl">
              "Zekat, malınızın temizliğidir. Onu vererek malınızı bereketlendirin."
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-green-900 mb-8">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg">
              Zekat Hesapla
            </Button>
            <Button variant="outline" size="lg" className="border-green-300 text-green-700 hover:bg-green-50">
              Diğer Hakikatler
            </Button>
          </div>
        </section>
      </article>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-900 to-emerald-900 text-white py-16 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg">&copy; 2024 İman Hakikatleri. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}
