import { useCallback, useMemo, useState } from 'react'
import { ChevronRight, ThreeDots, ThreeDotsVertical } from 'react-bootstrap-icons'

import { Button, GhostButton } from '@/components/Commons/Buttons'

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

function ShowMoreLayout({ children }) {
    const [isExpanded, setExpanded] = useState(false)

    return <div className='d-flex flex-row align-items-center gap-1'>
        <div className='d-flex flex-row align-items-center gap-1' style={{ visibility: isExpanded ? 'visible' : 'hidden', transition: 'none' }}>{children}</div>
        <GhostButton aria-label={`${isExpanded ? 'Collapse' : 'Expand'} options`} onClick={() => setExpanded(p => !p)}>
            {isExpanded
                ? <ChevronRight className="fs-80" />
                : <ThreeDots className="fs-80" />}
        </GhostButton>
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

export { MoreOptions, OptionsLayout, ShowMoreLayout, StatusLayout }
