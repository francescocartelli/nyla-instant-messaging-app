import { ObjectId } from "mongodb"

import { Block, Mark } from "../types/bodies/MessageCreate.ts"

export type Content = (Block | Mark)[]

export interface RepliedTo {
    id: ObjectId | string
    idSender: ObjectId | string
    content: Content
    createdAt: Date
}

export interface Message {
    id: ObjectId | string
    chat: ObjectId | string
    sender: ObjectId | string
    content?: Content | null
    repliedTo?: RepliedTo | null
    createdAt: Date
    updatedAt?: Date | null
    deletedAt?: Date | null
}

export type MessageDocument = Omit<Message, 'id'> & {
    _id?: ObjectId
}

export type PublicMessage = Omit<Message,
    'chat' |
    'sender'
> & {
    chat: string
    idChat: ObjectId
    sender: string
    idSender: ObjectId
}

export type Identifiable = Pick<Message, 'id'>

export type NewMessage = Pick<Message, 'chat' | 'sender' | 'content' | 'repliedTo'>

export type UpdateMessage = Pick<Message, 'content'>

export type MessagePayload = Pick<Message,
    'id' |
    'content'
> & {
    idChat: string,
    chat: string,
    chatName: string
    idSender: string
    senderUsername: string
    createdAt?: Date | null
    updatedAt?: Date | null
    deletedAt?: Date | null
}

type CreateMessageEventInput = Message & {
    chatName: string
    senderUsername: string
}

export const createMessagePayload = ({ id, sender, chat, content, chatName, senderUsername, repliedTo }: CreateMessageEventInput): MessagePayload => ({
    id,
    idChat: chat.toString(),
    chat: chat.toString(),
    chatName,
    idSender: sender.toString(),
    senderUsername,
    content,
    ...(repliedTo ? {
        repliedTo: {
            id: repliedTo.id.toString(),
            idSender: repliedTo.idSender.toString(),
            content: repliedTo.content,
            createdAt: repliedTo.createdAt
        }
    } : {})
})

export const updateMessagePayload = ({ id, sender, chat, content, chatName, senderUsername, createdAt, updatedAt }: CreateMessageEventInput): MessagePayload => ({
    id: id,
    idSender: sender.toString(),
    idChat: chat.toString(),
    chat: chat.toString(),
    chatName,
    senderUsername,
    content,
    createdAt,
    updatedAt
})

export const deleteMessagePayload = ({ id, sender, chat, content, chatName, senderUsername, deletedAt }: CreateMessageEventInput): MessagePayload => ({
    id: id,
    idSender: sender.toString(),
    idChat: chat.toString(),
    chat: chat.toString(),
    chatName: chatName,
    senderUsername: senderUsername,
    content,
    deletedAt
})