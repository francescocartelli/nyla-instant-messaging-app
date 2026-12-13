import { useCallback, useMemo, useState } from 'react'
import { BugFill, Hourglass, PencilFill, Reply, TrashFill } from 'react-bootstrap-icons'

import { GhostButton } from '@/components/Commons/Buttons'
import { GooeyRevealButton } from '@/components/Commons/GooeyRevealButton'
import { RTViewer } from '@/components/SEditor'

import MessageEditor from './MessageEditor'

import './MessageCard.css'

const tenMinutesMillis = 10 * 60 * 1000

function DateLabel({ date }) {
    return <div className="d-flex align-items-center card-2 text-center align-self-center mt-3">
        <span className="fs-80 fore-2 pl-3 pr-3">{date}</span>
    </div>
}

function MessageTail({ fill, stroke, isFlipped, size = 20 }) {
    const scale = size / 20

    return <svg
        width={size}
        height={size}
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
        style={{
            position: 'absolute',
            bottom: -1 * scale,
            left: isFlipped ? -size : 'auto',
            right: isFlipped ? 'auto' : -size,
            transform: isFlipped ? 'scaleX(-1)' : 'scaleX(1)',
        }}>
        <path d="M 0 0 C 0 11, 9 20, 20 20 L 0 20 Z" fill={fill} />
        <path d="M 0 0 C 0 11, 9 20, 20 20"
            fill="none"
            stroke={stroke}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            transform="translate(0.5, 0.5)" />
        <path d="M 14 20 L 0 20"
            fill="none"
            stroke={stroke}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            transform="translate(0, -0.5)" />
    </svg>
}

function RepliedToCard({ id, senderUsername, content, createdAtTime, isRichText }) {
    return <div className={`d-flex flex-column card-1 message-card break-word align-self-start mb-2`}>
        <span className="fore-2 fs-80 fw-600" >{senderUsername}</span>
        {isRichText ?
            <RTViewer key={id} value={content} /> :
            <p className="m-0 text-wrap">{content}</p>}
        <span className="d-flex flex-row gap-2 align-items-center fs-70 flex-grow-1">
            <span className="fore-2 flex-grow-1">{createdAtTime}</span>
        </span>
    </div>
}

export function MessageCard({ message, onUpdate, onDelete, onReplyTo }) {
    const [isEdit, setEdit] = useState(false)

    const onUpdateContent = useCallback(content => {
        onUpdate({ ...message, content })
            .then(() => setEdit(false))
            .catch(() => setEdit(false))
    }, [message])

    const threshold = useMemo(() => (new Date(message.createdAt).getTime()) + tenMinutesMillis, [message.createdAt])
    const isVisible = Date.now() < threshold

    const cardClassname = "d-flex flex-column min-w-100 message-card break-word"
        + (message.isFromOther ? " align-self-start" : " align-self-end")
        + (message.hideTop ? "" : " mt-3 message-card-top-rounded")
        + (message.hideBottom ? "" : " message-card-bottom-rounded")

    return <>
        {message.isDateVisible && <DateLabel date={message.createdAtDate} />}
        <div className={cardClassname} style={{ width: isEdit ? '100%' : 'auto' }}>
            {message.repliedTo && <>
                <i className="fore-2 fs-80 mb-2">replied to</i>
                <RepliedToCard {...message.repliedTo} />
            </>}
            {message.isSenderVisible && !message.isDeleted && <span className="fore-2 fs-80 fw-600">{message.senderUsername}</span>}
            {message.content && <>
                {isEdit ?
                    <div className="d-flex flex-row gap-3 align-items-center">
                        <MessageEditor initial={message.content} onSendMessage={onUpdateContent} isDisabled={message.isPending} />
                    </div> : <>
                        {message.isRichText ?
                            <RTViewer key={message.updatedAt || ''} value={message.content} /> :
                            <p className="m-0 text-wrap">{message.content}</p>}
                    </>}
            </>}
            {message.isDeleted
                ? <i className="fore-2">message deleted...</i>
                : <div className="d-flex flex-row gap-3 align-items-center">
                    <span className="d-flex flex-row gap-2 align-items-center fs-70 flex-grow-1">
                        <span className="fore-2 flex-grow-1" style={{ visibility: message.isTimeVisible ? 'visible' : 'hidden' }}>{message.createdAtTime}</span>
                        {message.updatedAt && <span className="fore-2-neg message-card-tag">edited</span>}
                    </span>
                    {!message.isFromOther ? <>
                        {message.isError && <BugFill className="fore-2" />}
                        {message.isPending && <Hourglass className="fore-2" />}
                        {!message.isPending && !message.isError && !isEdit && <GooeyRevealButton radius={1.5}>
                            {isVisible && <GhostButton onClick={() => setEdit(true)}>
                                <PencilFill className='fs-90'/>
                            </GhostButton>}
                            <GhostButton onClick={onDelete}>
                                <TrashFill className='fs-90'/>
                            </GhostButton>
                            <GhostButton onClick={() => onReplyTo(message)}>
                                <Reply className='fs-90'/>
                            </GhostButton>
                        </GooeyRevealButton>}
                    </> : <GooeyRevealButton>
                        <GhostButton onClick={() => onReplyTo(message)} >
                            <Reply className='fs-90'/>
                        </GhostButton>
                    </GooeyRevealButton>}
                    {!message.hideBottom && <MessageTail isFlipped={message.isFromOther}
                        fill="var(--color-surface)"
                        stroke="var(--color-border-subtle)" />}
                </div>}
        </div>
    </>
}

export function SkeletonMessageCard({ message }) {
    const cardClassname = "d-flex flex-column min-w-100 message-card break-word gap-3"
        + (message.isFromOther ? " align-self-start" : " align-self-end")
        + (message.hideTop ? "" : " mt-3 message-card-top-rounded")
        + (message.hideBottom ? "" : " message-card-bottom-rounded")

    return <div className={cardClassname}>
        <p className="m-0 text-wrap skeleton skeleton-text">{message.content}</p>
        <div className="d-flex flex-row gap-2 justify-content-between">
            <span className="fore-2 fs-70 pl-3 skeleton skeleton-text" style={{ visibility: message.isTimeVisible ? 'visible' : 'hidden' }}>______</span>
            <span className="fore-2 fs-70 pl-3 skeleton skeleton-text">______</span>
        </div>
        {!message.hideBottom && <MessageTail isFlipped={message.isFromOther}
            fill="var(--color-surface)"
            stroke="var(--color-border-subtle)" />}
    </div>
}
