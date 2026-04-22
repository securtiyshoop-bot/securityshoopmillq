import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Heart, Sun } from "lucide-react"
import Link from "next/link"

export default function Oruc() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-amber-200/50 sticky top-0 z-50 shadow-lg shadow-amber-100/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-amber-900">İman Hakikatleri</h1>
            </Link>
            <Button variant="outline" size="sm" className="border-amber-300 text-amber-700 hover:bg-amber-50">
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
            <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Sun className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-amber-900 mb-6 serif-font bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Oruç: Sağlık ve Ruhani Arınmanın Birliği
          </h1>
          <p className="text-xl text-amber-700 leading-relaxed max-w-3xl mx-auto">
            Modern tıbbın kanıtladığı faydaları ve manevi derinliği
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-amber-500" />
            Giriş: Beden ve Ruh Detoksu
          </h2>
          <p className="text-amber-800 leading-relaxed mb-6 text-lg">
            Oruç, sadece aç kalmak değil, bedeni ve ruhu arındıran, modern bilimin 
            faydalarını keşfettiği muhteşem bir ibadettir. Ramazan ayında oruç tutmak, 
            insanın hem fiziksel hem de ruhsal olarak yenilenmesini sağlar.
          </p>
          <p className="text-amber-800 leading-relaxed text-lg">
            Günümüzde birçok doktor ve bilim insanı, arıklama orucunun (intermittent fasting) 
            sağlık için en etkili yöntemlerden biri olduğunu kabul etmektedir. Bu makalede, 
            orucun bilimsel faydalarını ve manevi derinliğini inceleyeceğiz.
          </p>
        </section>

        {/* Section 1: Health Benefits */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <Sun className="w-8 h-8 mr-4 text-emerald-500" />
            Sağlık Faydaları
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-amber-800">
            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">1.1. Hücre Yenilenmesi</h3>
              <p className="mb-4 text-lg">
                Oruç sırasında vücut, otofaji denilen hücre temizleme sürecini başlatır. 
                Bu süreçte, hasarlı hücreler temizlenir ve yenilenir.
              </p>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-emerald-900">Bilgi Notu:</p>
                <p className="text-emerald-700">
                  2016 Nobel Tıp Ödülü, otofajinin kanser ve Alzheimer gibi hastalıkları 
                  önlediğini göstermiştir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">1.2. İnsülin Duyarlılığı</h3>
              <p className="mb-4 text-lg">
                Oruç, İnsülin duyarlılığını artırarak diyabet riskini önemli ölçüde 
                düşürür ve kan şekerini düzenler.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-blue-900">Tıbbi Araştırma:</p>
                <p className="text-blue-700">
                  American Diabetes Association'a göre, arıklama orucu tip 2 
                  diyabet riskini %40 azaltır.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">1.3. Kalp Sağlığı</h3>
              <p className="mb-4 text-lg">
                Oruç, kolesterol seviyelerini düzeltir, kan basıncını düzenler ve 
                kalp damar sağlığını korur.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">1.4. Beyin Fonksiyonları</h3>
              <p className="mb-4 text-lg">
                Oruç, beyin-derived neurotrophic factor (BDNF) seviyesini artırarak 
                hafızayı güçlendirir ve depresyonu önler.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Spiritual Benefits */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-purple-500" />
            Manevi Faydaları
          </h2>
          
          <div className="space-y-8 text-amber-800">
            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">2.1. Sabrın Gelişimi</h3>
              <p className="mb-4 text-lg">
                Oruç, insanın acı ve açlığa karşı sabrını artırır. Bu sabır, 
                hayattaki diğer zorluklarla başa çıkmak için güçlü bir temel oluşturur.
              </p>
              <blockquote className="border-l-4 border-amber-500 pl-6 italic text-lg">
                "Oruç sabrın yarısıdır." - Hz. Muhammed (s.a.v.)
              </blockquote>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">2.2. Takva ve Allah Korkusu</h3>
              <p className="mb-4 text-lg">
                Oruç, insanın Allah'a yakınlaşmasını ve günahlardan kaçınmasını 
                sağlar. Gizli bir ibadet olduğu için samimiyeti ölçer.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">2.3. Empati ve Yardımseverlik</h3>
              <p className="mb-4 text-lg">
                Açlığı tatmak, fakirlerin durumunu anlamamızı ve onlara daha 
                duyarlı olmamızı sağlar. Bu durum, sosyal adaleti güçlendirir.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Scientific Research */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-teal-500" />
            Modern Bilimsel Araştırmalar
          </h2>
          
          <div className="space-y-6 text-amber-800">
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-teal-800 mb-4">Uzun Ömür ve Yaşlanma</h3>
              <p className="mb-4 text-lg">
                Harvard Tıp Fakültesi'nin 20 yıllık araştırması, düzenli arıklama 
                yapanın yaşlanma sürecini yavaşlattığını ve ömrü uzattığını desteklemiştir.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>%30 daha az kardiyovasküler hastalık</li>
                <li>%40 daha az kanser riski</li>
                <li>%25 daha uzun ömür beklentisi</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-amber-800 mb-4">Zihinsel Sağlık</h3>
              <p className="mb-4 text-lg">
                Stanford Üniversitesi'nin araştırması, orucun depresyon ve 
                anksiyete belirtilerini %50 azalttığını göstermiştir.
              </p>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">Bağışıklık Sistemi</h3>
              <p className="mb-4 text-lg">
                Oruç, bağışıklık sistemini yenileyerek hastalıklara karşı 
                direnci artırır ve iltihabı azaltır.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Ramadan Spirit */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <Sun className="w-8 h-8 mr-4 text-yellow-500" />
            Ramazan Ruhu
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-amber-800">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-orange-800 mb-3">Toplumsal Birliği</h3>
              <p className="text-orange-700">
                Ramazan ayı, aile ve toplum birliğini güçlendirir. İftar sofraları, 
                insanların bir araya gelmesini ve kaynaşmasını sağlar.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-purple-800 mb-3">Ruhani Yükseliş</h3>
              <p className="text-purple-700">
                Ramazan, Kur'ân-ı Kerim'in indiği kutsal aydır. Bu ayda 
                ruhani yükseliş ve Allah yakınlığı artar.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-emerald-800 mb-3">Dünya Tatili</h3>
              <p className="text-emerald-700">
                Oruç, dünyevi arzulardan uzaklaştırarak ahirete yönelimi 
                güçlendirir ve manevi huzuru artırır.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-800 mb-3">Kendini Kontrol</h3>
              <p className="text-blue-700">
                Oruç, insanın nefsine kontrol sağlamasını öğretir ve 
                irade gücünü geliştirir.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-amber-500 to-orange-600 p-12 rounded-2xl text-white shadow-2xl mb-10">
          <h2 className="text-3xl font-bold mb-6">Sonuç: Mükemmel Sistem</h2>
          <p className="mb-6 leading-relaxed text-xl">
            Oruç, Allah'ın insana vermiş olduğu hem bedensel hem de ruhsal sağlık 
            için mükemmel bir sistemdir. Modern bilim, 1400 yıl önce emredilen bu 
            ibadetin faydalarını günümüzde desteklemektedir.
          </p>
          <p className="mb-6 leading-relaxed text-xl">
            Düzenli oruç tutmak, insanın daha sağlıklı, daha mutlu ve daha 
            manevi bir hayat sürmesini sağlar. Bu, Allah'ın insana olan 
            merhametinin en güzel delillerindendir.
          </p>
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl">
            <p className="font-bold text-center text-2xl">
              "Oruç benim içindir, ben de mükâfatını vereceğim." - Allah (Hadis-i Kudsi)
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-amber-900 mb-8">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg">
              Oruç Öğren
            </Button>
            <Button variant="outline" size="lg" className="border-amber-300 text-amber-700 hover:bg-amber-50">
              Diğer Hakikatler
            </Button>
          </div>
        </section>
      </article>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white py-16 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg">&copy; 2024 İman Hakikatleri. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}
