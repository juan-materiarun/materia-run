import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Materia.run - Infraestructura de IA y MVPs en 14 días",
  description:
    "De la estrategia a un MVP funcional y auditable, con inteligencia artificial. MVPs de grado bancario en solo 14 días.",
  keywords: [
    "IA",
    "inteligencia artificial",
    "MVP",
    "desarrollo rápido",
    "infraestructura",
    "startup",
    "tecnología",
  ],
  authors: [{ name: "Materia.run" }],
  openGraph: {
    title: "Materia.run - Infraestructura de IA y MVPs en 14 días",
    description:
      "De la estrategia a un MVP funcional y auditable, con inteligencia artificial.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

