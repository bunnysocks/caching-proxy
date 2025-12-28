import http from 'http'
import https from 'https'
import {URL} from 'url'

const PORT = 8080
const ForwardedURL = "http://dummyjson.com"
const server = http.createServer((req,res) => {
    const {url, method, headers} = req
    const parsedURL = new URL(url, ForwardedURL)
    
    const client = parsedURL.protocol === 'https:' ? https : http
    const proxyReq = client.request(
        parsedURL,
        {
            method : method,
            headers : {
                ...headers,
                host: parsedURL.host,
                'user-agent': 'Mozilla/5.0'
            }
        },
        proxyRes => {
            res.writeHead(proxyRes.statusCode, proxyRes.headers)
            proxyRes.pipe(res)
        }
    )

    proxyReq.on('error', err => {
        res.writeHead(500)
        res.end('Proxy failed')
        console.error(err)
    })

    req.pipe(proxyReq)
})

server.listen(PORT, '127.0.0.1', () => {
    console.log(`server is running on http://127.0.0.1:${PORT}`)
})