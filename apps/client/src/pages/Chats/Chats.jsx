import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowDownUp, Funnel, PlusCircleFill, SortNumericDown, SortNumericUp, XCircleFill } from 'react-bootstrap-icons'

import { useRelativeDateTime, useStatus } from '@/hooks'

import { Button, LinkButton } from '@/components/Commons/Buttons'
import Dropdown from '@/components/Commons/Dropdown'
import { OptionsLayout, StatusLayout } from '@/components/Commons/Layout'
import { InformationBox, SomethingWentWrong } from '@/components/Commons/Misc'
import { PagesControl } from '@/components/Commons/PagesControl'
import { PeopleChat, PersonChat } from '@/components/Icons'

import { ChatCard, ChatCardSketeleton } from '@/components/Chats/ChatCard'

import chatAPI from '@/api/chatAPI'

const chatsFilterDropdownOptions = [{
    value: null,
    label: 'All'
}, {
    value: true,
    label: 'Group'
}, {
    value: false,
    label: 'Direct'
}]

function ChatsPage() {
    const [chats, setChats] = useState([])
    const [chatsPage, setChatsPage] = useState(1)
    const [chatsNPages, setChatsNPages] = useState(0)
    const [isAsc, setAsc] = useState(false)
    const [isGroup, setGroup] = useState(null)
    const [selectedOption, setSelectedOption] = useState(null)

    const [chatsStatus, chatsStatusActions] = useStatus()

    const getRelative = useRelativeDateTime()

    useEffect(() => {
        const controller = new AbortController()
        chatsStatusActions.setLoading()
        chatAPI.getChatPersonal(chatsPage, isAsc, isGroup)
            .then(res => res.json())
            .then(({ page, nPages, chats }) => {
                chatsStatusActions.setReady()
                setChatsNPages(nPages)
                setChats([...chats])
            })
            .catch(err => chatsStatusActions.setError())

        return () => {
            controller?.abort()
            setChats([])
        }
    }, [chatsPage, chatsStatusActions, isAsc, isGroup])

    const toggleOptions = useCallback(option => setSelectedOption(selectedOption === option ? null : option), [selectedOption])

    const isGroupOption = useMemo(() => selectedOption === 'group', [selectedOption])
    const isOrderOption = useMemo(() => selectedOption === 'order', [selectedOption])
    const isFilterOption = useMemo(() => selectedOption === 'filter', [selectedOption])

    const onChatsFilterChange = useCallback(value => {
        setGroup(value)
        setChatsPage(1)
    }, [])



    return <div className="d-flex flex-column gap-5 mt-3 mb-2 align-self-stretch flex-grow-1">
        <div className="d-flex flex-column gap-5 align-self-stretch flex-grow-1" style={{ position: 'relative' }}>
            <div className="d-flex flex-row gap-3" style={{ position: 'sticky', top: '5rem', zIndex: 100 }}>
                <div className={`flex-row gap-3 ${selectedOption ? "hide-small" : "d-flex"}`}>
                    <Button active={isGroupOption} aria-label={`${isGroupOption ? 'Hide' : 'Show'} the create new chat options`} onClick={() => toggleOptions("group")}><PlusCircleFill className="size-1" /></Button>
                    <Button active={isOrderOption} aria-label={`${isOrderOption ? 'Hide' : 'Show'} the chats sorting options`} onClick={() => toggleOptions("order")} disabled={chats.length < 2}><ArrowDownUp className="size-1" /></Button>
                    <Button active={isFilterOption} aria-label={`${isFilterOption ? 'Hide' : 'Show'} the chats filtering options`} onClick={() => toggleOptions("filter")} disabled={chats.length < 2}><Funnel className="size-1" /></Button>
                </div>
                <div className="flex-grow-1"></div>
                <OptionsLayout option={selectedOption} options={{
                    group: <div className="d-flex flex-row gap-3">
                        <LinkButton aria-label='Create new direct chat' to="/people">Direct<PersonChat className="size-1" /></LinkButton>
                        <LinkButton aria-label='Create new group chat' to="/chats/new">Group<PeopleChat className="size-1" /></LinkButton>
                    </div>,
                    order: <div className="d-flex flex-row gap-3 align-items-center">
                        <span className="fore-2 text-nowrap"><i>Sorted by date: <b>{isAsc ? "ascending" : "descending"}</b></i></span>
                        <Button aria-label={`Sort in ${isAsc ? 'descending' : 'ascending'} order`} onClick={() => setAsc(p => !p)} disabled={chatsStatus.isLoading}>
                            {isAsc
                                ? <SortNumericUp className="size-1" />
                                : <SortNumericDown className="size-1" />}
                        </Button>
                    </div>,
                    filter: <div className="d-flex flex-row gap-3 align-items-center">
                        <span className="fore-2 text-nowrap"><i>Filtered chats:</i></span>
                        <div className="d-flex flex-row gap-3 align-items-center">
                            <Dropdown value={isGroup} options={chatsFilterDropdownOptions} onChange={onChatsFilterChange} disabled={chatsStatus.isLoading} style={{ minWidth: '7rem' }} />
                        </div>
                    </div>
                }} />
                {selectedOption && <Button aria-label='Close chats options' onClick={() => setSelectedOption(null)}><XCircleFill className="size-1" /></Button>}
            </div>
            <div className="d-flex flex-column gap-5 flex-grow-1">
                <StatusLayout status={chatsStatus}
                    loading={[...Array(10).keys()].map((i) => <ChatCardSketeleton key={`chat-skeleton-${i}`} />)}
                    ready={<>
                        {chats.length === 0 && <InformationBox title="Wow, such an empty!" subtitle="All the chats related to you will be shown here!" />}
                        {chats.map(chat => <ChatCard key={chat.id} chat={chat} relativeDateTime={getRelative(chat.updatedAt)} />)}
                    </>}
                    error={<SomethingWentWrong explanation="It is not possible to load your personal chats!" />}
                />
            </div>
        </div>
        <div className="align-self-center" style={{ position: 'sticky', bottom: '1rem', zIndex: 100 }}>
            <PagesControl page={chatsPage} nPages={chatsNPages} onChangePage={setChatsPage} disabled={!chatsStatus.isReady} />
        </div>
    </div>
}

export default ChatsPage
