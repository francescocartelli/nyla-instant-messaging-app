import { useCallback, useMemo, useState } from 'react'
import { ChevronDoubleLeft, ChevronDoubleRight, ChevronLeft, ChevronRight, ThreeDots, ThreeDotsVertical } from 'react-bootstrap-icons'

import { Button, GhostButton } from '@/components/Commons/Buttons'

import './Layout.css'

function Tab({ onClick = () => { }, isActive = true, children = <></>, disabled, ...props }) {
    return <button className={`tab ${isActive ? 'active' : ''}`} onClick={() => onClick()} disabled={disabled} {...props}>
        {children}
    </button>
}

function TabsLayout({ children }) {
    const [selected, setSelected] = useState(0)

    return <>
        <div className='tabs-layout card-1 p-0'>
            {children.map((child, i) => <Tab key={i}
                onClick={() => setSelected(i)}
                isActive={i === selected}>
                {child.props.title}
            </Tab>)}
        </div>
        {children[selected].props.children}
    </>
}

function StatusLayout({ status: { isLoading, isReady, isError }, loading = <></>, ready = <></>, error = <></> }) {
    if (isLoading) return loading
    else if (isReady) return ready
    else if (isError) return error
    else return <></>
}

function OptionsLayout({ option, options }) {
    const displayed = options[option] || <></>

    return displayed
}

function PagesControl({ page, nPages, onChangePage = () => { }, disabled = false }) {
    const onClick = (page) => { if (!disabled) onChangePage(page) }

    return <div className='pages-control align-items-center card-2 p-2 gap-2'>
        <GhostButton aria-label='Go to first page' onClick={() => onClick(1)} disabled={page < 2}>
            <ChevronDoubleLeft />
        </GhostButton>
        <GhostButton aria-label='Go to previous page' onClick={() => onClick(page - 1)} disabled={page < 2}>
            <ChevronLeft />
        </GhostButton>
        <span aria-current="page" className='pl-2 pr-2'>{page}</span>
        <GhostButton aria-label='Go to next page' onClick={() => onClick(page + 1)} disabled={page >= nPages}>
            <ChevronRight />
        </GhostButton>
        <GhostButton aria-label='Go to last page' onClick={() => onClick(nPages)} disabled={page >= nPages}>
            <ChevronDoubleRight />
        </GhostButton>
    </div>
}

function ShowMoreLayout({ children }) {
    const [isExpanded, setExpanded] = useState(false)

    return <div className='d-flex flex-row align-items-center gap-1'>
        {isExpanded ? <>
            {children}
            <GhostButton aria-label='Collapse options' onClick={() => setExpanded(false)}>
                <ChevronRight className="fs-80" />
            </GhostButton>
        </> : <GhostButton aria-label='Expand options' onClick={() => setExpanded(true)}>
            <ThreeDots className="fs-80" />
        </GhostButton>}
    </div>
}

function MoreOptions({ buttons }) {
    const [isExpanded, setExpanded] = useState(false)
    const toggleExpansion = useCallback(() => setExpanded(p => !p), [])

    const requireExpanded = useMemo(() => buttons.length > 1, [buttons])
    const isVisible = useMemo(() => !requireExpanded || isExpanded, [requireExpanded, isExpanded])

    return <div className='d-flex flex-row gap-1 align-items-center'>
        {isVisible && buttons}
        {requireExpanded && <Button onClick={toggleExpansion}>
            {isExpanded ? <ChevronRight className="fore-2 size-1" /> : <ThreeDotsVertical className="fore-2 size-1" />}
        </Button>}
    </div>
}

export { MoreOptions, OptionsLayout, PagesControl, ShowMoreLayout, StatusLayout, Tab, TabsLayout }
