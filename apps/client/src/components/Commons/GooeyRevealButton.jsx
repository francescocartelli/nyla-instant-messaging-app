import { Children, useMemo, useState } from 'react'
import { ThreeDots, X } from 'react-bootstrap-icons'

import { GhostButton } from './Buttons'

import './GooeyRevealButton.css'

export function GooeyRevealButton({ children, radius = 1, unit='rem', delay = 100 }) {
    const [isExpanded, setExpanded] = useState(false)

    const items = Children.toArray(children)

    const angleStep = useMemo(() => {
        if (!items || isNaN(items.length)) return 0
        
        return Math.PI / Math.max(items.length - 1, 1)
    }, [items])

    return <div className="radial-menu">
        {items.map((child, i) => {
            const angle = Math.PI + (angleStep * i)

            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius

            return <div key={i} className={`radial-item ${isExpanded ? 'visible' : ''}`}
                style={{
                    '--x': `${x}${unit}`,
                    '--y': `${y}${unit}`,
                    '--delay': `${i * delay}ms`,
                }}>
                {child}
            </div>
        })}
        <GhostButton className="radial-trigger"
            aria-label={`${isExpanded ? 'Collapse' : 'Expand'} options`}
            aria-expanded={isExpanded}
            onClick={() => setExpanded(p => !p)}>
            {isExpanded
                ? <X className="fs-90"  />
                : <ThreeDots className="fs-90" />}
        </GhostButton>
    </div>
}
