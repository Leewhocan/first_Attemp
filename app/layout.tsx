import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI-Driven Analyst: От промпта до агента — курс для аналитиков",
  description:
    "Практический курс для аналитиков: Prompt Engineering 2.0, Python (LangChain, LangGraph, Pydantic), RAG на векторных БД, low-code автоматизация в n8n и автономные AI-агенты. 3 модуля, 3 проекта в портфолио.",
  keywords:
    "AI аналитик, курс LLM, prompt engineering, RAG, LangChain, LangGraph, n8n, AI агенты, Python для аналитика",
  openGraph: {
    title: "AI-Driven Analyst: От промпта до агента",
    description:
      "Станьте архитектором аналитических решений с помощью AI. Сократите рутину в 2 раза и создавайте инструменты самообслуживания для бизнеса.",
    url: "https://example.com/ai-driven-analyst",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Driven Analyst: От промпта до агента",
    description:
      "От промпта до автономного агента: 3 модуля, 3 проекта, реальный стек AI-инжиниринга для аналитика.",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://example.com/ai-driven-analyst",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" prefix="og: https://ogp.me/ns#">
      <head>
        <meta name="theme-color" content="#0a0b14" />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230a0b14'/%3E%3Cpath d='M8 22 L14 10 L20 22' stroke='%237c3aed' stroke-width='2.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M10.5 18h7' stroke='%2306b6d4' stroke-width='2.6' stroke-linecap='round'/%3E%3Cpath d='M24 10v12' stroke='%2306b6d4' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Course",
              name: "AI-Driven Analyst: От промпта до агента",
              description:
                "Курс для аналитиков: продвинутый промптинг, Python для AI (LangChain, LangGraph, Pydantic), RAG-архитектуры, low-code автоматизация в n8n, мультиагентные системы и деплой продуктов.",
              inLanguage: "ru",
              provider: { "@type": "Organization", name: "AI-Driven Analyst" },
              hasCourseInstance: {
                "@type": "CourseInstance",
                courseMode: "online",
                courseWorkload: "P3M",
              },
            }),
          }}
        />
      </head>
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
