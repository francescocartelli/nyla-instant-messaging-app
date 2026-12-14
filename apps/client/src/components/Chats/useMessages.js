import { useMemo, useState } from "react"

export function useMessages(messageMapping) {
    const [messages, setMessages] = useState([])

    const mapAt = (messages, idx) => {
        if (!messages[idx]) return messages[idx]

        return messageMapping(messages[idx], messages[idx - 1], messages[idx + 1])
    }

    const actions = useMemo(() => ({
        update: (id, message) =>
            setMessages(p => {
                const idx = p.findIndex(m => m.id === id)
                if (idx === -1) return p

                const n = [...p]

                n[idx] = messageMapping({ ...n[idx], ...message }, n[idx - 1], n[idx + 1])
                if (n[idx - 1]) n[idx - 1] = messageMapping(n[idx - 1], n[idx - 2], n[idx])
                if (n[idx + 1]) n[idx + 1] = messageMapping(n[idx + 1], n[idx], n[idx + 2])

                return n
            }),
        append: message =>
            setMessages(p => {
                const n = [...p, message]
                n[n.length - 1] = mapAt(n, n.length - 1)

                if (n.length > 1) n[n.length - 2] = mapAt(n, n.length - 2)

                return n
            }),
        prepend: message =>
            setMessages(p => {
                const n = [message, ...p]

                n[0] = mapAt(n, 0)
                if (n[1]) n[1] = mapAt(n, 1)

                return n
            }),
        extend: messages =>
            setMessages(p => {
                const n = [...p, ...messages]

                for (let i = p.length - 1; i < n.length; i++) n[i] = mapAt(n, i)

                return n
            }),
        prextend: messages =>
            setMessages(p => {
                const n = [...messages, ...p]

                for (let i = 0; i < messages.length; i++) n[i] = mapAt(n, i)
                if (messages.length && p.length) n[messages.length] = mapAt(n, messages.length)

                return n
            }),
        delete: id =>
            setMessages(p => {
                const idx = p.findIndex(m => m.id === id)
                if (idx === -1) return p

                const n = [...p]
                n.splice(idx, 1)

                if (n[idx]) n[idx] = mapAt(n, idx)
                if (n[idx - 1]) n[idx - 1] = mapAt(n, idx - 1)

                return n
            })
    }), [messageMapping])

    return [messages, actions]
}