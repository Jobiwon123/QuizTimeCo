import { GetServerSideProps } from 'next';

function generateSiteMap(quizzes: any[]) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://quiztimeco.com';
  
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <!-- Static pages -->
     <url>
       <loc>${baseUrl}</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>daily</changefreq>
       <priority>1.0</priority>
     </url>
     <url>
       <loc>${baseUrl}/about</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>
     <url>
       <loc>${baseUrl}/contact</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>monthly</changefreq>
       <priority>0.7</priority>
     </url>
     <!-- Quiz pages -->
     ${quizzes
       .map((quiz) => {
         return `
       <url>
           <loc>${baseUrl}/quiz/${quiz.slug}</loc>
           <lastmod>${new Date(quiz.updatedAt || quiz.createdAt).toISOString()}</lastmod>
           <changefreq>weekly</changefreq>
           <priority>0.9</priority>
       </url>
     `;
       })
       .join('')}
   </urlset>
 `;
}

function SiteMap() {
  // getServerSideProps will do the heavy lifting
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    // Fetch all published quizzes
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/quizzes`);
    const data = await response.json();
    const quizzes = data.ok ? data.quizzes : [];

    // Generate the XML sitemap
    const sitemap = generateSiteMap(quizzes);

    res.setHeader('Content-Type', 'text/xml');
    res.write(sitemap);
    res.end();

    return {
      props: {},
    };
  } catch (error) {
    console.error('Error generating sitemap:', error);
    res.statusCode = 500;
    res.end();
    return {
      props: {},
    };
  }
};

export default SiteMap;