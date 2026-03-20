import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.hansencore.com"),
  title: "Hansen Quadros — Fullstack Developer & Data Engineer, Dubai",
  description:
    "Fullstack developer and data engineer in Dubai. 5+ years shipping production systems with .NET, Python, Node.js, React, GCP, and DevSecOps.",
  keywords: [
    "Hansen Quadros",
    "fullstack developer Dubai",
    "data engineer Dubai",
    "software engineer UAE",
    "backend developer",
    "DevSecOps",
    ".NET developer",
    "Python developer",
    "Node.js",
    "React",
    "GCP",
    "AI engineer",
  ],
  alternates: {
    canonical: "https://portfolio.hansencore.com",
  },
  openGraph: {
    title: "Hansen Quadros — Fullstack Developer & Data Engineer, Dubai",
    description:
      "5+ years shipping production systems — AI platforms, data pipelines, and secure infrastructure with .NET, Python, Node.js, React, and GCP.",
    url: "https://portfolio.hansencore.com",
    siteName: "Hansen Quadros",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hansen Quadros — Fullstack Developer & Data Engineer, Dubai",
    description:
      "5+ years shipping production systems — AI platforms, data pipelines, and secure infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://portfolio.hansencore.com/#website",
      name: "Hansen Quadros",
      url: "https://portfolio.hansencore.com",
      description:
        "Portfolio of Hansen Quadros — Fullstack Developer & Data Engineer in Dubai",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": "https://portfolio.hansencore.com/#person",
      name: "Hansen Quadros",
      jobTitle: "Software Engineer - AI Platform",
      description:
        "Fullstack developer and data engineer in Dubai with 5+ years building production systems, AI platforms, data pipelines, and secure infrastructure.",
      image: "https://portfolio.hansencore.com/opengraph-image",
      email: "hansenquadros@gmail.com",
      telephone: "+971522133655",
      worksFor: {
        "@type": "Organization",
        name: "ClearVue Dubai",
      },
      url: "https://portfolio.hansencore.com",
      sameAs: [
        "https://linkedin.com/in/hansenquadros",
        "https://github.com/hansenquadros",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      knowsAbout: [
        ".NET",
        "C#",
        "Python",
        "Node.js",
        "React",
        "Angular",
        "TypeScript",
        "FastAPI",
        "GCP",
        "Azure",
        "AWS",
        "Docker",
        "Kubernetes",
        "BigQuery",
        "PostgreSQL",
        "MongoDB",
        "LLM Integration",
        "ETL Pipelines",
        "DevSecOps",
        "CI/CD",
      ],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "R.V. College of Engineering, Bangalore",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "St. Aloysius College, Mangalore",
        },
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "IBM Cybersecurity Analyst Specialization",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "AWS Fundamentals Specialization",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Google IT Support Professional Certificate",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative grain font-sans antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
