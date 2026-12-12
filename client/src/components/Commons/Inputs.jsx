import { useCallback, useState } from 'react'
import { CheckCircle, ChevronUp, ExclamationCircle } from 'react-bootstrap-icons'

import { GhostButton } from '@/components/Commons/Buttons'

import './Inputs.css'

function Text({ left, right, className = "", ...props }) {
    const disabled = props.disabled || props.readOnly ? ' disabled' : ''

    return <div className={`input-wrap ${className} ${disabled}`}>
        {left}
        <input type={props.type ? props.type : "text"} {...props}></input>
        {right}
    </div>
}

function TextVal({ isInvalid, value, message, ...props }) {
    const [isMessageVisible, setMessageVisible] = useState(false)

    const applyVisibility = useCallback(() => setMessageVisible(value && isInvalid), [value, isInvalid])

    return <div className='text-val'>
        <Text onBlur={applyVisibility} onClick={applyVisibility} value={value} {...props}
            right={value && <>{isInvalid ?
                <ExclamationCircle onClick={applyVisibility} className='fore-danger size-1' /> :
                <CheckCircle className='fore-success size-1' />}</>} />
        {isInvalid && message && value && isMessageVisible && <div className='d-flex flex-row align-items-center card-1 message-wrapper'>
            <div className='d-flex flex-column flex-grow-1 message-wrapper-text'>{message}</div>
            <GhostButton aria-label='Hide suggestion' onClick={() => setMessageVisible(false)} >
                <ChevronUp />
            </GhostButton>
        </div>}
    </div>
}

export { Text, TextVal }