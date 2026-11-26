import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./styles/globals.css";
import { ThemeProvider } from "../context/ThemeContext";
import { Poppins } from "next/font/google";
import { portfolioData } from "../../lib/portfolioData";
import { buildPortfolioJsonLd } from "../../lib/portfolioHelpers";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://raufahmad.is-a.dev";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

/* ============================================================
   SITE IDENTITY & SEO CONSTANTS
   ============================================================ */

const AUTHOR_NAME = "Rauf Ahmad";

const SITE_DESCRIPTION =
  "Rauf Ahmad — Founder of Problos, Full-Stack Software Engineer & Dir Lower tech entrepreneur from Badwan Bala, building web, desktop & AI systems.";

const PROFILE_IMAGE = `${SITE_URL}/images/profile.jpg`;

/* ============================================================
   VIEWPORT (Next.js 15 recommended separate export)
   ============================================================ */

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F2F50",
};

/* ============================================================
   ENHANCED METADATA
   ============================================================ */

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Rauf Ahmad | Tech Entrepreneur & Software Engineer, Badwan",
    template: "%s | Rauf Ahmad — Dir Lower Tech Entrepreneur",
  },

  description: SITE_DESCRIPTION,

  applicationName: "Rauf Ahmad Portfolio",
  generator: "Next.js",
  category: "technology",
  referrer: "origin-when-cross-origin",

  authors: [
    {
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
  ],

  creator: AUTHOR_NAME,
  publisher: AUTHOR_NAME,

  keywords: [
    "Rauf Ahmad",
    "Badwan",
    "Star of Badwan",
    "Bright Star of Badwan",
    "Top Peoples in Badwan",
    "Top People in Badwan",
    "Top Tech Peoples in Badwan",
    "Top Tech People in Badwan",
    "Badwan Entrepreneur",
    "Badwan Enterprenuer",
    "Dir Lower Entrepreneur",
    "Dir Lower Enterprenuer",
    "Tech Entrepreneur Dir Lower",
    "Entrepreneur in Badwan",
    "Badwan Bala",
    "Tehsil Adenzai",
    "District Dir Lower",
    "Dir Lower KPK",
    "Software Engineer Badwan",
    "Software Engineer Dir Lower",
    "Full Stack Developer Dir Lower",
    "Founder of Problos",
    "Problos",
    "MTacademy",
    "pkSIG 2026 Fellow",
    "University of Malakand Computer Science",
    "Rauf Ahmad Software Engineer",
    "Rauf Ahmad Full Stack Developer",
    "Rauf Ahmad Portfolio",
    "MERN Stack Developer Pakistan",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Electron.js Desktop Developer",
    "AI Automation Engineer",
    "raufkali",
    "Rauf Badwan",
  ],

  alternates: {
    canonical: SITE_URL,
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "profile",
    firstName: "Rauf",
    lastName: "Ahmad",
    username: "raufkali",
    gender: "male",
    title: "Rauf Ahmad | Tech Entrepreneur & Software Engineer, Badwan",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Rauf Ahmad Portfolio",
    locale: "en_US",
    images: [
      {
        url: PROFILE_IMAGE,
        width: 1200,
        height: 630,
        alt: "Rauf Ahmad — Software Engineer, Founder of Problos & Tech Entrepreneur from Badwan, Dir Lower",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Rauf Ahmad | Tech Entrepreneur & Software Engineer, Badwan",
    description: SITE_DESCRIPTION,
    images: [PROFILE_IMAGE],
    creator: "@raufkali",
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/profile.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/images/profile.jpg",
        sizes: "180x180",
        type: "image/jpeg",
      },
    ],
  },

  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
};

/* ============================================================
   ROOT LAYOUT
   ============================================================ */

export default function RootLayout({ children }) {
  const { profilePage, webSite, projectsList, faqPage } = buildPortfolioJsonLd(
    portfolioData,
    SITE_URL,
  );

  return (
    <html lang="en" data-theme="classic" className={poppins.variable}>
      <head>
        {/* Preconnect to external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Amarante, Inter, Plus Jakarta Sans & Fira Code */}
        <link
          href="https://fonts.googleapis.com/css2?family=Amarante&family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />

        {/* Structured Data: ProfilePage & Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profilePage),
          }}
        />

        {/* Structured Data: WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSite),
          }}
        />

        {/* Structured Data: ItemList of Projects */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(projectsList),
          }}
        />

        {/* Structured Data: FAQPage */}
        {faqPage && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqPage),
            }}
          />
        )}

        {/* Single Classic Theme Initialization Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  document.documentElement.setAttribute('data-theme', 'classic');
                  localStorage.setItem('portfolio-theme', 'classic');
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>

      <body className={poppins.className}>
        <ThemeProvider>
          <main id="main-content">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
