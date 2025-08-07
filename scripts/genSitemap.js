import fs from 'fs';
import { globby } from 'globby';
import format from 'xml-formatter';
import path from 'node:path';

async function generateSiteMap() {
  const pages = await globby([
    'src/pages/**/*.astro',
    'src/pages/**/*.js',
    'src/pages/**/*.mdx',
    'src/pages/**/*.md',
    '!src/pages/_*.js',
    '!src/pages/404.astro',
    '!src/pages/coin/[slug].astro',
    '!src/pages/api'
  ]);
  const CACHE_DIR = path.resolve(process.cwd(), 'coin-cache');
  const coinListData = fs.readdirSync(CACHE_DIR);

  const sitemap = `
      <?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
          ${pages
            .filter(x => x.indexOf('/blogs/') === -1)
            .map(page => {
              const path = page
                .replace('src/', '')
                .replace('pages/', '')
                .replace('index.astro', '')
                .replace('index.mdx', '')
                .replace('.js', '')
                .replace('.astro', '')
                .replace('.mdx', '')
                .replace('.md', '');

              const route = path === '/index' ? '' : path;
              let link = `https://www.cypherock.com/${route}`;

              if (link.endsWith('/')) {
                link = link.slice(0, link.length - 1);
              }

              const date = new Date();
              return `
                      <url>
                          <loc>${link}</loc>
                      </url>
                  `;
            })
            .join('')}
            
            ${coinListData
              .map(coin => {
                const link = `https://www.cypherock.com/coin/wallet/${coin.replace(
                  '.json',
                  ''
                )}`;
                return `
                        <url>
                            <loc>${link}</loc>
                        </url>
                    `;
              })
              .join('')}
        <url>
            <loc>https://www.cypherock.com/sitemap_index.xml</loc>
        </url>
      </urlset>
  `;
  fs.writeFileSync('public/sitemap.xml', format(sitemap));
}

generateSiteMap();
