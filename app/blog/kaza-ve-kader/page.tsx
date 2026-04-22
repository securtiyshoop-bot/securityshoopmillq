import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Scale, Heart } from "lucide-react"
import Link from "next/link"

export default function KazaVeKader() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-slate-800">İman Hakikatleri</h1>
            </Link>
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Geri Dön
            </Button>
          </div>
        </div>
      </nav>

      {/* Article Content */}
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 serif-font">
            Kaza ve Kader: İlahi Hikmetin Penceresinden
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            İnsan özgürlüğü ve ilahi takdir arasındaki mükemmel denge
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Scale className="w-6 h-6 mr-3 text-indigo-500" />
            Giriş: Hikmet ve Hürriyet
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Kaza ve kader, insanlığın en çok tartıştığı ve anlaşmakta zorlandığı 
            konuların başında gelir. Bazıları bunu insan özgürlüğünü yok eden bir 
            determinizm olarak görürken, bazıları da her şeyin Allah'ın takdirinde olduğunu 
            savunur.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Bediüzzaman Said Nursî, Risale-i Nur'da kaza ve kader konusunu hem akılcı 
            hem de ruhani bir perspektifle ele alır. Ona göre, kaza ve kader insan 
            özgürlüğünü kısıtlamayan, aksine ona anlam katan ilahi bir hikmet sistemidir.
          </p>
        </section>

        {/* Section 1: Definitions */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-blue-500" />
            Kaza ve Kaderin Tanımı
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.1. Kader Nedir?</h3>
              <p className="mb-3">
                Kader, Allah'ın ezeli ilminde her şeyi bilmesi ve onların 
                programlanmasıdır. Bu, bir mühendisin bir binayı projelendirmesi gibidir. 
                Mühendis binanın her detayını önceden tasarlar, ancak bu bina 
                inşa edildiğinde kendi kuralları çerçevesinde var olur.
              </p>
              <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="font-semibold mb-2">Örnek:</p>
                <p>
                  Bir tohumun kaderinde bir çiçek açmak vardır. Ancak tohumun 
                  toprağa düşmesi, su alması, güneş görmesi gibi şartlar yerine 
                  getirilmelidir. Kader, potansiyeli; çaba ise onu gerçeğe dönüştürür.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.2. Kaza Nedir?</h3>
              <p className="mb-3">
                Kaza, kaderin tecellisidir. Allah'ın önceden bildiği ve planladığı 
                olayların zaman içinde meydana gelmesidir. Kaza, kaderin zaman ve 
                mekan içindeki görünür hâlidir.
              </p>
              <blockquote className="border-l-4 border-purple-500 pl-4 italic">
                "Kaza, kaderin bir nevi habercisidir. O, ilahi takdirin perdesini 
                aralar." - Bediüzzaman Said Nursî
              </blockquote>
            </div>
          </div>
        </section>

        {/* Section 2: Human Freedom */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Heart className="w-6 h-6 mr-3 text-red-500" />
            İnsan Özgürlüğü ve Sorumluluğu
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.1. Seçim Özgürlüğü</h3>
              <p className="mb-3">
                İnsan, kaderi içinde seçim yapma özgürlüğüne sahiptir. Allah, 
                insanı hangi yolu seçeceğini önceden bilir, ancak insan kendi 
                iradesiyle bu seçimi yapar.
              </p>
              <div className="bg-emerald-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">Bilimsel Perspektif:</p>
                <p>
                  Modern nörobilim, insan beyninin bilinçli seçimler yapma 
                  kapasitesine sahip olduğunu göstermektedir. Özgür irade, 
                  beyin fonksiyonlarıyla uyumludur.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.2. Sorumluluk</h3>
              <p className="mb-3">
                Seçim özgürlüğü, beraberinde sorumluluğu da getirir. İnsan, 
                yaptıklarından sorumludur çünkü o, kendi seçimlerini yapmıştır. 
                Kader, bir bahane değil, bir imkândır.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.3. Çaba ve Tevekkül</h3>
              <p className="mb-3">
                İslam anlayışına göre, önce çaba göstermek, sonra sonucu 
                Allah'a bırakmak gerekir. Tevekkül, tembellik değil, çabayı 
                sonuna kadar yaptıktan sonra sonucu kabul etmektir.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Divine Wisdom */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Scale className="w-6 h-6 mr-3 text-purple-500" />
            İlahi Hikmetin Penceresinden
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.1. Güzel Olanı Seçmek</h3>
              <p className="mb-3">
                Allah, sonsuz merhamet ve hikmet sahibidir. O, kulları için en 
                hayırlısını diler. Bazen insanın istediği şey, onun için hayırlı 
                olmayabilir. Allah'ın takdiri, her zaman en güzeli içindir.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.2. Sabrın Ödülü</h3>
              <p className="mb-3">
                Kaderde olan zorluklar, bir imtihandır. Bu imtihanın sabırla 
                karşılanması, insana büyük ruhani kazançlar sağlar. Her zorluk, 
                bir büyüme fırsatıdır.
              </p>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">Psikolojik Gerçek:</p>
                <p>
                  Zorluklarla karşılaşan ve bunları aşan insanlar, daha dayanıklı 
                  ve olgun bireyler olurlar. Kaderdeki zorluklar, ruhani gelişimin 
                  bir aracıdır.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.3. Vakit ve Zaman</h3>
              <p className="mb-3">
                Kader, sadece olayları değil, zamanın da akışını kapsar. Her 
                şeyin bir vakti vardır. İnsanın çabası, bu zamanlama içinde 
                anlam bulur.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Practical Examples */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-green-500" />
            Hayattan Örnekler
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">4.1. Sağlık ve Hastalık</h3>
              <p className="mb-3">
                Bir insanın hasta olması kaderinde olabilir, ancak tedavi olmak 
                için çaba göstermesi onun seçimidir. Doktora gitmek, ilaç kullanmak, 
                dua etmek - bunların hepsi kaderi değiştiren çabalardır.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">4.2. Rızk ve Çalışma</h3>
              <p className="mb-3">
                Bir insanın rızkı kaderinde yazılıdır, ancak bu rızıa 
                kavuşmak için çalışması gerekir. Hiç çalışmayan birinin rızkı 
                gelmez. Çaba, kaderin bir gereğidir.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">4.3. İlişkiler ve Evlilik</h3>
              <p className="mb-3">
                İki insanın evlenmesi kaderinde olabilir, ancak bu evliliğin 
                mutlu olması onların çabalarına bağlıdır. Sevgi, saygı, 
                anlayış - bunlar evliliği kaderin güzelliğine dönüştürür.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Risale-i Nur Perspective */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-indigo-500" />
            Risale-i Nur'da Kaza ve Kader
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">5.1. Yirmi Altıncı Söz</h3>
              <p className="mb-3">
                Bediüzzaman, Yirmi Altıncı Söz'de kaza ve kaderi en güzel 
                metaforlarla açıklar:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Gemi Metaforu:</strong> Kader geminin rotası, çaba ise yelkenleri açmaktır</li>
                <li><strong>Tarla Metaforu:</strong> Kader toprağın potansiyeli, çaba ise ekmek ve sulamaktır</li>
                <li><strong>Kitap Metaforu:</strong> Kader yazılmış kitap, çaba ise sayfaları okumaktır</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">5.2. Teslimiyet ve Çaba Dengesi</h3>
              <p className="mb-3">
                Bediüzzaman'a göre, kaza ve kaderde teslimiyet, çabayı engellemez. 
                Tam tersine, Allah'ın yardımını beklemek, önce insanın elinden geleni 
                yapmasını gerektirir.
              </p>
              <blockquote className="border-l-4 border-indigo-500 pl-4 italic">
                "Kaderde olanı kabul etmek, çabayı terk etmek demek değil. 
                Çabayı sonuna kadar yaptıktan sonra sonucu Allah'a bırakmak demektir."
              </blockquote>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 rounded-xl text-white mb-8">
          <h2 className="text-2xl font-semibold mb-4">Sonuç: Hikmet ve Hürriyet Dengesi</h2>
          <p className="mb-4 leading-relaxed">
            Kaza ve kader, insan özgürlüğünü yok etmeyen, aksine ona anlam katan 
            ilahi bir sistemdir. İnsan, kaderi içinde seçim yapma özgürlüğüne sahiptir 
            ve bu seçimlerden sorumludur.
          </p>
          <p className="mb-4 leading-relaxed">
            Allah'ın takdiri, her zaman en güzeli ve en hayırlısı içindir. İnsanın 
            görevi, çaba göstermek ve sonucu ilahi hikmete teslim etmektir. Bu denge, 
            hayatın anlamını ve huzurunu artırır.
          </p>
          <div className="bg-white/20 p-4 rounded-lg">
            <p className="font-semibold text-center">
              "Her zorluğun arkasında bir kolaylık, her karanlığın arkasında bir ışık vardır."
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600">
              Risale-i Nur Oku
            </Button>
            <Button variant="outline" size="lg">
              Diğer Hakikatler
            </Button>
          </div>
        </section>
      </article>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 İman Hakikatleri. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  )
}
