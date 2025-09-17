import { blogsDT } from "@/data/BlogDetail";
import games from "@/data/gameData";

const SITE_URL = "https://finzogames.com";

const allButtons = [
  "All", "Action", "Adventure", "Arcade", "Battle", "Car", "Cards", "Care",
  "Puzzle", "Racing", "Shooting", "Simulation", "Sports", "Strategy"
];

export async function GET() {
  const urls = [
    `${SITE_URL}/`,
    `${SITE_URL}/about-us`,
    `${SITE_URL}/blog`,
    `${SITE_URL}/contact-us`,
    `${SITE_URL}/privacy-policy`,
    `${SITE_URL}/terms-conditions`
  ];
  allButtons.forEach(btn => {
    urls.push(`${SITE_URL}/${encodeURIComponent(btn).toLowerCase()}`);
  });

  allButtons.forEach(btn => {
    urls.push(`${SITE_URL}/blog/${encodeURIComponent(btn).toLowerCase()}`);
  });


  games.forEach(game => {
    urls.push(`${SITE_URL}/game/${game.slug}`);
  });

  blogsDT.forEach(blog => {
    urls.push(`${SITE_URL}/blogdetail/${blog.slug}`);
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
      .map(
        url => `
  <url>
    <loc>${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
      )
      .join("")}
</urlset>`;

  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml" },
  });
}
