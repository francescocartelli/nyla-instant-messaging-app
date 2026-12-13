import { useCallback } from 'react'
import { Envelope, Lock, Person, PersonBadge, Trash } from 'react-bootstrap-icons'
import { useNavigate } from 'react-router-dom'

import { useRemoteValidation, useValidation } from '@/hooks'

import { usernameReg } from '@/constants/regs'

import { Text } from '@/components/Commons/Inputs'
import { FullPageContainer } from '@/components/Commons/Layout'

import { DeleteAccountContainer } from '@/components/Settings/DeleteAccountContainer'
import { SettingSection, SettingSubmitWrapper, Title } from '@/components/Settings/Settings'

import { EmailRegistration, PasswordRegistration, RepeatPassword, UsernameRegistration } from '@/components/Account/Account'

import { Footer } from '@/components/UI/Footer/Footer'

import userAPI from '@/api/userAPI'

const accountDeletionTime = 5000
const redirectTime = 4000

function SettingsPage({ user, setUser }) {
    const onCheckUsername = useCallback((u, setInvalid) => userAPI.getUsers(u, 'exact')
        .then(res => res.json())
        .then(users => setInvalid(users.length > 0)), [])

    const bioValidation = useValidation(user.bio)
    const usernameValidation = useRemoteValidation(user.username, value => usernameReg.test(value), onCheckUsername, 2000)

    const navigate = useNavigate()
    const onDeleteSuccessful = () => setTimeout(() => {
        setUser(null)
        navigate('/')
    }, redirectTime)

    return <div className="d-flex flex-column align-self-stretch gap-6">
        <FullPageContainer className="d-flex flex-column flex-grow-1 align-self-stretch gap-6 mt-6 mb-6">
            <div className="d-flex flex-column gap-2 mb-3">
                <Title>Profile Settings</Title>
                <p className="fore-1 m-0 settings-description">
                    Manage your personal information, account credentials, and profile preferences.
                </p>
            </div>
            <SettingSection title="Bio"
                icon={Person}
                description="Introduce yourself with a short personal description."
                footer="Your bio will be visible to other users who visit your profile."
                defaultOpen={true}>
                <SettingSubmitWrapper
                    {...bioValidation}
                    onCancel={() => bioValidation.setValue(user.bio)}
                    confirmDisabled={bioValidation.value === user.bio}
                    onSubmit={bio => userAPI.updateUser(user.id, { bio })}
                    onSuccess={bio => setUser(p => ({ ...p, bio }))}
                    onRenderSetting={({ isInvalid, ...props }) => <Text placeholder="Your personal bio..." {...props} />} />
            </SettingSection>
            <SettingSection title="Username"
                icon={PersonBadge}
                description="Choose a unique username to identify your account."
                footer="Changing your username will also change your sign-in credentials.">
                <SettingSubmitWrapper
                    {...usernameValidation}
                    onCancel={() => usernameValidation.setValue(user.username)}
                    confirmDisabled={usernameValidation.isRemoteInvalid || usernameValidation.value === user.username}
                    onSubmit={username => userAPI.updateUser(user.id, { username })}
                    onSuccess={username => setUser(p => ({ ...p, username }))}
                    onRenderSetting={props =>
                        <UsernameRegistration placeholder="Your username..." {...props} isTaken={usernameValidation.isRemoteInvalid} checkStatus={usernameValidation.checkStatus} />} />
            </SettingSection>
            <SettingSection title="Password"
                icon={Lock}
                description="Manage the password associated with your account."
                footer="Password changes are currently unavailable.">
                <SettingSubmitWrapper
                    editDisabled={true}
                    onRenderSetting={props => <EmailRegistration {...props} />} />
            </SettingSection>
            <SettingSection title="Email"
                icon={Envelope}
                description="Manage the email address linked to your account."
                footer="Email changes are currently unavailable.">
                <SettingSubmitWrapper
                    editDisabled={true}
                    onRenderSetting={props => <>
                        <PasswordRegistration {...props} />
                        <RepeatPassword {...props} />
                    </>} />
            </SettingSection>
            <SettingSection title="Delete Account"
                icon={Trash}
                description="Permanently remove your account and its associated information."
                footer="This action cannot be undone.">
                <DeleteAccountContainer onDelete={userAPI.deleteUser} onDeleteSuccessful={onDeleteSuccessful} accountDeletionTime={accountDeletionTime} />
            </SettingSection>
        </FullPageContainer>
        <Footer />
    </div>
}

export default SettingsPage