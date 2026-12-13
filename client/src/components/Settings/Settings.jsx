import { useState } from 'react'
import { Check2, Hourglass, Pencil, XCircle } from 'react-bootstrap-icons'

import { useStatus } from '@/hooks'

import { Button } from '@/components/Commons/Buttons'
import { StatusLayout } from '@/components/Commons/Layout'
import { Accordion } from '@/components/Commons/Accordion'

import './Settings.css'

function Title({ children }) {
    return <h2 className="fore-2 mb-0">{children}</h2>
}

function SettingSection(props) {
    return <Accordion {...props} />
}

function SettingSubmitWrapper({ value, setValue, isInvalid, onRenderSetting, onSubmit, onSuccess, onCancel, confirmDisabled, editDisabled }) {
    const [isEditing, setEditing] = useState(false)
    const [submitStatus, submitStatusActions] = useStatus({ isReady: true })

    const onSubmitClick = ev => {
        ev.preventDefault()
        setEditing(false)
        submitStatusActions.setLoading()
        onSubmit(value)
            .then(() => { submitStatusActions.setReady(); onSuccess(value) })
            .catch(err => { onCancelClick(); submitStatusActions.setError() })
    }

    const onCancelClick = () => {
        onCancel?.()
        setEditing(false)
    }

    const setting = onRenderSetting({
        value: value,
        onChange: ev => setValue(ev.target.value),
        disabled: !isEditing,
        isInvalid
    })

    const onEditClick = () => setEditing(true)

    return <form className="settings-form" onSubmit={onSubmitClick}>
        <div className="settings-input-wrapper">
            {setting}
        </div>
        <StatusLayout status={submitStatus}
            loading={<Button disabled><Hourglass className="fore-2 size-1" /></Button>}
            ready={isEditing ? <>
                <Button type="submit" aria-label="Confirm edit" disabled={isInvalid || confirmDisabled}><Check2 className="fore-2 size-1" /></Button>
                <Button type="button" aria-label="Cancel edit" onClick={onCancelClick}><XCircle className="fore-2 size-1" /></Button>
            </> : <Button type="button" aria-label="Edit" onClick={onEditClick} disabled={editDisabled}><Pencil className="fore-2 size-1" /></Button>}
        />
    </form>
}

export { SettingSection, SettingSubmitWrapper, Title }