
import { useState, useRef, useEffect, useMemo, useCallback } from "react"
import { ChevronDown } from "react-bootstrap-icons"

import './Dropdown.css'

export default function Dropdown({ label, options = [], value, onChange, disabled = false, ...props }) {
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!dropdownRef.current?.contains(event.target)) setOpen(false)
        }

        const handleEscape = (event) => {
            if (event.key === "Escape") setOpen(false)
        }

        document.addEventListener("mousedown", handleClickOutside)
        document.addEventListener("keydown", handleEscape)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
            document.removeEventListener("keydown", handleEscape)
        }
    }, [])

    const selectedOption = useMemo(() => options.find(option => option.value === value), [options, value])

    const onClick = useCallback(option => {
        onChange(option.value)
        setOpen(false)
    }, [onChange])

    return <div className="dropdown" ref={dropdownRef}>
        <button type="button" className="dropdown-toggle" aria-haspopup="listbox" aria-expanded={open} disabled={disabled} onClick={() => setOpen(p => !p)} {...props}>
            <span className="button-text">{selectedOption?.label ?? label}</span>
            <ChevronDown className={open ? "dropdown-icon open" : "dropdown-icon"} />
        </button>
        {open && <div className="dropdown-menu" role="listbox">
            {options.map(option => (
                <button key={option.value} type="button" role="option" aria-selected={option.value === value} disabled={option.disabled} onClick={() => onClick(option)}
                    className={`dropdown-item ${option.value === value ? "active" : ""}`}>
                    {option.label}
                </button>
            ))}
        </div>}
    </div>
}
