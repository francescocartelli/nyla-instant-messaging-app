import { SkeletonMessageCard } from "./MessageCard"

const skeletonMessages = [
    { content: 90, isFromOther: true, hideBottom: true },
    { content: 65, isFromOther: true, hideTop: true, isTimeVisible: true },
    { content: 60 },
    { content: 30, hideTop: true },
    { content: 60, isFromOther: true },
    { content: 60 },
    { content: 90 },
    { content: 30, hideTop: true },
    { content: 60, isFromOther: true },
    { content: 30, isFromOther: true, hideTop: true },
    { content: 60 },
    { content: 90, isFromOther: true },
    { content: 60, hideBottom: true },
    { content: 60, hideTop: true },
    { content: 90, isFromOther: true },
    { content: 30, isFromOther: true, hideTop: true },
    { content: 60, hideBottom: true },
    { content: 60, hideTop: true },
]

export default function SkeletonMessages() {
    return <>
        {skeletonMessages.map((message, index) => (
            <SkeletonMessageCard
                key={index}
                message={{
                    ...message,
                    content: "_".repeat(message.content),
                }}
            />
        ))}
    </>
}