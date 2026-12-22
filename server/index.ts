import { createServer } from 'node:http'
import { createRunHandler } from './api.ts'

const run = createRunHandler()
const server = createServer((request, response) => {
  if (request.url === '/api/run') {
    void run(request, response)
    return
  }
  response.writeHead(404, { 'Content-Type': 'text/plain' })
  response.end('Not found')
})
server.on('error', error => {
  console.error('Local code runner could not start:', error)
  process.exitCode = 1
})
server.listen(5174, '127.0.0.1', () => {
  console.log('Syntax local runner listening on http://127.0.0.1:5174')
  console.log('Only run code you trust: submissions execute with your local user permissions.')
})

let stopping = false
function shutdown() {
  if (stopping) return
  stopping = true
  server.closeAllConnections()
  server.close(error => {
    if (error) {
      console.error('Local runner could not close cleanly:', error)
      process.exitCode = 1
    }
  })
}
process.once('SIGINT', shutdown)
process.once('SIGTERM', shutdown)
