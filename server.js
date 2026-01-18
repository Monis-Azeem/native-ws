import express from 'express'
import ws, { WebSocketServer } from 'ws'

import http from 'http'

const app = express()
const server = http.createServer(app)

const wss = new WebSocketServer({server})

wss.on('connection', (ws, request) => {
    ws.isAlive = true
    const connections = new Map()
    let count = 1

    ws.on('pong', () => {
        console.log('Pong received from client')
        ws.isAlive = true
    })
    ws.on('message', (message) => {
        console.log(message.toLocaleString(), ': Message received')
    })

    const interval = setInterval(() => {
        if(ws.isAlive === false){
            clearInterval(interval)
            console.log('terminating websocket as no client detected')
            count = 0
            return ws.terminate()
        }// if we didn't receive pong, then this if condition will work

        ws.isAlive = false //This is done false to wait to receive pong, if we didnt get anything, then when next interval will run websocket will terminate.
        console.log('Sending ping to client')
        ws.ping()
        ws.send(`Message ${count} from server`)
        count++
    }, 3000)

})

server.listen(3000, () => {
    console.log('Server listening on port 3000')
})