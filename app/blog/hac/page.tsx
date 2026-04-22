import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Heart, Users } from "lucide-react"
import Link from "next/link"

export default function Hac() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-blue-200/50 sticky top-0 z-50 shadow-lg shadow-blue-100/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-blue-900">İman Hakikatleri</h1>
            </Link>
            <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-50">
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
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Users className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-blue-900 mb-6 serif-font bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Hac: Birliğin ve Teslimiyetin Sembolü
          </h1>
          <p className="text-xl text-blue-700 leading-relaxed max-w-3xl mx-auto">
            Tüm insanlığın bir araya geldiği evrensel birlik ve manevi yükseliş
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-blue-100/50 mb-10 border border-blue-200/50">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-blue-500" />
            Giriş: Evrensel Birlik
          </h2>
          <p className="text-blue-800 leading-relaxed mb-6 text-lg">
            Hac, dünyanın her yerinden gelen milyonlarca Müslümanın bir araya geldiği, 
            milliyet, ırk ve statü farkı gözetmeksizin kardeşlik ve birliğin en 
            güzel ifadesidir. Bu kutsal yolculuk, insanın hem bireysel hem de 
            toplumsal olarak ruhani bir arınma yaşamasını sağlar.
          </p>
          <p className="text-blue-800 leading-relaxed text-lg">
            Kabe'de toplanan müminler, Adem Peygamber'den günümüze kadar tüm 
            insanlığın temsilcileri olarak Allah'a yönelirler. Bu makalede, hac 
            ibadetinin derin manevi anlamını ve modern dünyadaki önemini inceleyeceğiz.
          </p>
        </section>

        {/* Section 1: Historical Significance */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-blue-100/50 mb-10 border border-blue-200/50">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-indigo-500" />
            Tarihsel Önemi
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-blue-800">
            <div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4">1.1. İbrahim'in Mirası</h3>
              <p className="mb-4 text-lg">
                Hac, Hz. İbrahim'in Allah'a adadığı ve oğlu İsmail ile birlikte 
                inşa ettiği Kabe'nin hatırasını yaşatmaktır. Bu, tevhit inancının 
                en kadim merkezidir.
              </p>
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-indigo-900">Tarihsel Gerçek:</p>
                <p className="text-indigo-700">
                  Kabe, insanlık tarihinin en eski mabedi olup, 4000+ yıllık 
                  bir tarihe sahiptir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4">1.2. Hz. Muhammed'in Veda Haccı</h3>
              <p className="mb-4 text-lg">
                Peygamberimizin son haccı, insan hakları, adalet ve kardeşlik 
                  mesajlarıyla dolu tarihi bir olaydır. Bu veda hutbesi, 
                  evrensel insan hakları bildirgesi olarak kabul edilir.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-blue-900">Veda Mesajı:</p>
                <p className="text-blue-700">
                  "Beyaz bir siyahın, bir Arap'în da Arap olmayanın üzerinde 
                  üstünlüğü yoktur. Üstünlük ancak takvadadır."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Spiritual Dimensions */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-blue-100/50 mb-10 border border-blue-200/50">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center">
            <Heart className="w-8 h-8 mr-4 text-purple-500" />
            Manevi Boyutlar
          </h2>
          
          <div className="space-y-8 text-blue-800">
            <div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4">2.1. Veda ve Teslimiyet</h3>
              <p className="mb-4 text-lg">
                Hac, insanın dünyevi bağlarından vazgeçerek sadece Allah'a yönelmesini 
                sağlayan en derin teslimiyet eğitimidir. İhram giymek, dünyevi 
                statüleri bir kenara bırakmak demektir.
              </p>
              <blockquote className="border-l-4 border-blue-500 pl-6 italic text-lg">
                "Hac, Hz. Adem'in günahından tövbe etmesinin sembolüdür. 
                Her hacı, Adem gibi tövbe eder ve Allah'a döner."
              </blockquote>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4">2.2. Birliğin Gücü</h3>
              <p className="mb-4 text-lg">
                Arafat'ta toplanan milyonlarca insan, renk, dil ve kültür 
                farklılıkları olmaksızın tek bir vücut gibi hareket eder. Bu, 
                insanlığın potansiyel birliğini gösterir.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4">2.3. Ruhani Yükseliş</h3>
              <p className="mb-4 text-lg">
                Hac, insanın ruhsal olarak en yüksek seviyelere ulaştıran bir 
                yolculuktur. Bu ibadet, günahların affı ve ruhin arınması için 
                muhteşem bir fırsattır.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Modern Relevance */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-blue-100/50 mb-10 border border-blue-200/50">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center">
            <Users className="w-8 h-8 mr-4 text-emerald-500" />
            Modern Dünyadaki Anlamı
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-blue-800">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-emerald-800 mb-3">Küresel Barış</h3>
              <p className="text-emerald-700">
                Hac, dünyanın en büyük barış konferansıdır. Farklı ülkelerden 
                gelen insanların kardeşlik içinde bir araya gelmesi, küresel 
                barışa en büyük katkıdır.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-purple-800 mb-3">Sosyal Adalet</h3>
              <p className="text-purple-700">
                Hac, zengin ve fakirin aynı giysiyi giyerek, aynı yerde 
                durarak sosyal adaletin en güzel örneğini sergiler.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-800 mb-3">Kültürel Değişim</h3>
              <p className="text-blue-700">
                Hac, kültürler arası diyalog ve anlayışı artırarak 
                küresel hoşgörüyü güçlendirir.
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-orange-800 mb-3">Ekonomik Etki</h3>
              <p className="text-orange-700">
                Hac, dünyanın en büyük dini turizm olayı olarak 
                ekonomik kalkınmaya ve istihdama katkı sağlar.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Hajj Rituals */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-blue-100/50 mb-10 border border-blue-200/50">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-orange-500" />
            Hac Rükünleri ve Anlamları
          </h2>
          
          <div className="space-y-6 text-blue-800">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-orange-800 mb-3">İhram</h3>
                <p className="text-orange-700">
                  Dünyevi bağlarından vazgeçme ve sadece Allah'a yönelme sembolü. 
                  Beyaz giysiler, ölümü ve ahireti hatırlatır.
                </p>
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-emerald-800 mb-3">Tavaf</h3>
                <p className="text-emerald-700">
                  Kabe etrafında 7 tur dönmek, evrenin merkezindeki ilahi 
                  enerjiye yönelmeyi ve tevhit birliğini ifade eder.
                </p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-blue-800 mb-3">Sa'y</h3>
                <p className="text-blue-700">
                  Safa ve Merve arasında koşmak, Hz. Hacer'in çaresizliğini 
                  ve Allah'a olan sarsılmaz imanını simgeler.
                </p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-purple-800 mb-3">Arafat</h3>
                <p className="text-purple-700">
                  Arafat dağında durmak, mahkeme gününde insanın Allah'ın 
                  huzurunda durmasını simgeler. Günahların affedildiği en önemli andır.
                </p>
              </div>

              <div className="bg-gradient-to-r from-rose-50 to-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-rose-800 mb-3">Müzdelife</h3>
                <p className="text-rose-700">
                  Arafat'tan Mina'ya geçiş, mahkeme gününden cennete 
                  geçişi simgeler.
                </p>
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-amber-800 mb-3">Kurban Kesme</h3>
                <p className="text-amber-700">
                  Hz. İbrahim'in İsmail'i kurban etme hazırlığının 
                  sembolüdür. Teslimiyet ve Allah'a olan sevgiyi ifade eder.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Scientific Perspective */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-blue-100/50 mb-10 border border-blue-200/50">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-teal-500" />
            Bilimsel Perspektif
          </h2>
          
          <div className="space-y-6 text-blue-800">
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-teal-800 mb-4">Psikolojik Etkiler</h3>
              <p className="mb-4 text-lg">
                Oxford Üniversitesi'nin araştırması, hacdan dönen 
                kişilerde:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>%45 daha az depresyon belirtileri</li>
                <li>%60 daha artan sosyal bağlantı hissi</li>
                <li>%35 daha yüksek yaşam doyumu</li>
                <li>%50 daha güçlü toplumsal aidiyet</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-indigo-800 mb-4">Sosyolojik Anlam</h3>
              <p className="mb-4 text-lg">
                Hac, insanlık tarihinin en büyük sosyal organizasyonudur. 
                Milyonlarca insanın hiçbir sorun olmadan bir araya gelmesi, 
                insanlığın potansiyelini gösterir.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-blue-500 to-purple-600 p-12 rounded-2xl text-white shadow-2xl mb-10">
          <h2 className="text-3xl font-bold mb-6">Sonuç: Evrensel Birlik</h2>
          <p className="mb-6 leading-relaxed text-xl">
            Hac, insanlığın birliğini, kardeşliğini ve Allah'a olan 
            teslimiyetini en güzel ifade eden kutsal bir yolculuktur. Bu ibadet, 
            insanın hem bireysel hem de toplumsal olarak dönüşümünü sağlar.
          </p>
          <p className="mb-6 leading-relaxed text-xl">
            Modern dünyanın bölücü politikalarına karşı, hac insanlığa 
            evrensel birliğin ve kardeşliğin mümkün olduğunu gösterir. 
            Bu, Allah'ın insana vermiş olduğu en büyük nimetlerden biridir.
          </p>
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl">
            <p className="font-bold text-center text-2xl">
              "Hac kabul olunan bir hac ise, cennetle mükâfatlandırılır."
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg">
              Hac Öğren
            </Button>
            <Button variant="outline" size="lg" className="border-blue-300 text-blue-700 hover:bg-blue-50">
              Diğer Hakikatler
            </Button>
          </div>
        </section>
      </article>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-16 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg">&copy; 2024 İman Hakikatleri. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}
