import { PersonX, Check2Circle, X, Hourglass } from 'react-bootstrap-icons'
import { Check2Square, ExclamationCircle } from 'react-bootstrap-icons'

import { Button } from '@/components/Commons/Buttons'

import { useDeleteAccount } from './useDeleteAccount'

const successMessage = {
    icon: <Check2Square className='fore-2' size='2em' />,
    title: 'Deletion successful',
    description: `The acount deletion is complete, you will be redirected to login.`
}

const errorMessage = {
    icon: <ExclamationCircle className='fore-2' size='2em' />,
    title: 'Something went wrong',
    description: 'The account deletion is not complete, please retry later.'
}

function DeleteAlert({ icon, title, description }) {
    return <div className='d-flex flex-row align-items-center gap-2'>
        {icon}
        <div className='d-flex flex-column'>
            <p className='m-0'><b>{title}</b></p>
            <span>{description}</span>
        </div>
    </div>
}

export function DeleteAccountContainer({ onDelete, onDeleteSuccessful, accountDeletionTime }) {
    const {
        isDeleting, setDeleting,
        isDeleteAccountDisabled, deleteStatus,
        message, deleteAccount
    } = useDeleteAccount(onDelete, onDeleteSuccessful, successMessage, errorMessage, accountDeletionTime)

    return <form className="d-flex flex-column gap-3">
        <div className="d-flex flex-row flex-wrap gap-3 align-items-center">
            <p className="fore-1 fs-100 m-0 flex-grow-1">
                Permanently remove your account and all associated resources.
                This action cannot be undone.
            </p>
            <Button disabled={isDeleting} onClick={() => setDeleting(true)}>
                Delete Account <PersonX className="fore-danger size-1" size="1.5em" />
            </Button>
        </div>
        {isDeleting && <>
            <div className="d-flex flex-column gap-2">
                <div className="d-flex flex-row align-items-center gap-2">
                    <ExclamationCircle className="fore-danger" size="1.5em" />
                    <b className="fore-1 fs-100 fw-600">
                        Confirm account deletion
                    </b>
                </div>
                <p className="fore-1 fs-90 mb-0">
                    This will permanently delete your account and all related resources.
                    Confirmation will unlock in {accountDeletionTime / 1000} seconds.
                </p>
                <b className="fore-1 fs-90 fw-600">
                    Are you sure you want to continue?
                </b>
            </div>
            <div className="d-flex flex-row w-100 gap-2">
                <Button className="flex-grow-1" disabled={!deleteStatus.isReady || isDeleteAccountDisabled} onClick={deleteAccount}>
                    Delete permanently <Check2Circle className="fore-danger" size="1.5em" />
                </Button>
                <Button className="flex-grow-1" disabled={!deleteStatus.isReady} onClick={() => setDeleting(false)}>
                    Cancel <X className="fore-2" size="1.5em" />
                </Button>
            </div>
            {deleteStatus.isLoading && <DeleteAlert icon={<Hourglass className="fore-2" size="2em" />}
                title="Deleting account"
                description="This operation may take a while..." />}
            {message && <DeleteAlert {...message} />}
        </>}
    </form>
}
