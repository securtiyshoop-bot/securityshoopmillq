import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Microscope, Heart } from "lucide-react"
import Link from "next/link"

export default function AllahinVarligi() {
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
            Allah'ın Varlığı: Evrenin Delilleri
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Modern bilimin ışığı altında, evrenin her köşesinde Allah'ın varlığını işaret eden deliller
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Heart className="w-6 h-6 mr-3 text-red-500" />
            Giriş: Kalbin ve Aklın Birliği
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Allah'ın varlığı, sadece bir inanç meselesi değil, aynı zamanda akıl ve mantık ışığı altında 
            kanıtlanabilen bir gerçektir. Bediüzzaman Said Nursî, Risale-i Nur'da modern bilimin 
            keşiflerini kullanarak Allah'ın varlığını herkesin anlayabileceği bir dille açıklar.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Bu makalede, evrenin düzeninden canlıların kompleksliğine, atomdan galaksilere kadar her 
            ölçekte Allah'ın varlığını ispatlayan bilimsel ve mantıksal delilleri inceleyeceğiz.
          </p>
        </section>

        {/* Section 1: The Universe */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Microscope className="w-6 h-6 mr-3 text-blue-500" />
            Evrenin Mükemmel Düzeni
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.1. Kainatın Hassas Dengesi</h3>
              <p className="mb-3">
                Evren, milyonlarca parametrenin inanılmaz bir hassasiyetle ayarlandığı bir sistemdir. 
                Bu parametrelerden herhangi birinin en ufak bir değişikliği, hayatın var olmasını 
                imkânsız kılacaktır.
              </p>
              <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="font-semibold mb-2">Örnek: Güneş'in Mesafesi</p>
                <p>
                  Güneş, Dünya'dan tam olarak 149.6 milyon km uzaklıktadır. Bu mesafe 1% daha az veya 
                  fazla olsaydı, Dünya ya buzularda donacak ya da yanarak kül olacaktı. Bu hassas ayar, 
                  tesadüfün ötesinde bir hikmet ve irade gösterir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.2. Galaksilerin Harikulade Düzeni</h3>
              <p className="mb-3">
                Samanyolu gibi milyarlarca yıldızı barındıran galaksiler, kara deliklerin ve 
                kızıl ölü yıldızıların ortasında mükemmel bir denge içinde var olurlar. Bu devasa 
                yapıların çökmeden var olabilmesi, onları yöneten sonsuz bir gücün varlığını işaret eder.
              </p>
              <blockquote className="border-l-4 border-purple-500 pl-4 italic">
                "Evrenin her zerresinde, onu yaratan Allah'ın sanatı ve kudreti okunur." - Bediüzzaman Said Nursî
              </blockquote>
            </div>
          </div>
        </section>

        {/* Section 2: Life */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Heart className="w-6 h-6 mr-3 text-green-500" />
            Hayatın Mucizesi: Canlılık
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.1. DNA'nın Mükemmel Kodu</h3>
              <p className="mb-3">
                DNA, tek bir hücrede 3 milyar harflik bir bilgi depolar. Bu bilgi, 1000 adet 
                ansiklopediye denktir. Bu kompleks yapı, birçok insan için yaratılış üzerine tefekkürü derinleştiren güçlü bir örnektir.
              </p>
              <div className="bg-emerald-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">Bilgi Notu:</p>
                <p>
                  DNA'nın yüksek bilgi içeriği ve düzeni, canlılığın ne kadar dikkat çekici bir yapıya sahip olduğunu gösterir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.2. Beynin Mükemmelliği</h3>
              <p className="mb-3">
                İnsan beyni, 86 milyar nöron ve 100 trilyon sinaps bağlantısı ile dünyadaki 
                son derece karmaşık bir yapıya sahiptir. Beynin bu düzeni, tefekkür açısından dikkat çekici bir örnek olarak görülebilir.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Physics */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Microscope className="w-6 h-6 mr-3 text-indigo-500" />
            Fiziğin Temel Yasaları
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.1. Termodinamik Yasaları</h3>
              <p className="mb-3">
                Fizikte gözlenen düzen ve yasalar, evrendeki işleyişin anlaşılabilir olduğunu gösterir. Bu yasaların 
                var olması bile, onları koyan bir Yasayı Koyucu'nun varlığını gerektirir.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.2. Kuantum Mekaniği</h3>
              <p className="mb-3">
                Atomik düzeydeki belirsizlik ve olasılıklar, madde ötesinde bir gerçekliğin 
                tam olarak nasıl yorumlanacağı farklı fizik ve felsefe yaklaşımlarında tartışılmaktadır. Bu alan, metafizik sonuçlar çıkarmaya doğrudan mecbur kılmaz.
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 rounded-xl text-white mb-8">
          <h2 className="text-2xl font-semibold mb-4">Sonuç: Her Zerre Bir Delil</h2>
          <p className="mb-4 leading-relaxed">
            Allah'ın varlığı, sadece inançla değil, aynı zamanda akıl, bilim ve mantık ile 
            aklî ve tarihî delillerle temellendirilebilir. Evrenin her zerresi, onu yaratan Sonsuz Kudret'in varlığını 
            haykırır.
          </p>
          <p className="mb-4 leading-relaxed">
            Bediüzzaman Said Nursî'nin yaklaşımında kâinat, Allah'ın isim ve sıfatlarına işaret eden büyük bir tefekkür kitabı olarak okunur.
          </p>
          <div className="bg-white/20 p-4 rounded-lg">
            <p className="font-semibold text-center">
              "Allah yoktu diyen bir kimse, var olan her şeyi yoktan var eder demektir."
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
