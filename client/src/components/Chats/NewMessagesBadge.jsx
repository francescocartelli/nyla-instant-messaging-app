import { useMemo } from 'react'
import { ArrowDown } from 'react-bootstrap-icons'

import { Button } from '@/components/Commons/Buttons'

import './NewMessagesBadge.css'

export default function NewMessagesBadge({ onClick, count }) {
    const formattedCount = useMemo(() => count > 99 ? "99+" : count, [count])

    return <Button onClick={onClick} className="box-glow" style={{
        position: 'absolute',
        top: "-4rem",
        right: "0.5rem"
    }}>
        <ArrowDown className="fore-2 size-1" />
        <div className="badge" style={{
            position: 'absolute',
            top: "-0.8rem",
            left: "-0.8rem"
        }}>
            <span className="fs-70">{formattedCount}</span>
        </div>
    </Button>
}
