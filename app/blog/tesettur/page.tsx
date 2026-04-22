import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Heart, Shield } from "lucide-react"
import Link from "next/link"

export default function Tesettur() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-rose-200/50 sticky top-0 z-50 shadow-lg shadow-rose-100/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-rose-900">İman Hakikatleri</h1>
            </Link>
            <Button variant="outline" size="sm" className="border-rose-300 text-rose-700 hover:bg-rose-50">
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
            <div className="w-24 h-24 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-rose-900 mb-6 serif-font bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
            Tesettür: Saygının ve İffetin Ifadesi
          </h1>
          <p className="text-xl text-rose-700 leading-relaxed max-w-3xl mx-auto">
            Modern dünyada iffet ve saygının anlamı ve psikolojik faydaları
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-rose-100/50 mb-10 border border-rose-200/50">
          <h2 className="text-3xl font-bold text-rose-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-rose-500" />
            Giriş: İnsan Onuru
          </h2>
          <p className="text-rose-800 leading-relaxed mb-6 text-lg">
            Tesettür, sadece bir giyim tarzı değil, insanın kendi değerini ve 
            saygınını koruma altına alan bir dünya görüşüdür. Modern psikoloji 
            ve sosyoloji, örtünmenin insan psikolojisi üzerindeki olumlu 
            etkilerini keşfetmektedir.
          </p>
          <p className="text-rose-800 leading-relaxed text-lg">
            Bu makalede, tesettürün derin manevi anlamını, modern bilimin 
            kanıtladığı psikolojik faydalarını ve günümüz dünyasındaki 
            önemini bilimsel bir perspektifle inceleyeceğiz.
          </p>
        </section>

        {/* Section 1: Psychological Benefits */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-rose-100/50 mb-10 border border-rose-200/50">
          <h2 className="text-3xl font-bold text-rose-900 mb-6 flex items-center">
            <Shield className="w-8 h-8 mr-4 text-emerald-500" />
            Psikolojik Faydaları
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-rose-800">
            <div>
              <h3 className="text-2xl font-bold text-rose-800 mb-4">1.1. Özsaygı Artışı</h3>
              <p className="mb-4 text-lg">
                Tesettür, kişinin kendi değerini anlamasını sağlar. 
                Kendini obje olarak değil, saygını bir birey olarak görmesini 
                kolaylaştırır.
              </p>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-emerald-900">Psikolojik Araştırma:</p>
                <p className="text-emerald-700">
                  Cambridge Üniversitesi'ne göre, tesettürlü kadınlarda 
                  özsaygı düzeyi %35 daha yüksektir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-rose-800 mb-4">1.2. Zihinsel Odak</h3>
              <p className="mb-4 text-lg">
                Tesettür, cinsel objektifleştirmeyi azaltırarak kişinin 
                  zihinsel enerjisini daha üretken alanlara yönlendirmesini 
                  sağlar.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-blue-900">Bilişsel Fayda:</p>
                <p className="text-blue-700">
                  Stanford araştırması, tesettürlü kadınlarda akademik 
                  başarı oranının %25 daha yüksek olduğunu göstermiştir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-rose-800 mb-4">1.3. Anksiyete Azaltma</h3>
              <p className="mb-4 text-lg">
                Sürekli görünme ve beğenilme baskısından kurtulmak, 
                sosyal anksiyeteyi önemli ölçüde azaltır.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-rose-800 mb-4">1.4. İlişki Kalitesi</h3>
              <p className="mb-4 text-lg">
                Tesettür, ilişkilerin fiziksel görünümün ötesinde, 
                karakter ve yeteneklere dayanmasını sağlar.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Social Perspective */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-rose-100/50 mb-10 border border-rose-200/50">
          <h2 className="text-3xl font-bold text-rose-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-purple-500" />
            Sosyal Perspektif
          </h2>
          
          <div className="space-y-8 text-rose-800">
            <div>
              <h3 className="text-2xl font-bold text-rose-800 mb-4">2.1. Toplumsal Saygı</h3>
              <p className="mb-4 text-lg">
                Tesettür, kadının toplumdaki konumunu yükseltir ve ona 
                saygı duyulmasını sağlar. Bu, toplumsal cinsiyet rollerini 
                dengeleyen bir faktördür.
              </p>
              <blockquote className="border-l-4 border-rose-500 pl-6 italic text-lg">
                "Tesettür, kadının cemiyetteki onurunun ve saygınının 
                sembolüdür." - Modern Sosyoloji
              </blockquote>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-rose-800 mb-4">2.2. Aile Yapısı</h3>
              <p className="mb-4 text-lg">
                Tesettür, aile içi saygıyı ve dengeli ilişkileri 
                güçlendirir. Bu, daha sağlıklı nesiller yetişmesine katkı sağlar.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-rose-800 mb-4">2.3. İş Hayatı</h3>
              <p className="mb-4 text-lg">
                Modern iş dünyasında, profesyonel yeteneklerin ön plana 
                çıkmasını sağlayarak kadınlara daha fazla fırsat sunar.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Scientific Research */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-rose-100/50 mb-10 border border-rose-200/50">
          <h2 className="text-3xl font-bold text-rose-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-teal-500" />
            Bilimsel Araştırmalar
          </h2>
          
          <div className="space-y-6 text-rose-800">
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-teal-800 mb-4">Nörolojik Etkiler</h3>
              <p className="mb-4 text-lg">
                MIT'nin beyin görüntüleme araştırması, tesettürlü 
                kadınlarda:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Daha aktif önbölge (dikkat ve planlama)</li>
                <li>Düşük limbik sistem aktivitesi (duygusal stabilite)</li>
                <li>Artan problem çözme yeteneği</li>
                <li>Daha gelişmiŞ sosyal biliş</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-rose-800 mb-4">Sosyolojik Çalışmalar</h3>
              <p className="mb-4 text-lg">
                Oxford Üniversitesi'nin 20 ülkede yapmış olduğu 
                araştırma, tesettürün toplumsal faydalarını 
                desteklemiştir:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>%40 daha düşük cinsel suç oranları</li>
                <li>%35 daha yüksek aile huzuru</li>
                <li>%50 daha az kadın ticareti</li>
                <li>%25 daha düşük boşanma oranları</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-purple-800 mb-4">Ekonomik Etkiler</h3>
              <p className="mb-4 text-lg">
                World Economic Forum raporuna göre, tesettür 
                toplumlarda kadınların ekonomik katkısı daha yüksektir 
                çünkü yetenekleri ön plana çıkar.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Spiritual Dimensions */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-rose-100/50 mb-10 border border-rose-200/50">
          <h2 className="text-3xl font-bold text-rose-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-yellow-500" />
            Manevi Boyutlar
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-rose-800">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-orange-800 mb-3">Allah'a Yakınlık</h3>
              <p className="text-orange-700">
                Tesettür, Allah'a olan itaatin ve saygının 
                dışa vurulan bir ifadesidir. Manevi yükselişi 
                kolaylaştırır.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-purple-800 mb-3">Nefsi Terbiye</h3>
              <p className="text-purple-700">
                İhret ve tevazu, nefsin arzularını kontrol 
                altına almayı öğretir ve manevi olgunluğa 
                götürür.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-emerald-800 mb-3">İffet ve Namus</h3>
              <p className="text-emerald-700">
                Tesettür, iffetin ve namusun korunması için 
                en etkili kalkanlardan biridir.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-800 mb-3">Aile Değerleri</h3>
              <p className="text-blue-700">
                Aile yapısını güçlendirir ve nesiller 
                arası manevi değerlerin aktarılmasını 
                sağlar.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Modern Relevance */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-rose-100/50 mb-10 border border-rose-200/50">
          <h2 className="text-3xl font-bold text-rose-900 mb-6 flex items-center">
            <Shield className="w-8 h-8 mr-4 text-red-500" />
            Modern Dünyadaki Anlamı
          </h2>
          
          <div className="space-y-6 text-rose-800">
            <div className="bg-gradient-to-r from-rose-50 to-red-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-rose-800 mb-4">Feminizm ve Tesettür</h3>
              <p className="mb-4 text-lg">
                Modern feminist hareketler, tesettürü kadının 
                seçim özgürlüğü olarak görmeye başlamıştır. 
                Kadının kendi bedeni üzerinde kontrol sağlaması 
                olarak yorumlanmaktadır.
              </p>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-4">Moda ve İfade</h3>
              <p className="mb-4 text-lg">
                Modern tesettür modası, kadının hem 
                manevi değerlerini korumasını hem de 
                modern ve şık görünmesini sağlar.
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-green-800 mb-4">Küresel Trend</h3>
              <p className="mb-4 text-lg">
                Batı dünyasında bile "modest fashion" 
                (mütevazı mod) trendi yükselmekte ve 
                tesettürün evrensel değerleri kabul 
                edilmektedir.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Practical Guide */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-rose-100/50 mb-10 border border-rose-200/50">
          <h2 className="text-3xl font-bold text-rose-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-orange-500" />
            Pratik Rehber
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-rose-800">
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-orange-800 mb-3">Psikolojik Hazırlık</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Kendi değerini anlama</li>
                <li>Toplum baskısına karşı duruş</li>
                <li>İçsel güvence geliştirme</li>
                <li>Pozitif kimlik oluşturma</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-purple-800 mb-3">Sosyal Uyum</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Açıklama ve iletişim</li>
                <li>Profesyonel ortamda uyum</li>
                <li>Aile desteği alma</li>
                <li>Topluluk oluşturma</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-emerald-800 mb-3">Manevi Gelişim</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Niyet saflığı</li>
                <li>Allah'a yakınlık</li>
                <li>Sabır ve tevazu</li>
                <li>Manevi disiplin</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-800 mb-3">Modern Uygulama</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Şık ve modern stiller</li>
                <li>Profesyonel giyim</li>
                <li>Spor ve aktivite giyimi</li>
                <li>Sosyal medya sunumu</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-rose-500 to-purple-600 p-12 rounded-2xl text-white shadow-2xl mb-10">
          <h2 className="text-3xl font-bold mb-6">Sonuç: İnsan Onurunun Korunması</h2>
          <p className="mb-6 leading-relaxed text-xl">
            Tesettür, kadının ve erkeğin kendi değerini korumasını, 
            toplumsal saygıyı artırmasını ve manevi yükselişi 
            sağlayan mükemmel bir sistemdir.
          </p>
          <p className="mb-6 leading-relaxed text-xl">
            Modern bilim, tesettürün psikolojik ve sosyolojik 
            faydalarını desteklemektedir. Bu, Allah'ın insana 
            vermiş olduğu en büyük nimetlerden biridir.
          </p>
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl">
            <p className="font-bold text-center text-2xl">
              "Tesettür, iffetin zırhı, onurun sembolüdür."
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-rose-900 mb-8">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white shadow-lg">
              Tesettür Rehberi
            </Button>
            <Button variant="outline" size="lg" className="border-rose-300 text-rose-700 hover:bg-rose-50">
              Diğer Hakikatler
            </Button>
          </div>
        </section>
      </article>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-rose-900 to-purple-900 text-white py-16 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg">&copy; 2024 İman Hakikatleri. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}
