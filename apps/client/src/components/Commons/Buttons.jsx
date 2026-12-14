import { Link } from 'react-router-dom'

import './Buttons.css'

function Button({className, active, children, ...props }) {
    return <button className={`button-wrap${active ? ' active' : ''}${className ? ` ${className}` : ""}`} {...props}>
        {children}
    </button>
}

function GhostButton({className, children, ...props }) {
    return <button className={`ghost-button ${className ? className : ""}`} {...props}>
        {children}
    </button>
}

function LinkButton({ disabled, to = '#', className, children }) {
    return <Link className={`button-wrap ${className ? className : ""} ${disabled ? "disabled" : ''}`} to={to}>
        {children}
    </Link>
}

function LinkGhostButton({ disabled, to = '#', className, children }) {
    return <Link className={`ghost-button ${className ? className : ""} ${disabled ? "disabled" : ''}`} to={to}>
        {children}
    </Link>
}

export { Button, GhostButton, LinkButton, LinkGhostButton }