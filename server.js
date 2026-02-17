import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJSONResponse } from './utils/sendJSONResponse.js'
import { getDataByPathParams } from './utils/getDataByPathParams.js'
import { getDataByQueryParams } from './utils/getDataByQueryParams.js'

const PORT = process.env.PORT || 8000

const server = http.createServer(async (req, res) => {
    const destinations = await getDataFromDB()

    const urlObj = new URL(req.url, `http://${req.headers.host}`)

    const queryObj = Object.fromEntries(urlObj.searchParams)

    if (urlObj.pathname === '/api' && req.method === 'GET') {

        let filteredData = getDataByQueryParams(destinations, queryObj)
        sendJSONResponse(res, 200, filteredData)

    } else if (req.url.startsWith('/api/continent') && req.method === 'GET') {

        const continent = req.url.split('/').pop()
        const filteredData = getDataByPathParams(destinations, 'continent', continent)
        sendJSONResponse(res, 200, filteredData)

    } else if (req.url.startsWith('/api/country') && req.method === 'GET') {

        const country = req.url.split('/').pop()
        const filteredData = getDataByPathParams(destinations, 'country', country)
        sendJSONResponse(res, 200, filteredData)

    }

    else {

        res.setHeader('Content-Type', 'application/json')
        sendJSONResponse(res, 404, ({
            error: "not found",
            message: "The requested route does not exist"
        }))

    }
})

server.listen(PORT, () => {
    console.log(`[${new Date().toISOString()}] Server running on port: ${PORT}`)
    console.log(`[${new Date().toISOString()}] Environment: ${process.env.NODE_ENV || 'development'}`)
})

// Graceful shutdown handling
process.on('SIGTERM', () => {
    console.log('[SIGTERM] Server shutting down gracefully...')
    server.close(() => {
        console.log('[INFO] Server closed')
        process.exit(0)
    })
})
