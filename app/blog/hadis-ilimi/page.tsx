import { Button } from "../../../components/ui/button"
import { ArrowLeft, BookOpen, Users, Heart } from "lucide-react"
import Link from "next/link"

export default function HadisIlmi() {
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
            Hadis Îlimi: Peygamberimizin Sözleri Modern Dünyada
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Hz. Muhammed'in (s.a.v.) sözlerinin bilimsel ve mantıksal değeri
          </p>
        </header>

        {/* Introduction */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Heart className="w-6 h-6 mr-3 text-red-500" />
            Giriş: Zamansız Bilgelik
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Hadisler, Hz. Muhammed'in (s.a.v.) hayatı boyunca söylediği sözler, 
            yaptıkları ve onayladıği davranışlardır. Bu sözler, sadece 1400 yıl önce 
            yaşayan bir toplum için değil, tüm zamanların insanlığı için evrensel 
            değerler taşır.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Modern bilim, psikoloji ve sosyoloji, Peygamberimizin sözlerindeki 
            derin hikmeti ve bilimsel gerçeği günümüzde de doğrulamaktadır. 
            Bu makalede, hadislerin modern dünyadaki değerini ve geçerliliğini 
            bilimsel delillerle inceleyeceğiz.
          </p>
        </section>

        {/* Section 1: Hadis Science */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-blue-500" />
            Hadis Îliminin Metodolojisi
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.1. En Sağlam Bilgi Aktarım Sistemi</h3>
              <p className="mb-3">
                Hadis ilmi, insanlık tarihinin en gelişmiş bilgi aktarım sistemidir. 
                Her hadis, söylendiği andan bugüne kadar zincirleme bir ispat 
                sistemiyle (isnad) korunmuştur.
              </p>
              <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="font-semibold mb-2">Bilimsel Karşılaştırma:</p>
                <p>
                  Modern tarihbilim, bir olayın doğru kabul edilmesi için 2-3 
                  tanık yeterli görürken, hadis iliminde bazı rivayetler 
                  50+ tanık tarafından aktarılmıştır.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.2. Hadis Kritikleri</h3>
              <p className="mb-3">
                Hadis alimleri, rivayetleri en ince ayrıntısına kadar incelemişler:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Ravi Kritiği:</strong> Hadisi aktaran kişinin güvenilirliği</li>
                <li><strong>Metin Kritiği:</strong> Hadis içeriğinin mantıklı tutarlılığı</li>
                <li><strong>Zincir Kontrolü:</strong> Bilginin aktarım zincirinin sürekliliği</li>
                <li><strong>Çelişki Kontrolü:</strong> Diğer güvenilir kaynaklarla uyumu</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1.3. Sahih Hadis Standartları</h3>
              <p className="mb-3">
                Bir hadisin "sahih" (sağlam) sayılması için 5 temel şart gerekir:
              </p>
              <div className="bg-emerald-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">Sahih Hadis Kriterleri:</p>
                <ol className="list-decimal pl-6 space-y-1">
                  <li>Zincir kesintisiz olmalı</li>
                  <li>Raviler dürüst ve güvenilir olmalı</li>
                  <li>Raviler hafıza yeteneğine sahip olmalı</li>
                  <li>Metin mantıksal çelişki içermemeli</li>
                  <li>Başka sağlam rivayetlerle çelişmemeli</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Scientific Miracles */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Users className="w-6 h-6 mr-3 text-green-500" />
            Hadislerdeki Bilimsel Mucizeler
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.1. Tıp ve Sağlık</h3>
              <p className="mb-3">
                Peygamberimiz, 1400 yıl önce modern tıbbın keşfettiği gerçekleri 
                ifade etmiştir:
              </p>
              <div className="space-y-3">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="font-semibold mb-2">"Hastalıkların tedavisi üç şeydir: bal, sıcak su ve kelle."</p>
                  <p><strong>Modern Bilim:</strong> Bal'ın antibakteriyel özellikli olduğu, sıcak suyun kan dolaşımını 
                  artırdığı ve kelle (hacamat)'ın detoksifikasyona yardımcı olduğu günümüzde ele alınmıştır.</p>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="font-semibold mb-2">"İçinizdeki hastalıkları açık konuşmayın."</p>
                  <p><strong>Modern Psikoloji:</strong> Psikoterapi ve danışmanlık, duyguların ifade edilmesinin 
                  zihinsel sağlık için ne kadar önemli olduğunu göstermektedir.</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.2. Hijyen ve Temizlik</h3>
              <p className="mb-3">
                Peygamberimiz, mikrop keşfedilmeden yüzyıllar önce hijyenin önemini vurgulamıştır:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>El Yıkama:</strong> "Yemekten önce ve sonra elinizi yıkayın" - Modern tıp</li>
                <li><strong>Ağız Temizliği:</strong> "Misvak kullanın" - Diş sağlığı</li>
                <li><strong>Hastalık Karantinası:</strong> "Hastalıklı yerden kaçının" - Epidemiyoloji</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.3. Çevre Bilimi</h3>
              <p className="mb-3">
                Peygamberimizin çevre koruma ile ilgili sözleri, modern ekoloji 
                prensipleriyle örtüşür:
              </p>
              <blockquote className="border-l-4 border-purple-500 pl-4 italic">
                "Bir adam bir ağaç diktiğinde, o ağacın meyvesinden kuşlar ve insanlar 
                faydalansın, bu o adam için sadaka olarak devam eder."
              </blockquote>
            </div>
          </div>
        </section>

        {/* Section 3: Psychological Wisdom */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Heart className="w-6 h-6 mr-3 text-purple-500" />
            Psikolojik Bilgelik
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.1. Stres Yönetimi</h3>
              <p className="mb-3">
                Peygamberimizin stresle başa çıkma yöntemleri, modern psikoloji 
                teknikleriyle birebir örtüşür:
              </p>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">"Dua edin, çünkü dua kalbi rahatlatır."</p>
                <p><strong>Modern Psikoloji:</strong> Meditasyon ve mindfulness teknikleri, 
                zihinsel sükuneti ve stres yönetimini sağlar.</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.2. Sosyal Psikoloji</h3>
              <p className="mb-3">
                Peygamberimizin insan ilişkileri hakkındaki sözleri, modern sosyal 
                psikolojinin temel prensiplerini yansıtır:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Empati:</strong> "Kardeşinin yerinde olmayan kimsenin imanı tam değildir"</li>
                <li><strong>Pozitif Psikoloji:</strong> "Mümin, mümine aynadır, birbiriyle güler"</li>
                <li><strong>Liderlik:</strong> "Liderinizin hizmetkârı olun"</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3.3. Motivasyon ve Hedefler</h3>
              <p className="mb-3">
                Peygamberimizin motivasyon artırıcı sözleri, modern koçluk 
                tekniklerinin temelini oluşturur:
              </p>
              <blockquote className="border-l-4 border-indigo-500 pl-4 italic">
                "İşinizde en mükemmeli yapmaya çalışın. Allah, sizden ancak 
                yeteneğiniz olanı ister."
              </blockquote>
            </div>
          </div>
        </section>

        {/* Section 4: Modern Relevance */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-emerald-500" />
            Hadislerin Modern Dünyadaki Geçerliliği
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">4.1. Aile İlişkileri</h3>
              <p className="mb-3">
                Modern aile danışmanlığının temel prensipleri, Peygamberimizin 
                aile hakkındaki sözlerinde bulunur:
              </p>
              <div className="bg-emerald-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">"En iyiiniz, ailesine en iyi davrananızıdır."</p>
                <p><strong>Modern Araştırma:</strong> Sağlıklı aile ilişkileri, bireyin 
                zihinsel ve duygusal sağlığının temelidir.</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">4.2. İş Ahlakı</h3>
              <p className="mb-3">
                Peygamberimizin iş ahlakı ile ilgili sözleri, modern iş dünyasının 
                etik standartlarını belirler:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Dürüstlük:</strong> "Dürüst tüccar, peygamberlerle beraberdir"</li>
                <li><strong>Kalite:</strong> "İşinizi en iyi yapın"</li>
                <li><strong>Sorumluluk:</strong> "Heriniz çoban, sorumludur"</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">4.3. Teknoloji ve Bilgi</h3>
              <p className="mb-3">
                Peygamberimizin bilgi ve teknoloji hakkındaki sözleri, dijital 
                çağın ihtiyaçlarına cevap verir:
              </p>
              <blockquote className="border-l-4 border-blue-500 pl-4 italic">
                "İlmi Çin'de bile olsa gidip alın." - Bu hadis, küresel 
                bilgi erişiminin ve öğrenme motivasyonunun önemini vurgular.
              </blockquote>
            </div>
          </div>
        </section>

        {/* Section 5: Practical Application */}
        <section className="bg-white p-8 rounded-xl shadow-sm mb-8">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4 flex items-center">
            <Users className="w-6 h-6 mr-3 text-red-500" />
            Günlük Yaşamda Hadis Uygulamaları
          </h2>
          
          <div className="space-y-6 text-slate-600">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">5.1. Sabah Rutini</h3>
              <p className="mb-3">
                Peygamberimizin sabah alışkanlıkları, modern wellness uygulamalarıyla 
                uyumludur:
              </p>
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="font-semibold mb-2">Güne Başlarken:</p>
                <ol className="list-decimal pl-6 space-y-1">
                  <li>Erken kalkmak (biyolojik saat uyumu)</li>
                  <li>Hijyen (mikrop koruması)</li>
                  <li>Dua (meditasyon/zihinsel hazırlık)</li>
                  <li>Kahvaltı (metabolizma başlangıçı)</li>
                </ol>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">5.2. İlişkilerde Hadis Prensipleri</h3>
              <p className="mb-3">
                Peygamberimizin insan ilişkileri kuralları, modern iletişim 
                tekniklerinin temelini oluşturur:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Aktif Dinleme:</strong> "Konuşan bitirinceye kadar sus"</li>
                <li><strong>Pozitif İfade:</strong> "Güzel söz, sadakadır"</li>
                <li><strong>Çözüm Odaklılık:</strong> "Problem yaratan, çözüm üretsin"</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">5.3. Zaman Yönetimi</h3>
              <p className="mb-3">
                Peygamberimizin zaman kullanımı, modern verimlilik tekniklerini 
                andırır:
              </p>
              <blockquote className="border-l-4 border-green-500 pl-4 italic">
                "Sağlıklı iki nimet var ki, insanlar çoğu zaman onlara değer vermez: 
                Boş zaman ve sağlık."
              </blockquote>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-emerald-600 to-blue-600 p-8 rounded-xl text-white mb-8">
          <h2 className="text-2xl font-semibold mb-4">Sonuç: Zamansız Rehber</h2>
          <p className="mb-4 leading-relaxed">
            Hadisler, sadece tarihi belgeler değil, günümüz insanlığı için de 
            geçerli olan pratik rehberlerdir. Modern bilim, psikoloji ve sosyoloji, 
            Peygamberimizin sözlerindeki derin hikmeti ve bilimsel gerçeği 
            doğrulamaktadır.
          </p>
          <p className="mb-4 leading-relaxed">
            Hadis iliminin getirdiği metodolojik sağlamlık, bu sözlerin 
            Peygamberimize ait olduğunun en güçlü göstergelerinden biridir. Bu sözleri 
            anlamak ve hayata geçirmek, modern insan için hem ruhani hem de 
            pratik bir zenginliktir.
          </p>
          <div className="bg-white/20 p-4 rounded-lg">
            <p className="font-semibold text-center">
              "Kim bana bir hadis öğretirse, sanki bana hediye vermiş gibi olur."
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">Daha Fazlasını Keşfedin</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-blue-600">
              Hadis Kütüphanesi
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
