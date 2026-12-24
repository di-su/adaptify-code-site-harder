// One HTML file per route with its own title and description, plus a sitemap, so every page has a real address.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const site = 'https://di-su.github.io/adaptify-code-site-harder'
const routes = JSON.parse(readFileSync('src/routes.json', 'utf8'))
const shell = readFileSync('dist/index.html', 'utf8')
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const route of routes) {
  const html = shell
    .replace(/<title>.*<\/title>/, () => `<title>${escape(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_, start, end) => start + escape(route.description) + end)
  const dir = `dist${route.path === '/' ? '' : route.path}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, html)
}
writeFileSync('dist/404.html', shell)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
  .map((route) => `  <url><loc>${site}${route.path === '/' ? '/' : `${route.path}/`}</loc></url>`)
  .join('\n')}\n</urlset>\n`)
