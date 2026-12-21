import { useEffect } from 'react'
import { KeyFill, QuestionCircle, ThreeDotsVertical } from 'react-bootstrap-icons'

import { Button } from '@/components/Commons/Buttons'
import { StatusLayout } from '@/components/Commons/Layout'
import { PeopleChat, PersonChat } from '@/components/Icons'

import './Chat.css'

function ChatAlert({ icon, title, subtitle }) {
    return <>
        {icon}
        <div className='d-flex flex-column flex-grow-1'>
            <span className='fs-110 fw-500'>{title}</span>
            <span className='fs-80 fore-2'>{subtitle}</span>
        </div>
    </>
}

function Chat({ chat, chatStatus, isBadRequest, isUnauthorized, isNotFound, onOpenChatEditor, onChatDelete, onDeleteChatSubscription }) {
    useEffect(() => {
        const unsubDeleteChat = onDeleteChatSubscription(onChatDelete)
        return unsubDeleteChat
    }, [onDeleteChatSubscription, onChatDelete])

    return <div className="chat-header d-flex flex-row align-items-center gap-3" style={{ position: 'sticky', top: '5rem', zIndex: 100 }}>
        <StatusLayout status={chatStatus}
            loading={<>
                <div className="skeleton skeleton-icon-round-2"></div>
                <div className="d-flex flex-column flex-grow-1 gap-2">
                    <span className="fs-110 skeleton skeleton-text">_</span>
                    <span className="fs-80 skeleton skeleton-text">_</span>
                </div>
            </>}
            ready={<>
                {chat.isGroup ? <PeopleChat className="size-2" /> : <PersonChat className="size-2" />}
                <div className="d-flex flex-column flex-grow-1">
                    <span className="fs-110 fw-500 gap-3">{chat.chatName}</span>
                    {chat.isGroup && <span className="fs-80 fore-2">{`${chat.nUsers} users`}</span>}
                </div>
                <Button className="circle" onClick={onOpenChatEditor}><ThreeDotsVertical className="size-1" /></Button></>}
            error={isBadRequest
                ? <ChatAlert
                    icon={<QuestionCircle className="size-2 fore-2" />}
                    title="Invalid chat link"
                    subtitle="The link may be invalid or malformed. Please check it and try again." />
                : isUnauthorized
                    ? <ChatAlert
                        icon={<KeyFill className="size-2 fore-2" />}
                        title="Access restricted"
                        subtitle="You don't have permission to access this chat." />
                    : isNotFound
                        ? <ChatAlert
                            icon={<QuestionCircle className="size-2 fore-2" />}
                            title="Chat not found"
                            subtitle="This chat may have been deleted or the link may be invalid." />
                        : <ChatAlert
                            icon={<QuestionCircle className="size-2 fore-2" />}
                            title="Unable to load chat"
                            subtitle="Something went wrong while loading this chat. Please try again later."
                        />} />
    </div>
}

export default Chat