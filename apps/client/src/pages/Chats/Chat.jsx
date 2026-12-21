import { useCallback, useContext, useState } from 'react'
import { Route, Routes, useNavigate, useParams } from 'react-router-dom'

import { useInit, useStatus } from '@/hooks'

import Chat from '@/components/Chats/Chat'

import SkeletonMessages from '@/components/Chats/SkeletonMessages'
import MessagesContainer from '@/components/Chats/MessagesContainer'

import { channelTypes, WebSocketContext } from '@/components/Ws/WsContext'

import chatAPI from '@/api/chatAPI'

import ChatEditor from './ChatEditor'
import useChatName from './useChatName'
import useMessageMapping from './useMessageMapping'

function ChatPage({ user }) {
    const { id } = useParams()

    const [chat, setChat] = useState({})
    const [users, setUsers] = useState([])

    const [chatStatus, chatStatusActions] = useStatus()
    const [userStatus, userStatusActions] = useStatus()

    const [isBadRequest, setBadRequest] = useState(false)
    const [isUnauthorized, setUnauthorized] = useState(false)
    const [isNotFound, setNotFound] = useState(false)

    const navigate = useNavigate()

    const onOpenChatEditor = useCallback(() => navigate(`/chats/${id}/editor`), [navigate, id])
    const onCloseChatEditor = useCallback(() => navigate(`/chats/${id}`), [navigate, id])
    const onDeleteChat = useCallback(() => window.location.reload(), [])

    const initCallback = useCallback(done => {
        const controller = new AbortController()

        setUnauthorized(false)

        chatAPI.getChat(id).then(res => res.json())
            .then(chat => { setChat(chat); chatStatusActions.setReady() })
            .catch(err => {
                setBadRequest(err.status === 400)
                setUnauthorized(err.status === 401)
                setNotFound(err.status === 404)
                chatStatusActions.setError()
            })
        chatAPI.getChatUsers(id).then(res => res.json())
            .then(users => { setUsers(users); userStatusActions.setReady() })
            .catch(userStatusActions.setError)

        done()

        return () => controller?.abort()
    }, [id, chatStatusActions, userStatusActions])
    useInit(initCallback)

    const fullChat = useChatName(user, users, chat)
    const messageMapping = useMessageMapping(chat.isGroup, user, users)

    const getMessages = useCallback(cur => chatAPI.getMessages(id, cur).then(res => res.json()), [id])
    const sendMessage = useCallback(message => chatAPI.sendMessage(id, message).then(res => res.json()), [id])
    const updateMessage = useCallback(message => chatAPI.updateMessage(id, message), [id])
    const deleteMessage = useCallback(message => chatAPI.deleteMessage(id, message.id), [id])

    /* get messages async and create ws events handlers */
    const [subscribe,] = useContext(WebSocketContext)

    const onDeleteChatSubscription = callback => subscribe(channelTypes.deleteChat(id), callback)
    const onCreateMessageSubscription = callback => subscribe(channelTypes.createMessageInChat(id), callback)
    const onUpdateSubscription = callback => subscribe(channelTypes.updatedMessageInChat(id), callback)
    const onDeleteMessageSubscription = callback => subscribe(channelTypes.deleteMessageInChat(id), callback)

    return <div className="d-flex flex-column flex-grow-1 align-self-stretch mt-3 gap-5">
        <Routes>
            <Route path='/editor' element={<ChatEditor id={id} user={user} chat={chat} setChat={setChat} users={users} areUsersLoading={userStatus.isLoading} setUsers={setUsers} close={onCloseChatEditor} />} />
            <Route index element={
                <>
                    <Chat chat={fullChat} chatStatus={chatStatus} isBadRequest={isBadRequest} isUnauthorized={isUnauthorized} isNotFound={isNotFound}
                        onOpenChatEditor={onOpenChatEditor}
                        onChatDelete={onDeleteChat}
                        onDeleteChatSubscription={onDeleteChatSubscription} />
                    {messageMapping ? <MessagesContainer userId={user.id} isGroup={chat.isGroup} messageMapping={messageMapping}
                        onCreateMessageSubscription={onCreateMessageSubscription}
                        onUpdateMessageSubscription={onUpdateSubscription}
                        onDeleteMessageSubscription={onDeleteMessageSubscription}
                        getMessages={getMessages}
                        sendMessage={sendMessage}
                        updateMessage={updateMessage}
                        deleteMessage={deleteMessage}
                    /> : <SkeletonMessages />}
                </>}
            />
        </Routes>
    </div>
}

export default ChatPage
