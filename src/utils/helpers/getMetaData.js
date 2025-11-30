export function getMetaData({ title, description }) {
  return {
    title,
    description,
    metadataBase: new URL("https://ukm.ugm.ac.id/2025/porsenigama"),

    generator: "Next.js",
    applicationName: "Porsenigama 2025",
    keywords: [
      "Porsenigama 2025",

      "Porsenigama UGM 2025",
      "Pekan Olahraga dan Seni UGM 2025",
      "Jadwal Porsenigama 2025",
      "Hasil Porsenigama 2025",
      "Pendaftaran Porsenigama 2025",
      "Cabang Olahraga Porsenigama 2025",
      "Cabang Seni Porsenigama 2025",
      "Venue Porsenigama UGM",
      "Tanggal Porsenigama 2025",
      "Tema Porsenigama 2025",
      "Maskot Porsenigama",
      "Berita Porsenigama UGM",
      "Informasi Porsenigama UGM",
    ],

    authors: "IT Porsenigama 2025",
    creator: "IT Porsenigama 2025",
    publisher: "Porsenigama 2025",

    category: "Education",
    applicationCategory: "education",
    classification: "Education",
    referrer: "origin-when-cross-origin",

    alternates: {
      canonical: "https://ukm.ugm.ac.id/2025/porsenigama",
    },

    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },

    // Robots meta tag
    robots: {
      index: true, // Allow indexing
      follow: true, // Allow link-following
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Open Graph metadata
    openGraph: {
      title,
      description,
      url: "https://ukm.ugm.ac.id/2025/porsenigama",
      siteName: "Porsenigama 2025",
      images: [
        {
          url: `/2025/porsenigama/assets/favicon/android-chrome-512x512.png`,
          width: 1200,
          height: 630,
          alt: title,
          type: "image/png",
        },
      ],
      locale: "id_ID",
      type: "website",
    },

    // Twitter Card metadata
    twitter: {
      card: "summary",
      title,
      description,
      site: "@porsenigama",
      creator: "@porsenigama",
      images: [`/2025/porsenigama/assets/favicon/android-chrome-512x512.png`],
    },

    // Favicon and icon definitions
    icons: {
      icon: [
        {
          url: `/2025/porsenigama/assets/favicon/android-chrome-192x192.png`,
          sizes: "192x192",
          type: "image/png",
        },
        {
          url: `/2025/porsenigama/assets/favicon/android-chrome-512x512.png`,
          sizes: "512x512",
          type: "image/png",
        },
        { url: `/2025/porsenigama/assets/favicon/favicon.ico` },
      ],
      apple: [
        {
          url: `/2025/porsenigama/assets/favicon/apple-touch-icon.png`,
          sizes: "180x180",
          type: "image/png",
        },
      ],
      shortcut: [{ url: `/2025/porsenigama/assets/favicon/favicon.ico` }],
      other: [
        {
          rel: "android-chrome-192x192",
          url: `/2025/porsenigama/assets/favicon/android-chrome-192x192.png`,
          sizes: "192x192",
        },
        {
          rel: "android-chrome-512x512",
          url: `/2025/porsenigama/assets/favicon/android-chrome-512x512.png`,
          sizes: "512x512",
        },
      ],
    },

    manifest: `/2025/porsenigama/assets/favicon/site.webmanifest`,
    other: {
      "mobile-web-app-capable": "yes",
    },
    verification: {
      google: "pCUfPuJvwW8VI4mok5IgieBCEGSjr1fKp5oeS8cLBlc",
      other: {
        "google-site-verification": "pCUfPuJvwW8VI4mok5IgieBCEGSjr1fKp5oeS8cLBlc",
      },
    },
  };
}

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalEvent",
  name: "Porsenigama 2025",
  description:
    "Porsenigama adalah singkatan dari Pekan Olahraga dan Seni Universitas Gadjah Mada. Ini adalah ajang tahunan di Universitas Gadjah Mada (UGM) yang menjadi wadah bagi mahasiswa untuk berkompetisi dalam berbagai cabang olahraga dan seni. Porsenigama bertujuan untuk menumbuhkan sportivitas, kreativitas, dan semangat kekeluargaan di kalangan mahasiswa UGM.",
  organizer: {
    "@type": "EducationalOrganization",
    name: "Universitas Gadjah Mada",
  },
  location: {
    "@type": "Place",
    name: "Universitas Gadjah Mada",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bulaksumur, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta",
      addressLocality: "Sleman",
      addressRegion: "DI Yogyakarta",
      postalCode: "55281",
      addressCountry: "ID",
    },
  },
};
