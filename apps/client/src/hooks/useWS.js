import { useEffect, useRef } from 'react'

function useWS(user) {
    const ws = useRef(null)
    const channels = useRef({})

    const subscribe = (channel, callback) => {
        channels.current[channel] = callback
        return () => unsubscribe(channel)
    }

    const unsubscribe = (channel) => {
        delete channels.current[channel]
    }

    useEffect(() => {
        if (!user) {
            // if user is absent ws cannot be opened
            // if ws is open a logout was performed => close ws
            ws.current?.close()
            return
        }
        ws.current = new WebSocket(import.meta.env.VITE_WSS_URL)
        ws.current.onopen = () => { console.log('WS open') }
        ws.current.onclose = () => { console.log('WS close') }
        ws.current.onmessage = (encoded) => {
            const message = JSON.parse(encoded.data)
            const chat = message.payload?.chat
            const chatChannel = message.event + (chat ? `.${chat}` : '')
            // lookup for a listening (is rendered) chat on message create or delete
            // if no chat is listening (is rendered) send message into generic channel for push mechanism
            if (channels.current[chatChannel]) channels.current[chatChannel](message)
            else channels.current[message.event]?.(message)
        }
        return () => { ws.current.close() }
    }, [user])

    return [subscribe, unsubscribe]
}

export default useWS