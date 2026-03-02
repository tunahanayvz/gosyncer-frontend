import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="prose prose-slate max-w-none">
          <h1 className="text-4xl font-bold text-slate-900 mb-8 font-display">YAZILIM KULLANIM SÖZLEŞMESİ</h1>
          
          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">1. UYARI</h2>
              <p>
                DİKKAT! BİR SÖZLEŞMEYE TARAF OLMA YOLUNDA İLERLEMEKTESİNİZ. İŞBU METİN, TUNAHAN AYVAZ İLE TARAFINIZDA KURULMASI ÖNGÖRÜLEN SÖZLEŞMENİN İCAP(ÖNERİ) BEYANIDIR. İLERİDE SÖZLEŞMEYE DÖNÜŞECEK İŞBU İCAP METNİ VE İÇERDİĞİ İRADE BEYANI, SADECE SİZE SUNDUĞUMUZ HİZMETLERİ KULLANMA AMACIYLA KULLANICI HESABI OLUŞTURURKEN YA DA KURULUM AŞAMASINDA OKUNMAK YOLUYLA SİZ MUHATABA VARMASI ŞARTIYLA VE TARAFIMIZDAN DEĞİŞTİRİLENE YA DA TARAFINIZCA DERHAL REDDEDİLENE KADAR GEÇERLİDİR.
              </p>
              <p className="mt-4 font-bold">
                YAZILIMI BİLGİSAYARINIZA İNDİRMEK, YAZILIMI KULLANMAK, BU İCAP KABUL EDİLMEDEN OLUŞMAYAN KULLANICI HESABINI İLGİLİ KUTUCUĞU TİKLEYEREK OLUŞTURMAK GİBİ ONAYLAYICI EYLEMLER KANUNEN İŞBU İCAP METNİNİN OKUNUP KABUL EDİLDİĞİ ANLAMLARINA GELECEKTİR.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">2. TANIMLAR</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>2.1. "LİSANS":</strong> Tunahan Ayvaz tarafından sağlanan Ozon Sync Platform yazılımını, sadece sağlanan kullanıcı arayüzleri ile, işbu sözleşmeye uygun olarak ve özellikle 8 numaralı başlığında yazılı amaçlarla, 5 numaralı başlığında yazılı şekilde, 4 numaralı başlığında belirtilen periyodik ücret karşılığında kullanılması hakkının işbu borç ilişkisi kapsamında tanınmasıdır.</li>
                <li><strong>2.2. "YÜKLENİCİ":</strong> Tunahan Ayvaz (Vergi No: 1260551851) şahıs şirketini tanımlar.</li>
                <li><strong>2.3. "KULLANICI" ya da "İŞ SAHİBİ":</strong> Ozon Sync Platform yazılımını LİSANS'a uygun şekilde kullanma borcu altına giren ve bu yazılımı gelir elde etme amacıyla kullanan gerçek ya da tüzel kişilerdir.</li>
                <li><strong>2.4. "YAZILIM":</strong> Sözleşme kapsamında KULLANICI'ya LİSANS'a uygun olarak kullandırılan, tüm fikri sınai ve diğer hakları YÜKLENİCİ'ye ait olan Ozon Sync Platform isimli web tabanlı yazılım platformunu tanımlar.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">3. SÖZLEŞMENİN KONUSU</h2>
              <p>Bu sözleşme ile KULLANICI, YAZILIM'ı işbu sözleşmede detaylandırılan LİSANS doğrultusunda temelli devir anlamına gelmemek şartıyla ve hiçbir şekilde münhasırlık yaratmayacak şekilde periyodik ücreti karşılığında kullanacaktır.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">4. LİSANS ÜCRETİ VE KULLANIM SÜRELERİ</h2>
              <p>4.1. YAZILIM; İKEA ürünlerinin Ozon marketplace'ine senkronizasyonunu, fiyat güncelleme otomasyonunu, stok yönetimini ve kar marjı hesaplamalarını sağlar.</p>
              <p className="mt-2 font-bold">4.1.1. Planlar:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Starter Plan: $29/ay - 100 ürün, 1 kategori</li>
                <li>Pro Plan: $79/ay - 500 ürün, 5 kategori</li>
                <li>Enterprise Plan: $199/ay - Sınırsız ürün</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">11. SORUMSUZLUK HALLERİ</h2>
              <p>11.1. YÜKLENİCİ, YAZILIM'ın kullanımı yüzünden doğrudan ya da dolaylı ortaya çıkan zararlarla ilgili pozitif hukukun izin verdiği en geniş anlamda sorumsuzdur. YÜKLENİCİ'nin toplam sorumluluğu, KULLANICI tarafından son 30 gün içerisinde ödenen miktarı geçemez.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">19. YETKİ VE İLETİŞİM</h2>
              <p>19.1. YÜKLENİCİ ve KULLANICI arasında meydana gelecek uyuşmazlıklarda Türk Hukuku uygulanacak ve T.C. Samsun Mahkemelerinin ve İcra Müdürlüklerinin yetkili olduğu kabul edilir.</p>
              <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-100">
                <p><strong>Tunahan Ayvaz</strong></p>
                <p>Vergi No: 1260551851</p>
                <p>E-posta: info@domainismi.com</p>
              </div>
            </section>

            <div className="pt-8 border-t border-slate-100 text-sm text-slate-500 italic">
              Son Güncelleme: 01 Mart 2026
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
