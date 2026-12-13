
import { ChevronDown } from 'react-bootstrap-icons'

import './Accordion.css'

function AccordionTitle({ children }) {
    return <h5 className="fore-2 mb-0">{children}</h5>
}

function Accordion({ title, description, children, footer, defaultOpen = false, icon: Icon }) {
    return <details className="accordion" open={defaultOpen}>
        <summary className="accordion-header">
            <div className="d-flex align-items-center gap-4 flex-grow-1">
                {Icon && <Icon className="accordion-icon fore-2" />}
                <div className="d-flex flex-column flex-grow-1 gap-2">
                    <AccordionTitle>{title}</AccordionTitle>
                    {description && <p className="fore-1 m-0 accordion-description">{description}</p>}
                </div>
            </div>
            <ChevronDown className="accordion-chevron fore-1" />
        </summary>
        <div className="accordion-content">
            {children}
            {footer && <p className="fore-1 m-0 accordion-footer">{footer}</p>}
        </div>
    </details>
}

export { Accordion }
