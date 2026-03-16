export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": "https://bahrya.com/#restaurant",
        name: "بحرية للمأكولات البحرية",
        alternateName: "Bahrya Seafood Restaurant",
        url: "https://bahrya.com",
        logo: "https://bahrya.com/logo-dark.svg",
        image: "https://bahrya.com/hero-bg.jpg",
        description:
          "سلسلة مطاعم مأكولات بحرية راقية بخبرة تتجاوز 45 عاماً، تقدم أجود الأسماك والمأكولات البحرية الطازجة في أكثر من 18 فرعاً بالمملكة العربية السعودية.",
        servesCuisine: ["مأكولات بحرية", "Seafood", "Arabic Cuisine"],
        priceRange: "$$",
        telephone: "+201099002416",
        email: "info@bahrya.com",
        address: {
          "@type": "PostalAddress",
          addressCountry: "SA",
          addressRegion: "المملكة العربية السعودية",
        },
        areaServed: [
          "الرياض",
          "جدة",
          "المدينة المنورة",
          "مكة المكرمة",
          "الدمام",
          "الخبر",
          "الطائف",
          "تبوك",
        ],
        numberOfLocations: 18,
        foundingDate: "1979",
        sameAs: [
          "https://www.instagram.com/bahrya",
          "https://www.facebook.com/bahrya",
        ],
        hasMenu: "https://bahrya.com/#menu",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "12:00",
            closes: "00:00",
          },
        ],
        menu: {
          "@type": "Menu",
          name: "قائمة طعام بحرية",
          description: "أشهى المأكولات البحرية الطازجة",
          hasMenuSection: [
            {
              "@type": "MenuSection",
              name: "أسماك طازجة",
              hasMenuItem: [
                { "@type": "MenuItem", name: "هامور", description: "Grouper" },
                { "@type": "MenuItem", name: "سلمون", description: "Salmon" },
                { "@type": "MenuItem", name: "تونة", description: "Tuna" },
              ],
            },
            {
              "@type": "MenuSection",
              name: "مأكولات بحرية",
              hasMenuItem: [
                { "@type": "MenuItem", name: "لوبستر", description: "Lobster" },
                { "@type": "MenuItem", name: "جمبري", description: "Shrimp" },
                {
                  "@type": "MenuItem",
                  name: "كابوريا",
                  description: "Crab",
                },
              ],
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://bahrya.com/#website",
        url: "https://bahrya.com",
        name: "بحرية",
        description:
          "الموقع الرسمي لمطاعم بحرية للمأكولات البحرية في المملكة العربية السعودية",
        inLanguage: "ar",
        publisher: {
          "@id": "https://bahrya.com/#restaurant",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://bahrya.com/#organization",
        name: "بحرية للمأكولات البحرية",
        url: "https://bahrya.com",
        logo: {
          "@type": "ImageObject",
          url: "https://bahrya.com/logo-dark.svg",
        },
        foundingDate: "1979",
        numberOfEmployees: {
          "@type": "QuantitativeValue",
          minValue: 300,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
