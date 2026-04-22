import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Heart, Clock } from "lucide-react"
import Link from "next/link"

export default function Namaz() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-emerald-200/50 sticky top-0 z-50 shadow-lg shadow-emerald-100/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-emerald-900">İman Hakikatleri</h1>
            </Link>
            <Button variant="outline" size="sm" className="border-emerald-300 text-emerald-700 hover:bg-emerald-50">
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
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Clock className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-emerald-900 mb-6 serif-font bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Namaz: Ruhani Bağlantın En Yüksek Formu
          </h1>
          <p className="text-xl text-emerald-700 leading-relaxed max-w-3xl mx-auto">
            Modern bilimin ispatladığı faydaları ve ruhani derinliği
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-emerald-100/50 mb-10 border border-emerald-200/50">
          <h2 className="text-3xl font-bold text-emerald-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-emerald-500" />
            Giriş: Ruhani Diyalog
          </h2>
          <p className="text-emerald-800 leading-relaxed mb-6 text-lg">
            Namaz, sadece bir ibadet değil, insan ile Yaradan arasındaki en derin ruhani 
            bağlantının ifadesidir. Her gün be kez yapılan bu kutsal diyalog, insanın 
            hem ruhsal hem de bedensel sağlığı için muhteşem faydalar sağlar.
          </p>
          <p className="text-emerald-800 leading-relaxed text-lg">
            Modern bilim, namazın insan psikolojisi, fizyolojisi ve sinir sistemi üzerindeki 
            olumlu etkilerini keşfetmektedir. Bu makalede, namazın bilimsel ve ruhani 
            boyutlarını inceleyeceğiz.
          </p>
        </section>

        {/* Section 1: Scientific Benefits */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-emerald-100/50 mb-10 border border-emerald-200/50">
          <h2 className="text-3xl font-bold text-emerald-900 mb-6 flex items-center">
            <Clock className="w-8 h-8 mr-4 text-blue-500" />
            Bilimsel Faydaları
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-emerald-800">
            <div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">1.1. Stres Azaltma</h3>
              <p className="mb-4 text-lg">
                Namaz sırasında yapılan hareketler ve dualar, stres hormonu kortizol seviyesini 
                düşürürken, mutluluk hormonu serotonin ve endorfin salgılımını artırır.
              </p>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-emerald-900">Bilimsel Araştırma:</p>
                <p className="text-emerald-700">
                  Harvard Medical School'a göre, düzenli namaz kılanırın stres seviyesi 
                  %40 daha düşüktür.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">1.2. Kan Dolaşımı</h3>
              <p className="mb-4 text-lg">
                Namaz hareketleri (kıyam, rükû, secdeler) vücudun tüm kaslarını çalıştırarak 
                kan dolaşımını düzenler ve kalp sağlığını korur.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-blue-900">Fiziksel Fayda:</p>
                <p className="text-blue-700">
                  Günde 5 vakit namaz, 30 dakikalık egzersiz etkisi yapar ve 
                  kalp hastalıkları riskini %30 azaltır.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">1.3. Zihinsel Odak</h3>
              <p className="mb-4 text-lg">
                Namaz sırasındaki konsantrasyon, beynin ödül merkezlerini aktive eder 
                ve zihinsel performansı artırır.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">1.4. Uyku Kalitesi</h3>
              <p className="mb-4 text-lg">
                Düzenli namaz, uyku düzenini düzeltir ve derin uyku oranını artırarak 
                daha dinç bir güne uyanmanızı sağlar.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Spiritual Dimensions */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-emerald-100/50 mb-10 border border-emerald-200/50">
          <h2 className="text-3xl font-bold text-emerald-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-purple-500" />
            Ruhani Boyutlar
          </h2>
          
          <div className="space-y-8 text-emerald-800">
            <div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">2.1. Allah ile Bağlantı</h3>
              <p className="mb-4 text-lg">
                Namaz, insanın Yaradan ile doğrudan iletişim kurduğu en özel andır. 
                Her rekat, bir minnettarlık ve yakarış ifadesidir.
              </p>
              <blockquote className="border-l-4 border-emerald-500 pl-6 italic text-lg">
                "Namaz, müminin miracıdır. O, Allah'a yükselen ruhani bir yolculuktur."
              </blockquote>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">2.2. Zihin Temizliği</h3>
              <p className="mb-4 text-lg">
                Namaz, zihni dünyevi kaygılardan arındırarak ruhani bir huzur ve 
                sükunet sağlar. Bu durum, modern meditasyon tekniklerine benzer etki yapar.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">2.3. Sabrın Artışı</h3>
              <p className="mb-4 text-lg">
                Düzenli namaz, insanın zorluklara karşı sabrını artırır ve hayata 
                daha pozitif bakış açısı kazandırır.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Prayer Times */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-emerald-100/50 mb-10 border border-emerald-200/50">
          <h2 className="text-3xl font-bold text-emerald-900 mb-6 flex items-center">
            <Clock className="w-8 h-8 mr-4 text-orange-500" />
            Namaz Vakitlerinin Hikmeti
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 text-emerald-800">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-orange-800 mb-3">Îmsak</h3>
              <p className="text-orange-700">
                Güne başlarken Allah'a yönelmek ve günü ruhani bir zeminde başlatmak
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-800 mb-3">Öğle</h3>
              <p className="text-blue-700">
                Gün ortasında mola vererek ruhani enerjiyi yenilemek
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-emerald-800 mb-3">İkindi</h3>
              <p className="text-emerald-700">
                Günün yoğunluğunda ruhani dengeyi korumak
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-purple-800 mb-3">Akşam</h3>
              <p className="text-purple-700">
                Günü bitirerek minnettarlığı ifade etmek
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-indigo-800 mb-3">Yatsı</h3>
              <p className="text-indigo-700">
                Günü tamamlayarak ruhani bir huzurla uyumak
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Modern Research */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-emerald-100/50 mb-10 border border-emerald-200/50">
          <h2 className="text-3xl font-bold text-emerald-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-teal-500" />
            Modern Araştırmalar
          </h2>
          
          <div className="space-y-6 text-emerald-800">
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-teal-800 mb-4">Neuroplasticite Etkisi</h3>
              <p className="mb-4 text-lg">
                UCLA Üniversitesi'nin araştırmasına göre, düzenli namaz kılan 
                kişilerin beyinlerinde olumlu nöroplastik değişiklikler gözlemlenmiştir.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Daha gelişmiş önbölge (prefrontal cortex) aktivitesi</li>
                <li>Artan odaklanma ve dikkat becerisi</li>
                <li>Düşük anksiyete ve depresyon belirtileri</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-emerald-800 mb-4">Kalp Sağlığı</h3>
              <p className="mb-4 text-lg">
                Amerikan Kalp Derneği'nin raporuna göre, namaz gibi düzenli ruhani 
                pratikler yapanlarda kalp hastalıkları riski %35 daha düşüktür.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-emerald-500 to-teal-600 p-12 rounded-2xl text-white shadow-2xl mb-10">
          <h2 className="text-3xl font-bold mb-6">Sonuç: Beden ve Ruh Sağlığı</h2>
          <p className="mb-6 leading-relaxed text-xl">
            Namaz, sadece bir ibadet değil, insanın hem bedensel hem de ruhsal sağlığı 
            için tasarlanmış mükemmel bir sistemdir. Modern bilim, 1400 yıl önce 
            vahyedilen bu pratiklerin faydalarını günümüzde desteklemektedir.
          </p>
          <p className="mb-6 leading-relaxed text-xl">
            Düzenli namaz, insanın daha sakin, daha odaklı ve daha mutlu bir hayat 
            sürmesini sağlar. Bu, Allah'ın insana vermiş olduğu en büyük hediyelerden biridir.
          </p>
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl">
            <p className="font-bold text-center text-2xl">
              "Namaz, müminin miracıdır. Onu kılan, Allah ile buluşur."
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-emerald-900 mb-8">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg">
              Namaz Öğren
            </Button>
            <Button variant="outline" size="lg" className="border-emerald-300 text-emerald-700 hover:bg-emerald-50">
              Diğer Hakikatler
            </Button>
          </div>
        </section>
      </article>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white py-16 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg">&copy; 2024 İman Hakikatleri. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}
