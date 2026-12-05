import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Link from "next/link";
import { categories, products, reviews, storeSettings } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Star, ArrowLeft, Sparkles, Cake } from "lucide-react";

export default function HomePage() {
  const bestsellers = products.filter((p) => p.is_bestseller).slice(0, 4);

  return (
    <>
      <Header />
      <main>
        <section className="relative h-[70vh] min-h-[480px] md:h-[80vh] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${storeSettings.hero_image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/40 to-dark/20" />
          <div className="relative container mx-auto px-4 h-full flex flex-col justify-end pb-16 md:pb-24">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 text-gold text-sm font-medium mb-4 backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                قوالب كيك فاخرة حسب الطلب
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                صمم حلويّات أحلامك
                <br />
                <span className="text-gold">بأناقة لا تُضاهى</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-lg">
                قوالب كيك وتورتات مصممة خصيصاً لك بأرقى المكونات وأجمل التصاميم لكل مناسبة.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products" className="btn-primary">
                  تسوق الآن
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <Link href="/customize" className="btn-secondary border-white text-white hover:bg-white hover:text-dark">
                  <Cake className="w-5 h-5" />
                  صمم قالبك بنفسك
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 md:py-20">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">تصنيفات القوالب</h2>
            <p className="text-muted mt-4">اختر التصنيف المناسب لمناسبتك</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/products?category=${cat.slug}`} className="card-luxury group overflow-hidden">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={cat.image_url} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent" />
                  <h3 className="absolute bottom-3 right-3 left-3 text-white font-semibold text-sm md:text-base text-center">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-pink-soft/40 py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="section-title">الأكثر مبيعاً</h2>
                <p className="text-muted mt-3">القوالب الأكثر طلباً من عملائنا</p>
              </div>
              <Link href="/products" className="btn-ghost hidden sm:inline-flex">عرض الكل <ArrowLeft className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestsellers.map((product) => (
                <Link key={product.id} href={`/products/${product.slug}`} className="card-luxury overflow-hidden group">
                  <div className="aspect-square relative overflow-hidden">
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    {product.discount_price && (
                      <span className="absolute top-3 right-3 bg-rose text-white text-xs font-bold px-3 py-1 rounded-full">خصم</span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-dark mb-1 line-clamp-1 group-hover:text-gold transition-colors">{product.name}</h3>
                    <p className="text-sm text-muted mb-3 line-clamp-1">{product.servings} أشخاص · {product.size}</p>
                    <div className="flex items-center gap-2">
                      {product.discount_price ? (
                        <>
                          <span className="font-bold text-gold">{formatPrice(product.discount_price)}</span>
                          <span className="text-sm text-muted line-through">{formatPrice(product.price)}</span>
                        </>
                      ) : (
                        <span className="font-bold text-gold">{formatPrice(product.price)}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 md:py-20">
          <div className="relative rounded-4xl overflow-hidden bg-gradient-to-l from-gold/20 via-pink-soft to-cream-dark p-8 md:p-12 lg:p-16">
            <div className="relative z-10 max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">صمم قالبك بنفسك</h2>
              <p className="text-muted text-lg mb-8">اختر الشكل وعدد الطوابق والألوان والزينة والنكهة، وشاهد معاينة فورية لتصميمك مع حساب السعر تلقائياً.</p>
              <Link href="/customize" className="btn-primary"><Cake className="w-5 h-5" /> ابدأ التصميم الآن</Link>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="section-title mx-auto">آراء عملائنا</h2>
            <p className="text-muted mt-4">ماذا يقول عملاؤنا عن تجربتهم معنا</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="card-luxury p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-gold text-gold" : "text-gold-light"}`} />
                  ))}
                </div>
                <p className="text-dark/80 mb-4 leading-relaxed">&ldquo;{review.comment}&rdquo;</p>
                <p className="font-semibold text-dark">{review.customer_name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-dark text-cream py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">هل لديك استفسار؟</h2>
            <p className="text-cream/70 mb-8 max-w-lg mx-auto">تواصل معنا عبر واتساب أو الهاتف لنساعدك في اختيار القالب المثالي لمناسبتك.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`https://wa.me/${storeSettings.whatsapp_number}`} target="_blank" rel="noopener noreferrer" className="btn-primary bg-green-600 hover:bg-green-500 from-green-600 to-green-500">واتساب</a>
              <a href={`tel:${storeSettings.phone_numbers[0]}`} className="btn-secondary border-cream text-cream hover:bg-cream hover:text-dark">اتصل بنا</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
