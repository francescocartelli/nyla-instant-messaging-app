import { useState } from 'react'
import { Person, PersonXFill, Search, XCircleFill } from 'react-bootstrap-icons'

import { ErrorAlert } from '@/components/Commons/Alerts'
import { Button, GhostButton } from '@/components/Commons/Buttons'
import { Text } from '@/components/Commons/Inputs'
import { StatusLayout } from '@/components/Commons/Layout'

import { useDebounce, useRange, useStatus } from '@/hooks'

import './Users.css'

function EmptyUserList() {
    return <div className="card-1 d-flex flex-row justify-content-center align-items-center gap-2">
        <Person className="size-2 fore-2" />
        <p className="m-0 text-center fore-2"><i>Users in chat will appear here...</i></p>
    </div>
}

function EmptyRow() {
    return <div className="user-card empty">
        <div className="crd-icon-30" style={{ opacity: 0 }}>_</div>
    </div>
}

function UserCard({ user, badges, children }) {
    return <div className="user-card">
        <div className="user-card-icon">{user.username.substring(0, 2)}</div>
        <div className="d-flex flex-column">
            <span className="fs-110 fw-500">{user.username}</span>
            <span className="fore-2 fs-80"><i>{user.bio}</i></span>
        </div>
        {badges && badges}
        {children}
    </div>
}

function UserCardSkeleton() {
    return <div className="user-card w-100">
        <div className="crd-icon-30 fore-2 skeleton">_</div>
        <div className="d-flex flex-column gap-1 flex-grow-1">
            <span className="skeleton skeleton-text-precise">________________</span>
            <span className="skeleton skeleton-text-precise">________________________________</span>
        </div>
        <span className='skeleton skeleton-icon-squared-2'>_</span>
    </div>
}

function UserCardSkeletons({ nItems }) {
    const items = useRange(nItems)
    return items.map((_, i) => <UserCardSkeleton key={i} />)
}

function UserList({ users, status, onEmpty, length, onRenderItem, ...props }) {
    const emptyRows = useRange(length, users.length)

    return <div className="d-flex card-2 flex-column overflow-hidden p-0 users-list"{...props}>
        <StatusLayout status={status}
            loading={<UserCardSkeletons nItems={length} />}
            ready={<>
                {users.length < 1 && <div className='card-1 no-user-card'>{onEmpty}</div>}
                {users.map(u => onRenderItem(u))}
                {emptyRows.map((i) => <EmptyRow key={i} />)}
            </>}
            error={<div className="d-flex flex-grow-1 align-items-center justify-content-center m-2"><ErrorAlert /></div>}
        />
    </div>
}

function UsersSearchInput({ value, onChange, onSearch, onLoading, onReady, onError, debounceDelay = 1000 }) {
    const [onDebouncePlay, onDebounceStop] = useDebounce((v) => {
        onSearch(v)
            .then(res => res.json())
            .then(u => onReady(u))
            .catch(err => onError(err))
    }, debounceDelay)

    const onChangeValue = (ev) => {
        const value = ev.target.value
        onChange(value)
        if (value === "") {
            onReady([]); onDebounceStop()
        } else { onLoading(); onDebouncePlay(value) }
    }

    return <div className="d-flex flex-row gap-2" >
        <Text title="User search:" autoComplete="new-password" value={value} placeholder="Search by username..." onChange={onChangeValue}
            left={<Search className="size-1 fore-2" />}
            right={value === ""
                ? <></>
                : <GhostButton aria-label='Clear searched user value' onClick={() => onChangeValue({ target: { value: "" } })}>
                    <XCircleFill />
                </GhostButton>} />
    </div>
}

function UsersSearchList({ onSearch, onRenderItem = () => { }, userListProps }) {
    const [users, setUsers] = useState([])
    const [userSearch, setUserSearch] = useState("")

    const [userSearchStatus, userSearchStatusActions] = useStatus({ isReady: true })

    return <div className="d-flex flex-column gap-3 flex-grow-1">
        <UsersSearchInput onSearch={onSearch} value={userSearch} onChange={setUserSearch}
            onLoading={() => userSearchStatusActions.setLoading()}
            onReady={(u) => { setUsers(u); userSearchStatusActions.setReady() }}
            onError={(err) => { console.log(err); userSearchStatusActions.setError() }} />
        <UserList users={users} status={userSearchStatus}
            onRenderItem={onRenderItem}
            onEmpty={userSearch === "" ? <div className="d-flex flex-row justify-content-center align-items-center gap-2">
                <Person className="size-2 fore-2" />
                <p className="fore-2"><i>Mathing users will appear here...</i></p>
            </div> :
                <div className="d-flex flex-row justify-content-center align-items-center gap-2">
                    <PersonXFill className="size-2 fore-2" />
                    <p className="m-0 text-center text-center fore-2"><i>No users found...</i></p>
                </div>
            } {...userListProps} />
    </div>
}

function UsersManager({ isAdmin, renderUserInSearch, renderUserInChat, users, onSearch }) {
    const [isSearchVisible, setSearchVisible] = useState(false)

    return <div className='d-flex flex-column align-items-stretch gap-3'>
        <div className="d-flex flex-row gap-2 card-1 align-items-center">
            <span className="fs-110 fw-500 flex-grow-1">Users in chat: {users?.length}</span>
            {isAdmin && <Button onClick={() => setSearchVisible(p => !p)}>{isSearchVisible ? "Show users" : "Add users"}</Button>}
        </div>
        {isSearchVisible ?
            <UsersSearchList onSearch={onSearch} onRenderItem={renderUserInSearch} userListProps={{
                style: { maxHeight: '22rem' },
                length: 6
            }} />
            : <UserList users={users} status={{ isReady: true }} onRenderItem={renderUserInChat} onEmpty={<EmptyUserList />}
                style={{ maxHeight: '22rem' }}
                length={6} />}
    </div>
}

export { UserCard, UserCardSkeleton, UserList, UsersManager, UsersSearchInput, UsersSearchList }

