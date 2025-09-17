'use client';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/commponats/Navbar";
import Footer from "@/commponats/Footer";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { loadGameData, loadBlogData } from "@/utils/dataCache";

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
  const [pageMetadata, setPageMetadata] = useState({
    title: "FinzoGames - Play Exciting Online Games",
    description: "FinzoGames.com offers exciting online games, including action, adventure, racing, and puzzle games. Play online games, explore new challenges, and enjoy fun gaming experiences!",
    url: `https://finzogames.com${pathname}`,
    image: "https://finzogames.com/imgs/logo.png"
  });

  useEffect(() => {
    const updateMetadata = async () => {
      let newMetadata = {
        title: "FinzoGames - Play Exciting Online Games",
        description: "FinzoGames.com offers exciting online games, including action, adventure, racing, and puzzle games. Play online games, explore new challenges, and enjoy fun gaming experiences!",
        url: `https://finzogames.com${pathname}`,
        image: "https://finzogames.com/imgs/logo.png"
      };

      if (pathname.startsWith("/game/")) {
        const slug = pathname.split("/")[2];
        try {
          const games = await loadGameData();
          const game = games.find((g) => g.slug === slug);
          if (game) {
            newMetadata.title = `${game.name} - Play Game | FinzoGames`;
            newMetadata.description = game.description?.overview || newMetadata.description;
            newMetadata.image = game.image || newMetadata.image;
          }
        } catch (error) {
          console.error('Error loading game data:', error);
        }
      }

      if (pathname.startsWith("/blog/")) {
        const slug = pathname.split("/")[1];
        try {
          const blogsDT = await loadBlogData();
          const blog = blogsDT.find((b) => b.slug === slug);
          if (blog) {
            newMetadata.title = `${blog.name} - Blog | FinzoGames`;
            newMetadata.description = blog?.overview || newMetadata.description;
            newMetadata.image = blog.imges || newMetadata.image;
          }
        } catch (error) {
          console.error('Error loading blog data:', error);
        }
      }

      setPageMetadata(newMetadata);
    };

    updateMetadata();
  }, [pathname]);

  useEffect(() => {
    const updateStaticPages = () => {
      let updates = {};
      switch (pathname) {
        case "/about":
          updates = {
            title: "About FinzoGames",
            description: "Learn more about FinzoGames and our mission."
          };
          break;
        case "/contact":
          updates = {
            title: "Contact FinzoGames",
            description: "Get in touch with the FinzoGames team for support or inquiries."
          };
          break;
        case "/privacy-policy":
          updates = {
            title: "Privacy Policy | FinzoGames",
            description: "Read the privacy policy of FinzoGames."
          };
          break;
        case "/Terms-Conditions":
          updates = {
            title: "Terms & Conditions | FinzoGames",
            description: "Read the terms and conditions of FinzoGames services."
          };
          break;
      }
      if (Object.keys(updates).length > 0) {
        setPageMetadata(prev => ({ ...prev, ...updates }));
      }
    };
    updateStaticPages();
  }, [pathname]);

  return (
    <html lang="en">
      <head>
        <title>{pageMetadata.title}</title>
        <meta name="description" content={pageMetadata.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href={pageMetadata.url} />
        
        {/* Service Worker Registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />

        {/* Open Graph */}
        <meta property="og:title" content={pageMetadata.title} />
        <meta property="og:description" content={pageMetadata.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageMetadata.url} />
        <meta property="og:image" content={pageMetadata.image} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageMetadata.title} />
        <meta name="twitter:description" content={pageMetadata.description} />
        <meta name="twitter:image" content={pageMetadata.image} />
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
