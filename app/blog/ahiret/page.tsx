import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Infinity, Heart } from "lucide-react"
import Link from "next/link"

export default function Ahiret() {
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
            Ahiret: Ölümden Sonraki Hayat
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Mantık, bilim ve hikmet penceresinden ahiret gerçeği
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Infinity className="w-6 h-6 mr-3 text-purple-500" />
            Giriş: Sonsuzluğa Açılım
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Ahiret inancı, insanlığın en temel sorularına cevap arayan derin bir 
            felsefedir. Ölümden sonra hayatın devam ettiğine inanmak, bu dünyadaki 
            hayatın anlamını ve değerini kavramamızı sağlar.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Bediüzzaman Said Nursî, ahiret inancını sadece bir ümit olarak değil, aynı 
            zamanda mantıksal ve bilimsel delillerle delillerle desteklenen bir hakikat olarak sunar. 
            Bu makalede, ahiret gerçeğini destekleyen delilleri inceleyeceğiz.
          </p>
        </section>

        {/* Section 1: Logic */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-blue-500" />
            Mantıksal Deliller
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.1. Adalet Meselesi</h3>
              <p className="mb-3">
                Bu dünyada adalet her zaman yerini bulmaz. Masum insanlar acı çeker, 
                suçlular ise cezasız kalır. Eğer ölümden sonra bir hesap olmasaydı, 
                bu durum evrenin adalet sistemine aykırı olurdu.
              </p>
              <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="font-semibold mb-2">Mantıksal Soru:</p>
                <p>
                  Eğer bu dünya tek hayat alanımız olsaydı, Hitler gibi zalimler ile 
                  anneleri gibi fedakâr insanlar aynı kaderi paylaşırdı. Bu, adaletin 
                  tanımına aykırıdır.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.2. Maksat Gerçekliği</h3>
              <p className="mb-3">
                Hiçbir şey boşuna yaratılmamıştır. İnsanın sonsuz arzuları ve 
                yetenekleri, onun sonsuz bir hayat için yaratıldığını gösterir.
              </p>
              <blockquote className="border-l-4 border-purple-500 pl-4 italic">
                "İnsanın kalbindeki sonsuz arzular, onun sonsuz bir hayat için 
                yaratıldığının en büyük delilidir." - Bediüzzaman Said Nursî
              </blockquote>
            </div>
          </div>
        </section>

        {/* Section 2: Scientific Evidence */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Infinity className="w-6 h-6 mr-3 text-green-500" />
            Bilimsel Yaklaşım
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.1. Enerjinin Korunumu</h3>
              <p className="mb-3">
                Fiziğin temel yasalarından biri olan enerjinin korunumu prensibi, 
                enerjinin yok olamayacağını, sadece form değiştirebileceğini söyler. 
                Enerjinin korunumu ilkesi, maddî süreçlerin devamlılığını anlatır; ahiret inancı ise esas olarak vahiy, akıl yürütme ve metafizik değerlendirmeler çerçevesinde ele alınır.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.2. Kuantum Bilinç</h3>
              <p className="mb-3">
                Modern fizik, bilinçin madde ötesinde bir gerçeklik olduğunu 
                göstermektedir. Kuantum düzeyindeki gözlemci etkisi, bilinçli varlıkların 
                evreni nasıl etkilediğini desteklemektedir.
              </p>
              <div className="bg-emerald-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">Bilgi Notu:</p>
                <p>
                  Bilinç ve ölüm sonrası tecrübe konusunda farklı felsefî ve dinî yaklaşımlar bulunmaktadır; bu alan, bilimsel olarak kesinleşmiş bir sonuç ortaya koymuş değildir.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.3. Yakın Ölüm Deneyimleri</h3>
              <p className="mb-3">
                Yakın ölüm deneyimleri, insanların ölüm eşiğinde benzer bazı tecrübeler aktarabildiğini gösteren bir araştırma alanıdır; ancak bunlar tek başına ahireti bilimsel olarak ispatlayan veriler sayılmaz.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Wisdom */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Heart className="w-6 h-6 mr-3 text-red-500" />
            Hikmet Penceresinden Ahiret
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.1. Hayatın Anlamı</h3>
              <p className="mb-3">
                Ahiret inancı, bu dünyadaki hayatın anlamını ve hedefini belirler. 
                İnsanlar, sadece bu dünyadaki hazlar için değil, ahiretteki 
                mükâfatlar için de çalışırlar.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.2. Sabr ve Dayanıklılık</h3>
              <p className="mb-3">
                Ahiret inancı, insanlara zorluklara katlanma gücü verir. Geçici 
                acıları karşılık olarak sonsuz mutluluğun beklentisi, insanın 
                dayanıklılığını artırır.
              </p>
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">Psikolojik Gerçek:</p>
                <p>
                  Ahiret inancı olan insanlar, depresyon ve intihar oranları açısından 
                  daha dirençlidirler.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.3. Ahlaki Gelişim</h3>
              <p className="mb-3">
                Ahiret hesabının bilinci, insanın ahlaki gelişimini tetikler. 
                İnsanlar, yaptıklarının bir hesabı olacağını bildikleri için daha 
                sorumlu davranırlar.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Risale-i Nur Perspective */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-indigo-500" />
            Risale-i Nur'da Ahiret
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">4.1. Onuncu Söz</h3>
              <p className="mb-3">
                Bediüzzaman, Onuncu Söz'de ahiret inancını 10 temel delille ispatlar:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Adaletin gerekliliği</li>
                <li>Maksat gerçeği</li>
                <li>Bilginin değeri</li>
                <li>Sanatın kalıcılığı</li>
                <li>Sevginin sonsuzluğu</li>
                <li>Hafızanın anlamı</li>
                <li>Umutun gücü</li>
                <li>Vicdanın sesi</li>
                <li>Duanın karşılığı</li>
                <li>Vahyin garantisi</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">4.2. Mezar Sorusu</h3>
              <p className="mb-3">
                Bediüzzaman'ın mezar sorusu, ahiret inancının mantıksal temelini 
                gösterir: "Mezara giren bir ceset, oradan nasıl çıkacaktır? Cevap: 
                Allah'ın kudretiyle."
              </p>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 rounded-xl text-white mb-8">
          <h2 className="text-2xl font-semibold mb-4">Sonuç: Gerçek Hayat</h2>
          <p className="mb-4 leading-relaxed">
            Ahiret inancı, sadece bir ümit değil, mantıksal, bilimsel ve hikmeti 
            delillerle delillerle desteklenen bir hakikattir. Bu inanç, insanlığa hayatın anlamını 
            ve değerini kazandırır.
          </p>
          <p className="mb-4 leading-relaxed">
            Ölümden sonraki hayat, bu dünyadaki hayatın devamıdır. Aslı hayata 
            hazırlanmak için bu dünyadaki süreyi en iyi şekilde değerlendirmeliyiz.
          </p>
          <div className="bg-white/20 p-4 rounded-lg">
            <p className="font-semibold text-center">
              "Dünya hayatı, ancak bir oyun ve bir eğlencedir. Ahiret yurdu ise, 
              gerçekten hayat yurdudur. Keşke bilselerdi!" (Ankebût Sûresi, 64)
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600">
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
