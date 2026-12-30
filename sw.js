const prefix = 'day-pass-' + self.registration.scope + '-'
const version = prefix + '2'
const files = [
  'index.html', 'qr.html', 'pass.js', 'style.css', 'montserrat.woff2',
  'avatar.svg', 'code.png', 'manifest.webmanifest', 'icon192.png', 'icon512.png'
].map(path => new URL(path, self.registration.scope).href)

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const {request} = event
  const url = request.url === self.registration.scope ? files[0] : request.url
  if (request.method !== 'GET' || !files.includes(url)) return
  event.respondWith((async () => {
    const cache = await caches.open(version)
    try {
      const response = await fetch(request)
      if (response.ok && !response.redirected) await cache.put(url, response.clone())
      return response
    } catch (error) {
      const saved = await cache.match(url)
      if (saved) return saved
      throw error
    }
  })())
})
