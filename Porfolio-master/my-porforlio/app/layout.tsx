import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "../styles/globals.css";
import { ThemeProvider } from "@/content/ThemeContext";
import StyledComponentsRegistry from "@/lib/registry";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ilia Choumitzky - Développeur Full-Stack | Portfolio",
  description: "Jeune diplômé d'un Master Développeur Full-Stack, je recherche un poste en développement web. Découvrez mes projets, mes compétences techniques et téléchargez mon CV.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

// Exécuté avant le premier affichage, pour ne pas montrer le thème clair puis le sombre
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          href="https://fonts.googleapis.com/css2?family=Playwrite+SK:wght@100..400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={inter.className}>
        <StyledComponentsRegistry>
          <ThemeProvider>{children}</ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
