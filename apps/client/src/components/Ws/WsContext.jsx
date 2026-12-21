import { createContext } from 'react'

import useWS from '@/hooks/useWS'

const channelTypes = {
    createMessageInChat: idChat => `message.created.${idChat}`,
    updatedMessageInChat: idChat => `message.updated.${idChat}`,
    deleteMessageInChat: idChat => `message.deleted.${idChat}`,
    deleteChat: idChat => `chat.deleted.${idChat}`,
    createMessage: () => 'message.created'
}

const WebSocketContext = createContext()

function WebSocketProvider({ children, user }) {
    const [subscribe, unsubscribe] = useWS(user)

    return <WebSocketContext.Provider value={[subscribe, unsubscribe]}>
        {children}
    </WebSocketContext.Provider>
}

export { WebSocketContext, WebSocketProvider, channelTypes }