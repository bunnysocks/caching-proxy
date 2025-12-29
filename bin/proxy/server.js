import http from 'http'
import https from 'https'
import {URL} from 'url'

const PORT = 8080
const ForwardedURL = "http://dummyjson.com"
const cacheMap = new Map()
let cacheKey, cacheValue

const cacheLookUp = (cacheKey) => {
    if (cacheMap.has(cacheKey)) {
        console.log("X-Cache: HIT")
    } else {
        console.log("X-Cache: MISS")
    }
}


const proxyServer = http.createServer((req,res) => {
    const {url, method, headers} = req
    const parsedURL = new URL(url, ForwardedURL)
    cacheKey = JSON.stringify({
        method: method,
        url: parsedURL,
        headers: {
            encoding: headers['accept-encoding']
        },
    })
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
            const chunksOfData = []

            proxyRes.on('data', chunk => {
                chunksOfData.push(chunk)
            })

            proxyRes.on('end', () => {
                const body = Buffer.concat(chunksOfData)

                cacheValue = {
                    status: proxyRes.statusCode,
                    cacheControl: proxyRes.headers['cache-control'],
                    body
                }
                cacheMap.set(cacheKey, cacheValue)
            })
            
            res.writeHead(proxyRes.statusCode, proxyRes.headers)
            proxyRes.pipe(res)
        },
    )

    proxyReq.on('error', err => {
        res.writeHead(500)
        res.end('Proxy failed')
        console.error(err)
    })
    if(cacheMap.has(cacheKey)) {
        console.log('X-Cache: HIT')
        const cached = cacheMap.get(cacheKey)
        res.writeHead(cached.status, cached.headers)
        res.end(cached.body)
    } else {
        console.log('X-Cache: MISS')
        req.pipe(proxyReq)
    }
})

proxyServer.listen(PORT, '127.0.0.1', () => {
    console.log(`server is running on http://127.0.0.1:${PORT}`)
})