import { ChevronRight, ClockHistory, PeopleFill } from 'react-bootstrap-icons'

import { LinkGhostButton } from '@/components/Commons/Buttons'
import { PeopleChat, PersonChat } from '@/components/Icons'

import './ChatCard.css'

export function ChatCard({ chat, relativeDateTime }) {
    return <div className="chat-card">
        <div className="crd-icon-30">{chat.isGroup ? <PeopleChat className="size-2" /> : <PersonChat className="size-2" />}</div>
        <div className="d-flex flex-column flex-grow-1 oveflow-hidden ellipsis gap-2">
            <span className="fs-110">{chat.name}</span>
            <div className="chat-card-subtitle-row">
                <span className="chat-card-subtitle fore-2 gap-3"><ClockHistory className="size-1 fore-2" /> <i>Last activity <b>{relativeDateTime}</b> ago</i></span>
                {chat.isGroup && <span className="chat-card-subtitle fore-2 gap-3"><PeopleFill className="size-1 fore-2" /> <i><b>{chat.nUsers}</b> users</i></span>}
            </div>
        </div>
        <LinkGhostButton to={`/chats/${chat.id}`} aria-label={`Open "${chat.name}" chat`}><ChevronRight className="size-1" /></LinkGhostButton>
    </div>
}

export function ChatCardSketeleton() {
    return <div className="row-center card-1 gap-5" style={{ opacity: 0.5 }}>
        <div className="skeleton skeleton-icon-round-3">_</div>
        <div className="d-flex flex-column flex-grow-1 gap-3">
            <span className="skeleton skeleton-text fs-110">_</span>
            <div className="d-flex flex-row align-items-center gap-3 fs-80">
                <span className="skeleton skeleton-text">_</span>
                <span className="skeleton skeleton-text">_</span>
            </div>
        </div>
        <div className="skeleton skeleton-icon-squared-2">_</div>
    </div>
}