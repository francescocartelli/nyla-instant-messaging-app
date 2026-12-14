import { useState } from 'react'

import './TabsLayout.css'

export function Tab({ onClick = () => { }, isActive = true, children = <></>, disabled, ...props }) {
    return <button className={`tab ${isActive ? 'active' : ''}`} onClick={() => onClick()} disabled={disabled}
        tabIndex={disabled ? -1 : 0} {...props}>
        {children}
    </button>
}

export function TabsLayout({ children }) {
    const [selected, setSelected] = useState(0)

    return <>
        <div className="tabs-layout card-1 p-0" role="tablist"
            style={{
                '--indicator-width': `${100 / children.length}%`,
                '--indicator-offset': `${selected * 100}%`
            }}>
            <div className="tabs-indicator" />
            {children.map((child, i) => (
                <Tab key={i} onClick={() => setSelected(i)} isActive={i === selected}
                    role="tab" aria-selected={i === selected} tabIndex={0}>
                    {child.props.title}
                </Tab>))}
        </div>
        {children[selected]?.props.children}
    </>
}