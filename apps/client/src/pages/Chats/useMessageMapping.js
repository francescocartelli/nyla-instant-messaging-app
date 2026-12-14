import { useMemo } from 'react'
import dayjs from 'dayjs'
import { v4 as uuidv4 } from 'uuid'

const getDateAndTime = datetime => {
    const dt = dayjs(datetime)

    const date = dt.format('YYYY/MM/DD')
    const time = dt.format('HH:mm')

    return [date, time]
}

const mapRepliedTo = (repliedTo, usersMap) => {
    const [createdAtDate, createdAtTime] = getDateAndTime(repliedTo.createdAt)

    return {
        id: repliedTo.id,
        content: repliedTo.content,
        idSender: repliedTo.idSender,
        senderUsername: usersMap[repliedTo.idSender] || "<deleted>",
        isRichText: typeof repliedTo.content !== 'string',
        createdAtTime
    }
}

const createMessageMapping = (isGroup, user, usersMap) => ({
    id,
    idChat,
    content,
    idSender,
    repliedTo,
    createdAt,
    updatedAt,
    deletedAt,
    isPending = false,
    isError = false
} = {}, prev, next) => {
    const [createdAtDate, createdAtTime] = getDateAndTime(createdAt)
    const _idSender = idSender?.toString()
    const isFromOther = user.id?.toString() !== _idSender
    const isDateVisible = !prev || prev.createdAtDate !== createdAtDate
    const hasTimeChanged = !next || getDateAndTime(next?.createdAt)[1] !== createdAtTime
    const isSenderChanged = !prev || prev.idSender !== _idSender
    const isNextSenderChanged = !next || next.idSender?.toString() !== _idSender
    const isNextDateChanged = !next || getDateAndTime(next?.createdAt)[0] !== createdAtDate
    const isDeleted = Boolean(deletedAt)

    const hideTop = !isSenderChanged && !isDateVisible
    const hideBottom = !isNextSenderChanged && !isNextDateChanged

    const isTimeVisible = hasTimeChanged || !hideBottom

    return {
        id: id || uuidv4(),
        idChat,
        content,
        isGroup,
        idSender: _idSender,
        senderUsername: usersMap[_idSender] || "<deleted>",
        isRichText: typeof content !== 'string',
        isFromOther,
        isDateVisible,
        isTimeVisible,
        isSenderVisible: isGroup && isFromOther && isSenderChanged,
        ...(repliedTo ? { repliedTo: mapRepliedTo(repliedTo, usersMap) } : {}),
        hideTop,
        hideBottom,
        createdAt,
        createdAtDate,
        createdAtTime,
        updatedAt,
        deletedAt,
        isPending,
        isError,
        isDeleted
    }
}

function useMessageMapping(isGroup, user, users) {
    const messageMapping = useMemo(() => {
        const usersMap = Object.fromEntries(users.map(({ id, username }) => [id.toString(), username]))
        const hasAny = Object.keys(usersMap).length > 0

        return hasAny ? createMessageMapping(isGroup, user, usersMap) : null
    }, [isGroup, user, users])

    return messageMapping
}

export default useMessageMapping