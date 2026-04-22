import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Star, Users } from "lucide-react"
import Link from "next/link"

export default function Peygamberlik() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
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
              <Star className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-amber-900 mb-6 serif-font bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Peygamberlik: Hz. Muhammed'in (s.a.v.) Mucizeleri
          </h1>
          <p className="text-xl text-amber-700 leading-relaxed max-w-3xl mx-auto">
            Tarihi deliller ve bilimsel işaret ederla peygamberlik gerçeği
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <Star className="w-8 h-8 mr-4 text-yellow-500" />
            Giriş: Peygamberin Rolü
          </h2>
          <p className="text-amber-800 leading-relaxed mb-6 text-lg">
            Peygamberler, Allah'ın insanlara gönderdiği elçilerdir. Onlar, insanlığı doğru yola 
            yönlendirmek, vahiy yoluyla ilahi mesajları iletmek ve hayatın anlamını göstermek 
            için görevlendirilmişlerdir.
          </p>
          <p className="text-amber-800 leading-relaxed text-lg">
            Hz. Muhammed (s.a.v.), son peygamber olarak tüm insanlığın rehberi olmuş ve 
            getirdiği Kur'ân ile evrensel bir mesaj sunmuştur. Onun peygamberliği, tarihsel, 
            bilimsel ve mantıksal delillerle aklî ve tarihî delillerle temellendirilebilir.
          </p>
        </section>

        {/* Section 1: Quran Miracle */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <BookOpen className="w-8 h-8 mr-4 text-emerald-500" />
            Kur'ân-ı Kerim'in Mucizesi
          </h2>
          
          <div className="space-y-8 text-amber-800">
            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">1.1. Dil Mucizesi</h3>
              <p className="mb-4 text-lg">
                Kur'ân, Arap edebiyatının zirvesi olarak kabul edilir. Okuma yazma bilmeyen 
                bir insanın, böyle bir eseri ortaya koyması, onun Allah'tan geldiğini gösteren 
                en büyük delillerdendir.
              </p>
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-xl border-l-4 border-amber-500">
                <p className="font-bold mb-3 text-amber-900">Bilgi Notu:</p>
                <p className="text-amber-800">
                  Kur'ân'ın dili, üslubu, meydan okuyuşu ve İslam düşüncesindeki merkezi yeri, Müslümanlar açısından onun ilahî kelâm oluşunun başlıca delilleri arasında görülür.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">1.2. Bilimsel Mucizeler</h3>
              <p className="mb-4 text-lg">
                Kur'ân'da insanı tefekküre sevk eden birçok ayet vardır. Aşağıdaki örnekler, genellikle bu bağlamda anılan ayet mealleridir:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl">
                  <p className="font-bold mb-2 text-emerald-800">Embriyo Gelişimi</p>
                  <p className="text-emerald-700">"Halbuki O, sizi türlü merhalelerden geçirerek yaratmıştır." (Nûh Sûresi, 14)</p>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                  <p className="font-bold mb-2 text-blue-800">Evrenin Genişlemesi</p>
                  <p className="text-blue-700">"Göğü kudretimizle biz kurduk ve şüphesiz onu genişleten de biziz." (Zâriyât Sûresi, 47)</p>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
                  <p className="font-bold mb-2 text-purple-800">Denizler Arası Sınır</p>
                  <p className="text-purple-700">"İki denizi salıverdi; birbirine kavuşuyorlar. Aralarında bir engel vardır; birbirine geçip karışmazlar." (Rahmân Sûresi, 19-20)</p>
                </div>
                <div className="bg-gradient-to-r from-rose-50 to-red-50 p-6 rounded-xl">
                  <p className="font-bold mb-2 text-rose-800">Parmak İzleri</p>
                  <p className="text-rose-700">"Evet, parmak uçlarını bile yeniden düzenlemeye gücümüz yeter." (Kıyâmet Sûresi, 4)</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Historical Evidence */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <Users className="w-8 h-8 mr-4 text-blue-500" />
            Tarihi Deliller
          </h2>
          
          <div className="space-y-8 text-amber-800">
            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">2.1. Hz. Muhammed'in (s.a.v.) Hayatı</h3>
              <p className="mb-4 text-lg">
                Peygamberimizin hayatı, siyer ve hadis kaynaklarında geniş biçimde aktarılmıştır. Bu rivayet birikimi, onun hayatının erken dönemden itibaren dikkatle korunmuş olduğunu gösterir.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                <p className="font-bold mb-3 text-blue-900">Tarihsel Gerçek:</p>
                <p className="text-blue-800">
                  Hz. Muhammed'in (s.a.v.) Peygamberimizin hayatı, siyer kaynakları ve hadis rivayetleri üzerinden ayrıntılı biçimde aktarılmıştır. Bu geniş rivayet mirası, onun hayatının erken dönemden itibaren dikkatle korunduğunu gösterir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-amber-800 mb-4">2.2. Ashabının Şehitlikleri</h3>
              <p className="mb-4 text-lg">
                Peygamberimizin yanından ayrılan sahabeler, onun peygamberliğini savunmak 
                için canlarını feda etmişlerdir. Yalan söyleyen birine bu kadar sadakat 
                gösterilmesi mümkün değildir.
              </p>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-l-4 border-purple-500">
                <p className="italic text-purple-800 text-lg">
                  "Az kalsın seni, sana vahyettiğimizden başkasını bize isnat edesin diye fitneye düşüreceklerdi..." (İsrâ Sûresi, 73-75)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Miracles */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <Star className="w-8 h-8 mr-4 text-purple-500" />
            Mucizeler
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 text-amber-800">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-amber-800 mb-4">Şakk-ı Sadr Rivayeti</h3>
              <p className="text-amber-700">
                Peygamberimizin göğsünün açılıp kalbinin temizlenmesi, ruhani bir 
                tecrübedir. Bu olay, onun Allah tarafından özel olarak seçildiğini gösterir.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-purple-800 mb-4">Mirac Mucizesi</h3>
              <p className="text-purple-700">
                Bir gecede Kabe'den Mescid-i Aksa'ya ve oradan göklere yükselmesi, 
                zaman ve mekan kavramlarını aşan olağanüstü bir olaydır.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-emerald-800 mb-4">Kur'ân-ı Kerim</h3>
              <p className="text-emerald-700">
                İslam inancına göre en büyük mucize Kur'ân'dır; onun benzerinin getirilememesi, vahyin ayırt edici yönlerinden biri kabul edilir.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Character */}
        <section className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-xl shadow-amber-100/50 mb-10 border border-amber-200/50">
          <h2 className="text-3xl font-bold text-amber-900 mb-6 flex items-center">
            <Star className="w-8 h-8 mr-4 text-red-500" />
            Ahlakî Mükemmellik
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 text-amber-800">
            <div className="bg-gradient-to-br from-rose-50 to-red-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-rose-800 mb-4">Affedicilik</h3>
              <p className="text-rose-700">
                Mekke'nin fethinde, kendisine zulmeden tüm insanları affetmesi, onun 
                peygamberliğinin en büyük delillerindendir.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-emerald-800 mb-4">Adalet</h3>
              <p className="text-emerald-700">
                Hem Müslüman hem gayrimüslimlere eşit davranması, onun adalet anlayışının 
                ne kadar yüce olduğunu gösterir.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-blue-800 mb-4">Tevazu</h3>
              <p className="text-blue-700">
                Dünyanın en güçlü lideri olmasına rağmen, en tevazuulu insan olarak 
                yaşaması, onun peygamberliğinin bir göstergelerinden biridir.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-amber-500 to-orange-600 p-12 rounded-2xl text-white shadow-2xl mb-10">
          <h2 className="text-3xl font-bold mb-6">Sonuç: Tarihsel Gerçek</h2>
          <p className="mb-6 leading-relaxed text-xl">
            Hz. Muhammed'in (s.a.v.) peygamberliği, Kur'ân mucizesi, tarihsel deliller, 
            ahlakî mükemmellik ve bilimsel işaret ederla kanıtlanmış tarihsel bir gerçektir.
          </p>
          <p className="mb-6 leading-relaxed text-xl">
            Onun getirdiği mesaj, tüm insanlığın selameti içindir. Peygamberliğini 
            kabul etmek, aklı ve kalbi birleştirmek demektir.
          </p>
          <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl">
            <p className="font-bold text-center text-2xl">
              "Andolsun ki sen, yüce ahlak üzeresin." (Kalem Sûresi, 4)
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-amber-900 mb-8">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg">
              Hz. Muhammed'in Hayatı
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
