'use client';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/commponats/Navbar";
import Footer from "@/commponats/Footer";
import { usePathname } from "next/navigation";
import games from "@/data/gameData";
import { blogsDT } from "@/data/BlogDetail";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const pathname = usePathname();

  let pageTitle = "FinzoGames - Play Exciting Online Games";
  let pageDescription =
    "FinzoGames.com offers exciting online games, including action, adventure, racing, and puzzle games. Play online games, explore new challenges, and enjoy fun gaming experiences!";
  let pageUrl = `https://finzogames.com${pathname}`;
  let pageImage = "https://finzogames.com/imgs/logo.png";

  if (pathname.startsWith("/game/")) {
    const slug = pathname.split("/")[2];
    const game = games.find((g) => g.slug === slug);
    if (game) {
      pageTitle = `${game.name} - Play Game | FinzoGames`;
      pageDescription = game.description?.overview || pageDescription;
      pageImage = game.image || pageImage;
    }
  }

  if (pathname.startsWith("/blog/")) {
    const slug = pathname.split("/")[1];
    const blog = blogsDT.find((b) => b.slug === slug);
    if (blog) {
      pageTitle = `${blog.name} - Blog | FinzoGames`;
      pageDescription = blog?.overview || pageDescription;
      pageImage = blog.imges || pageImage;
    }
  }

  switch (pathname) {
    case "/about":
      pageTitle = "About FinzoGames";
      pageDescription = "Learn more about FinzoGames and our mission.";
      break;
    case "/contact":
      pageTitle = "Contact FinzoGames";
      pageDescription = "Get in touch with the FinzoGames team for support or inquiries.";
      break;
    case "/privacy-policy":
      pageTitle = "Privacy Policy | FinzoGames";
      pageDescription = "Read the privacy policy of FinzoGames.";
      break;
    case "/Terms-Conditions":
      pageTitle = "Terms & Conditions | FinzoGames";
      pageDescription = "Read the terms and conditions of FinzoGames services.";
      break;
  }

  return (
    <html lang="en">
      <head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href={pageUrl} />

        {/* Open Graph */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={pageImage} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={pageImage} />
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
