import { Button } from "@/components/ui/button"
import { BookOpen, Heart, Lightbulb, Users, Star, Scale, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import IslamiAiChat from "@/components/islami-ai-chat"

export default function Home() {
  return (
    <div className="min-h-screen luxury-hero">
      {/* Luxury Navigation */}
      <nav className="luxury-nav sticky top-0 z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 luxury-gradient rounded-xl flex items-center justify-center luxury-glow">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-luxury-gradient heading-luxury">İman Hakikatleri</h1>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#hakikatler" className="text-amber-800 hover:text-amber-600 transition-colors font-medium">Hakikatler</a>
              <a href="#eserler" className="text-amber-800 hover:text-amber-600 transition-colors font-medium">Eserler</a>
              <a href="#islami-ai" className="text-amber-800 hover:text-amber-600 transition-colors font-medium">Yapay Zekâ</a>
              <a href="#hakkimizda" className="text-amber-800 hover:text-amber-600 transition-colors font-medium">Hakkımızda</a>
              <a href="#islami-ai">
                <Button className="luxury-button">
                  Yapay Zekâya Sor
                <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Ultra Luxury Hero Section */}
      <section className="relative overflow-hidden py-32 md:py-48">
        <div className="absolute inset-0 luxury-pattern"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="mb-8">
              <div className="w-32 h-32 luxury-gradient rounded-full flex items-center justify-center mx-auto mb-8 luxury-float luxury-glow">
                <Star className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-luxury-gradient mb-8 heading-luxury luxury-shine">
              İman Hakikatlerini Keşfedin
            </h1>
            <p className="text-xl md:text-2xl text-amber-800 mb-12 leading-relaxed max-w-4xl mx-auto">
              Bediüzzaman Said Nursî'nin Risale-i Nur eserleri içinde derinlenen iman hakikatleri,
              modern bilimin ışığı altında ruhani bir yolculuğa çıkın.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/blog/allahin-varligi">
                <Button size="lg" className="luxury-button text-lg px-8 py-4">
                  Başla
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="#hakikatler">
                <Button variant="outline" size="lg" className="border-amber-400 text-amber-800 hover:bg-amber-50 text-lg px-8 py-4">
                  Daha Fazla
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Features Section */}
      <section className="py-24 bg-white/50 backdrop-blur-lg">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-luxury-gradient mb-6 heading-luxury">
              Neler Sunuyoruz
            </h2>
            <p className="text-xl text-amber-800 max-w-3xl mx-auto">
              Risale-i Nur'un derin bilgisini modern bir yaklaşımla sunuyoruz
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-16 h-16 amber-gradient rounded-xl flex items-center justify-center mx-auto mb-6 luxury-glow">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Risale-i Nur Eserleri</h3>
              <p className="text-amber-700 text-lg leading-relaxed">
                Kur'an'ın hakikatlerini modern akla hitap eden dille açıklayan eserler
              </p>
            </div>
            
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-16 h-16 luxury-gradient rounded-xl flex items-center justify-center mx-auto mb-6 luxury-glow">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Bilimsel Yaklaşım</h3>
              <p className="text-amber-700 text-lg leading-relaxed">
                Modern bilim ve teknoloji içinde iman hakikatlerini yeniden keşfetmek
              </p>
            </div>
            
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-16 h-16 luxury-gradient rounded-xl flex items-center justify-center mx-auto mb-6 luxury-glow">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Topluluk</h3>
              <p className="text-amber-700 text-lg leading-relaxed">
                Aynı yolda yürüyen kardeşlerle bilgi ve tecrübeleri paylaşmak
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ultra Luxury Content Preview Section */}
      <section id="hakikatler" className="py-24 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-luxury-gradient mb-6 heading-luxury">
              Hakikatler
            </h2>
            <p className="text-xl text-amber-800 max-w-3xl mx-auto">
              Risale-i Nur'un ışığında keşfedilen temel iman hakikatleri
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-12 h-12 amber-gradient rounded-lg flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Allah'ın Varlığı</h3>
              <p className="text-amber-700 mb-6 text-lg">
                Evrenin dengesi, canlıların kompleksliği ve bilimsel delillerle Allah'ın varlığının ispatı
              </p>
              <Link href="/blog/allahin-varligi">
                <Button className="luxury-button w-full">
                  Daha Fazla Oku
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-12 h-12 luxury-gradient rounded-lg flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Peygamberlik</h3>
              <p className="text-amber-700 mb-6 text-lg">
                Hz. Muhammed'in (s.a.v.) peygamberliğinin mucizeleri ve tarihi delilleri
              </p>
              <Link href="/blog/peygamberlik">
                <Button className="luxury-button w-full">
                  Daha Fazla Oku
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-12 h-12 amber-gradient rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Ahiret</h3>
              <p className="text-amber-700 mb-6 text-lg">
                Ölümün arkasındaki hayatın mantığı ve ahiret inancının insana kattığı değer
              </p>
              <Link href="/blog/ahiret">
                <Button className="luxury-button w-full">
                  Daha Fazla Oku
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-12 h-12 amber-gradient rounded-lg flex items-center justify-center mb-4">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Kaza ve Kader</h3>
              <p className="text-amber-700 mb-6 text-lg">
                İlahi hikmet penceresinden kaza ve kader anlayışı ile insanın özgürlüğü
              </p>
              <Link href="/blog/kaza-ve-kader">
                <Button className="luxury-button w-full">
                  Daha Fazla Oku
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-12 h-12 amber-gradient rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Hadis Îlimi</h3>
              <p className="text-amber-700 mb-6 text-lg">
                Peygamberimizin sözlerinin bilimsel ve mantıksal değeri
              </p>
              <Link href="/blog/hadis-ilimi">
                <Button className="luxury-button w-full">
                  Daha Fazla Oku
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="luxury-card luxury-card-hover p-8 rounded-2xl">
              <div className="w-12 h-12 amber-gradient rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Namaz</h3>
              <p className="text-amber-700 mb-6 text-lg">
                Ruhani bağlantın en yüksek formu ve modern bilimin ispatladığı faydaları
              </p>
              <Link href="/blog/namaz">
                <Button className="luxury-button w-full">
                  Daha Fazla Oku
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <IslamiAiChat />

      {/* Additional Truths Section */}
      <section className="py-24 bg-white/50 backdrop-blur-lg">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-luxury-gradient mb-6 heading-luxury">
              Diğer Hakikatler
            </h2>
            <p className="text-xl text-amber-800 max-w-3xl mx-auto">
              İmanın tüm boyutlarını keşfedin
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="luxury-card luxury-card-hover p-6 rounded-xl">
              <h3 className="text-xl font-bold text-amber-900 mb-3">Oruç</h3>
              <p className="text-amber-700 mb-4">Sağlık ve ruhani arınmanın birliği</p>
              <Link href="/blog/oruc">
                <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 w-full">
                  Oku
                </Button>
              </Link>
            </div>
            
            <div className="luxury-card luxury-card-hover p-6 rounded-xl">
              <h3 className="text-xl font-bold text-amber-900 mb-3">Hac</h3>
              <p className="text-amber-700 mb-4">Birliğin ve teslimiyetin sembolü</p>
              <Link href="/blog/hac">
                <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 w-full">
                  Oku
                </Button>
              </Link>
            </div>
            
            <div className="luxury-card luxury-card-hover p-6 rounded-xl">
              <h3 className="text-xl font-bold text-amber-900 mb-3">Zekat</h3>
              <p className="text-amber-700 mb-4">Sosyal adalet ve ekonomik denge</p>
              <Link href="/blog/zekat">
                <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 w-full">
                  Oku
                </Button>
              </Link>
            </div>
            
            <div className="luxury-card luxury-card-hover p-6 rounded-xl">
              <h3 className="text-xl font-bold text-amber-900 mb-3">Tesettür</h3>
              <p className="text-amber-700 mb-4">Saygının ve iffetin ifadesi</p>
              <Link href="/blog/tesettur">
                <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 w-full">
                  Oku
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ultra Luxury Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 luxury-gradient rounded-xl flex items-center justify-center">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold">İman Hakikatleri</h3>
              </div>
              <p className="text-amber-100 text-lg leading-relaxed">
                Risale-i Nur eserleri içinde iman hakikatlerini modern bir yaklaşımla sunan ultra lüks platform
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Linkler</h4>
              <ul className="space-y-3 text-amber-100">
                <li><Link href="/blog/allahin-varligi" className="hover:text-white transition-colors">Allah'ın Varlığı</Link></li>
                <li><Link href="/blog/peygamberlik" className="hover:text-white transition-colors">Peygamberlik</Link></li>
                <li><Link href="/blog/ahiret" className="hover:text-white transition-colors">Ahiret</Link></li>
                <li><Link href="/blog/kaza-ve-kader" className="hover:text-white transition-colors">Kaza ve Kader</Link></li>
                <li><Link href="/blog/hadis-ilimi" className="hover:text-white transition-colors">Hadis Îlimi</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Hakikatler</h4>
              <ul className="space-y-3 text-amber-100">
                <li><Link href="/blog/namaz" className="hover:text-white transition-colors">Namaz</Link></li>
                <li><Link href="/blog/oruc" className="hover:text-white transition-colors">Oruç</Link></li>
                <li><Link href="/blog/hac" className="hover:text-white transition-colors">Hac</Link></li>
                <li><Link href="/blog/zekat" className="hover:text-white transition-colors">Zekat</Link></li>
                <li><Link href="/blog/tesettur" className="hover:text-white transition-colors">Tesettür</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">İletişim</h4>
              <ul className="space-y-3 text-amber-100">
                <li><a href="#" className="hover:text-white transition-colors">Hakkımızda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">İletişim</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Yardım</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-amber-800 mt-12 pt-12 text-center">
            <p className="text-amber-100 text-lg">&copy; 2024 İman Hakikatleri. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
