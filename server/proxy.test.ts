import { createServer } from 'node:http'
import { createServer as createViteServer } from 'vite'
import { expect, it } from 'vitest'
import config from '../vite.config.ts'

it('preserves the browser host and origin through the UI proxy', async () => {
  const target = createServer((request, response) => {
    response.setHeader('Content-Type', 'application/json')
    response.end(JSON.stringify({ host: request.headers.host, origin: request.headers.origin }))
  })
  await new Promise<void>(resolve => target.listen(0, '127.0.0.1', resolve))
  const address = target.address()
  if (!address || typeof address === 'string') throw new Error('No proxy test address')
  const proxyOptions = config.server?.proxy?.['/api']
  if (!proxyOptions || typeof proxyOptions === 'string') throw new Error('Explicit proxy options required')
  const vite = await createViteServer({
    configFile: false,
    server: {
      host: '127.0.0.1', port: 0, hmr: false, watch: null,
      proxy: { '/api': { ...proxyOptions, target: `http://127.0.0.1:${address.port}` } },
    },
  })
  try {
    await vite.listen()
    const frontend = vite.httpServer?.address()
    if (!frontend || typeof frontend === 'string') throw new Error('No frontend test address')
    const origin = `http://127.0.0.1:${frontend.port}`
    const response = await fetch(`${origin}/api/echo`, { headers: { Origin: origin } })
    expect(await response.json()).toEqual({ host: `127.0.0.1:${frontend.port}`, origin })
  } finally {
    await vite.close()
    target.closeAllConnections()
    await new Promise<void>((resolve, reject) => target.close(error => error ? reject(error) : resolve()))
  }
}, 15_000)
