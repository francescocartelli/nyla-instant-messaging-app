import { useCallback, useMemo, useState } from 'react'
import { ChevronRight, ThreeDotsVertical } from 'react-bootstrap-icons'

import { Button } from '@/components/Commons/Buttons'

import './Layout.css'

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

function MoreOptions({ buttons }) {
    const [isExpanded, setExpanded] = useState(false)
    const toggleExpansion = useCallback(() => setExpanded(p => !p), [])

    const requireExpanded = useMemo(() => buttons.length > 1, [buttons])
    const isVisible = useMemo(() => !requireExpanded || isExpanded, [requireExpanded, isExpanded])

    return <div className='d-flex flex-row gap-2 align-items-center'>
        {isVisible && buttons}
        {requireExpanded && <Button onClick={toggleExpansion}>
            {isExpanded ? <ChevronRight className="fore-2 size-1" /> : <ThreeDotsVertical className="fore-2 size-1" />}
        </Button>}
    </div>
}

function FullPageContainer({ className, children, ...props }) {
    return <div className={`full-page-container${className ? ` ${className}` : ''}`} {...props}>
        {children}
    </div>
}

export { FullPageContainer, MoreOptions, OptionsLayout, StatusLayout }

