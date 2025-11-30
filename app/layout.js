import "@/styles/globals.css";
import { Navbar } from "@/components/Element/navbar/Navbar";
import { cn } from "@/utils/helpers/cn";
import PropTypes from "prop-types";
import { getMetaData, jsonLd } from "@/utils/helpers/getMetaData";
import AnimationProvider from "@/components/Contexts/AnimationProvider";
import QueryProvider from "@/components/Contexts/QueryProvider";
import Script from "next/script";
import { Footer } from "@/components/Element/Footer";

import {
  GeologicaBold,
  GeologicaLight,
  GeologicaRegular,
  GeologicaSemiBold,
  GeologicaMedium,
  KomikazoomRegular,
} from "@/utils/helpers/font";

export const metadata = getMetaData({
  title: "Porsenigama 2025",
  description:
    "Porsenigama adalah singkatan dari Pekan Olahraga dan Seni Universitas Gadjah Mada. Ini adalah ajang tahunan di Universitas Gadjah Mada (UGM) yang menjadi wadah bagi mahasiswa untuk berkompetisi dalam berbagai cabang olahraga dan seni. Porsenigama bertujuan untuk menumbuhkan sportivitas, kreativitas, dan semangat kekeluargaan di kalangan mahasiswa UGM.",
});

export const viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={cn(
          GeologicaBold.variable,
          GeologicaLight.variable,
          GeologicaRegular.variable,
          GeologicaSemiBold.variable,
          GeologicaMedium.variable,
          KomikazoomRegular.variable,
          "antialiased",
        )}
      >
        <QueryProvider>
          <Navbar />
          <AnimationProvider>{children}</AnimationProvider>
          <Footer />
        </QueryProvider>

        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-L9X52CQT3X" />
        <Script id="" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-L9X52CQT3X');`}
        </Script>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}

RootLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
