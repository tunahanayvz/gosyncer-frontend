import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="prose prose-slate max-w-none">
          <h1 className="text-4xl font-bold text-slate-900 mb-8 font-display">KİŞİSEL VERİLERİN KORUNMASI VE İŞLENMESİ HAKKINDA AYDINLATMA METNİ</h1>
          
          <div className="space-y-8 text-slate-700 leading-relaxed text-sm">
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4 font-display text-base">A. GENEL BİLGİ</h2>
              <p>
                Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanununun 10. maddesi ile Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ kapsamında veri sorumlusu sıfatıyla Tunahan Ayvaz (Vergi No: 1260551851) tarafından hazırlanmıştır.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4 font-display text-base">B. VERİ SORUMLUSU</h2>
              <p>
                <strong>Veri Sorumlusu:</strong> Tunahan Ayvaz<br />
                <strong>Adres:</strong> YAŞARDOĞU MAH. ŞEHİT TUNCAY KARATAŞ BLV. NO: 40 İÇ KAPI NO: 1 İLKADIM/SAMSUN<br />
                <strong>E-posta:</strong> info@domainismi.com<br />
                <strong>Telefon:</strong> +90 (123) 456 78 99
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4 font-display text-base">C. KİŞİSEL VERİLERİN İŞLENME AMACI</h2>
              <p>Ozon Sync Platform'un ücreti karşılığında sunduğu hizmetlerin kullanım şartlarına uygun bir şekilde yerine getirilmesi için bazı kişisel verileriniz toplanmaktadır.</p>
              
              <h3 className="font-bold text-slate-900 mt-4 mb-2">1. Kullanıcı Hesabı Oluşturma ve Kimlik Doğrulama</h3>
              <p>Platform hizmetlerinin kullanıcı ile ilişkilendirilmesi için aşağıdaki kişisel verileriniz toplanmakta ve işlenmektedir:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Ad ve Soyad:</strong> Kullanıcı kimliğinin belirlenmesi</li>
                <li><strong>E-posta Adresi:</strong> İletişim ve hesap doğrulama</li>
                <li><strong>Şifre:</strong> Hesap güvenliği (şifrelenmiş şekilde saklanır)</li>
                <li><strong>Telefon Numarası:</strong> İletişim ve güvenlik doğrulama</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4 font-display text-base">E. KİŞİSEL VERİLERİN AKTARILMASI</h2>
              <p>Kişisel verileriniz aşağıdaki durumlarda üçüncü kişilerle paylaşılabilir:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Bulut Altyapı Sağlayıcıları:</strong> Vercel, Railway, Supabase (veri barındırma)</li>
                <li><strong>Ödeme Sağlayıcıları:</strong> Stripe, iyzico (ödeme işlemleri)</li>
                <li><strong>İş Ortakları:</strong> Ozon ve İKEA API'leri</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4 font-display text-base">G. KİŞİSEL VERİ SAHİBİNİN HAKLARI</h2>
              <p>6698 sayılı Kanun'un 11. maddesi uyarınca, kişisel veri sahibi olarak aşağıdaki haklara sahipsiniz:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
                <li>Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme</li>
                <li>Kişisel verilerin silinmesini veya yok edilmesini isteme</li>
                <li>Zararın giderilmesini talep etme</li>
              </ul>
            </section>

            <div className="pt-8 border-t border-slate-100 text-xs text-slate-500 italic">
              Son Güncelleme: 01 Mart 2026 | Sürüm: 1.0
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
