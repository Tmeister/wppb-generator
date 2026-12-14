const fs = require('fs')
const path = require('path')

const appDir = path.join(__dirname, 'src', 'app')
const pageFile = /^page\.(js|jsx|ts|tsx|mdx)$/

// Excluded from the sitemap: redirects and non-page routes.
const exclude = ['/frost']

// next-sitemap only lists statically rendered routes, so dynamic pages such
// as the articles are collected from the app directory instead.
function findPageRoutes(dir, route = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const routes = entries.some(
    (entry) => entry.isFile() && pageFile.test(entry.name),
  )
    ? [route || '/']
    : []

  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const name = entry.name
    // Skip API routes, private folders and dynamic segments.
    if (name === 'api' || name.startsWith('_') || name.startsWith('[')) continue
    // Route groups like (marketing) do not add a URL segment.
    const segment = name.startsWith('(') && name.endsWith(')') ? '' : `/${name}`
    routes.push(...findPageRoutes(path.join(dir, name), route + segment))
  }

  return routes
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://wppb.me',
  generateRobotsTxt: true,
  exclude,
  additionalPaths: async (config) =>
    Promise.all(
      findPageRoutes(appDir)
        .filter((route) => !exclude.includes(route))
        .map((route) => config.transform(config, route)),
    ),
}
