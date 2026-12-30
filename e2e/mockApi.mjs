// A stand-in for the Portfolio Admin API, so the browser tests use made-up data and never send a real message.
import { createServer } from 'node:http'

const port = Number(process.env.MOCK_API_PORT)
const origin = `http://127.0.0.1:${port}`

const image = '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100"><rect width="160" height="100"/></svg>'

const portfolio = {
  intro: {
    image: '',
    line1: "Hello, I'm Test Person",
    line2: 'A made-up developer for the browser tests',
    sites: [{ name: 'YouTube', url: 'https://example.com/youtube', icon: 'i-simple-icons-youtube', image_url: '' }]
  },
  about: {
    image_url: `${origin}/image.svg`,
    text: '<p>I build example things.</p>',
    technologies: ['TypeScript', 'Laravel']
  },
  projects: [
    {
      name: 'Example Project',
      description: 'A project that does not exist',
      url: 'https://example.com/project',
      image_url: `${origin}/image.svg`,
      repositories: [{ name: 'Example Project', url: 'https://example.com/repo' }],
      technologies: ['Vue']
    }
  ]
}

const livestream = {
  title: 'Testing with Playwright',
  description: 'A made-up coding session.',
  url: 'https://example.com/stream',
  thumbnail: `${origin}/image.svg`,
  status: 'completed',
  scheduled_start_at: '2026-10-12T17:30:00Z',
  actual_start_at: '2026-10-12T17:33:00Z',
  actual_end_at: '2026-10-12T19:45:00Z'
}

const send = (response, status, body, type = 'application/json') => {
  response.writeHead(status, {
    'Content-Type': type,
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization'
  })
  response.end(type === 'application/json' ? JSON.stringify(body) : body)
}

const routes = {
  '/auth/login': { data: { token: 'e2e' } },
  '/portfolio': { data: portfolio },
  '/portfolio/livestreams': { data: [livestream], total: 2 },
  '/portfolio/livestreams/latest': { data: livestream },
  '/contact': { success: true }
}

createServer((request, response) => {
  const { pathname } = new URL(request.url, origin)

  if (request.method === 'OPTIONS') return send(response, 204, null)
  if (pathname === '/image.svg') return send(response, 200, image, 'image/svg+xml')
  if (pathname in routes) return send(response, 200, routes[pathname])
  send(response, 404, { message: 'Not found' })
}).listen(port, '127.0.0.1')
