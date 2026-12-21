import { publish } from "../config/mq.ts"
import { deleteChatPayload } from "../model/Chat.ts"

import { createWSEvent, EventType } from "../model/Events.ts"
import { createMessagePayload, deleteMessagePayload, updateMessagePayload } from "../model/Message.ts"

type Recipient = string

const encode = JSON.stringify

const createMessageBroadcast = (encoded: string) => (recipient: Recipient) => publish(`user:${recipient}`, encoded)
const broadcastMessage = <T>(recipients: Array<Recipient>, decoded: T) => Promise.all(recipients.map(createMessageBroadcast(encode(decoded))))

const createWSEventOverMqService = <T>(eventType: EventType, createPayload: any) =>
    (recipients: Array<Recipient>, payload: T) =>
        broadcastMessage(
            recipients,
            createWSEvent(eventType, createPayload(payload))
        )

export const createMessageWSEvent = createWSEventOverMqService('message.created', createMessagePayload)
export const updateMessageWSEvent = createWSEventOverMqService('message.updated', updateMessagePayload)
export const deleteMessageWSEvent = createWSEventOverMqService('message.deleted', deleteMessagePayload)
export const deleteChatWSEvent = createWSEventOverMqService('chat.deleted', deleteChatPayload)