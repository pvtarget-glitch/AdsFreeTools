import fs from 'fs'
import { tools } from '../src/config/tools.js'

const DOMAIN = 'https://adsfreetools.com'

const staticPages = [
	{ url: '/', priority: '1.0' },
	{ url: '/about', priority: '0.5' },
	{ url: '/support', priority: '0.6' },
	{ url: '/privacy', priority: '0.5' },
]

let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`

// Добавляем статические страницы
staticPages.forEach(page => {
	sitemap += `  <url>
    <loc>${DOMAIN}${page.url}</loc>
    <priority>${page.priority}</priority>
  </url>
`
})

// Добавляем инструменты
tools.forEach(tool => {
	sitemap += `  <url>
    <loc>${DOMAIN}${tool.to}</loc>
    <priority>0.8</priority>
  </url>
`
})

sitemap += `</urlset>`

fs.writeFileSync('public/sitemap.xml', sitemap)
console.log('✅ Sitemap generated successfully!')
