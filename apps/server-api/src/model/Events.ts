import { v4 as uuidv4 } from 'uuid'

export type EventType =
    'message.created' |
    'message.updated' |
    'message.deleted' |
    'chat.deleted'

export type WSEvent<Payload> = {
    id: string
    event: EventType
    timestamp: string
    payload: Payload
}

export const createWSEvent = <Payload>(event: EventType, payload: Payload) => ({
    id: uuidv4(),
    event,
    timestamp: new Date().toISOString(),
    payload
})