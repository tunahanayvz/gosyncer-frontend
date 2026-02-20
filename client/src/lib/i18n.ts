import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      nav: {
        features: "Features",
        pricing: "Pricing",
        contact: "Contact",
      },
      hero: {
        title: "Sync Your IKEA Catalog with Ozon Seamlessly",
        subtitle: "The ultimate integration tool for furniture retailers. Automate inventory, pricing, and orders between IKEA and Ozon marketplace.",
        cta: "Get Started",
        secondaryCta: "Watch Demo",
      },
      features: {
        title: "Powerful Features",
        autoSync: "Automated Catalog Sync",
        autoSyncDesc: "Keep your IKEA inventory and Ozon listings perfectly in sync in real-time.",
        pricing: "Dynamic Pricing",
        pricingDesc: "Automatically adjust your Ozon prices based on IKEA catalog changes and currency rates.",
        inventory: "Inventory Management",
        inventoryDesc: "Never oversell again. Smart stock tracking across all your Ozon warehouses.",
      },
      pricing: {
        title: "Simple, Transparent Pricing",
        starter: "Starter",
        pro: "Pro",
        enterprise: "Enterprise",
        button: "Choose Plan",
      },
      contact: {
        title: "Ready to automate your sales?",
        subtitle: "Join the waitlist or get in touch for a custom demo.",
        email: "Email Address",
        message: "Message (Optional)",
        submit: "Join Waitlist",
        sending: "Sending...",
      }
    }
  },
  tr: {
    translation: {
      nav: {
        features: "Özellikler",
        pricing: "Fiyatlandırma",
        contact: "İletişim",
      },
      hero: {
        title: "IKEA Kataloğunuzu Ozon ile Sorunsuz Senkronize Edin",
        subtitle: "Mobilya perakendecileri için en iyi entegrasyon aracı. IKEA ve Ozon pazaryeri arasındaki envanter, fiyatlandırma ve siparişleri otomatikleştirin.",
        cta: "Hemen Başlayın",
        secondaryCta: "Demoyu İzle",
      },
      features: {
        title: "Güçlü Özellikler",
        autoSync: "Otomatik Katalog Senkronizasyonu",
        autoSyncDesc: "IKEA envanterinizi ve Ozon listelemelerinizi gerçek zamanlı olarak mükemmel şekilde senkronize tutun.",
        pricing: "Dinamik Fiyatlandırma",
        pricingDesc: "Ozon fiyatlarınızı IKEA katalog değişikliklerine ve döviz kurlarına göre otomatik olarak ayarlayın.",
        inventory: "Envanter Yönetimi",
        inventoryDesc: "Bir daha asla fazla satış yapmayın. Tüm Ozon depolarınızda akıllı stok takibi.",
      },
      pricing: {
        title: "Basit, Şeffaf Fiyatlandırma",
        starter: "Başlangıç",
        pro: "Pro",
        enterprise: "Kurumsal",
        button: "Plan Seçin",
      },
      contact: {
        title: "Satışlarınızı otomatikleştirmeye hazır mısınız?",
        subtitle: "Bekleme listesine katılın veya özel bir demo için iletişime geçin.",
        email: "E-posta Adresi",
        message: "Mesaj (Opsiyonel)",
        submit: "Listeye Katıl",
        sending: "Gönderiliyor...",
      }
    }
  },
  ru: {
    translation: {
      nav: {
        features: "Особенности",
        pricing: "Цены",
        contact: "Контакт",
      },
      hero: {
        title: "Синхронизируйте каталог IKEA с Ozon без лишних усилий",
        subtitle: "Лучший инструмент интеграции для продавцов мебели. Автоматизируйте инвентарь, цены и заказы между IKEA и маркетплейсом Ozon.",
        cta: "Начать",
        secondaryCta: "Смотреть демо",
      },
      features: {
        title: "Мощные функции",
        autoSync: "Автоматическая синхронизация каталога",
        autoSyncDesc: "Поддерживайте инвентарь IKEA и листинги Ozon в идеальной синхронизации в реальном времени.",
        pricing: "Динамическое ценообразование",
        pricingDesc: "Автоматически корректируйте цены на Ozon на основе изменений в каталоге IKEA и курсов валют.",
        inventory: "Управление запасами",
        inventoryDesc: "Никогда больше не продавайте лишнего. Умное отслеживание стоков на всех складах Ozon.",
      },
      pricing: {
        title: "Простое и прозрачное ценообразование",
        starter: "Стартовый",
        pro: "Про",
        enterprise: "Корпоративный",
        button: "Выбрать план",
      },
      contact: {
        title: "Готовы автоматизировать свои продажи?",
        subtitle: "Присоединяйтесь к списку ожидания или свяжитесь с нами для демонстрации.",
        email: "Электронная почта",
        message: "Сообщение (необязательно)",
        submit: "В список ожидания",
        sending: "Отправка...",
      }
    }
  },
  es: {
    translation: {
      nav: {
        features: "Características",
        pricing: "Precios",
        contact: "Contacto",
      },
      hero: {
        title: "Sincroniza tu Catálogo IKEA con Ozon sin Problemas",
        subtitle: "La herramienta de integración definitiva para minoristas de muebles. Automatiza inventario, precios y pedidos entre IKEA y el mercado Ozon.",
        cta: "Empezar",
        secondaryCta: "Ver Demo",
      },
      features: {
        title: "Funciones Potentes",
        autoSync: "Sincronización Automática de Catálogo",
        autoSyncDesc: "Mantén tu inventario de IKEA y tus listados de Ozon perfectamente sincronizados en tiempo real.",
        pricing: "Precios Dinámicos",
        pricingDesc: "Ajusta automáticamente tus precios de Ozon según los cambios en el catálogo de IKEA y los tipos de cambio.",
        inventory: "Gestión de Inventario",
        inventoryDesc: "No vuelvas a sobrevender. Seguimiento inteligente de existencias en todos tus almacenes de Ozon.",
      },
      pricing: {
        title: "Precios Simples y Transparentes",
        starter: "Básico",
        pro: "Pro",
        enterprise: "Empresa",
        button: "Elegir Plan",
      },
      contact: {
        title: "¿Listo para automatizar tus ventas?",
        subtitle: "Únete a la lista de espera o contáctanos para una demostración personalizada.",
        email: "Correo Electrónico",
        message: "Mensaje (Opcional)",
        submit: "Unirse a la Lista",
        sending: "Enviando...",
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
