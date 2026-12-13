import { useMemo, useState } from 'react'
import { ChatDots, ChatText, ChevronDown, People, Search, XCircleFill } from 'react-bootstrap-icons'

import { Crown } from '@/components/icons'

import { Footer } from '@/components/UI/Footer/Footer'

import { Accordion } from '@/components/Commons/Accordion'
import { GhostButton } from '@/components/Commons/Buttons'
import { Text } from '@/components/Commons/Inputs'
import { FullPageContainer } from '@/components/Commons/Layout'

import './Help.css'

const helpSections = [
	{
		id: 'chats',
		title: 'Chats',
		description: 'Create and manage your conversations.',
		icon: ChatDots,
		questions: [
			{
				question: 'How can I view my conversations?',
				searchText: 'recently updated sorting order filter chat type toolbar',
				answer: <>The <strong>Chats</strong> page displays your conversations, sorted by the most recently updated. You can change the sorting order or filter chats by type using the toolbar buttons.</>
			},
			{
				question: 'How do I start a direct chat?',
				searchText: 'People search user Open Chat profile card',
				answer: <>Go to <strong>People</strong>, search for the user you want to contact, and click <strong>Open Chat</strong> on their profile card.</>
			},
			{
				question: 'How do I create a group chat?',
				searchText: 'plus button Group Chat group name add members create',
				answer: <>Go to <strong>Chats</strong>, click the <strong>+</strong> button, and select <strong>Group Chat</strong>. Set a group name and add the desired members before creating the group.</>
			},
			{
				question: 'Can I change group details later?',
				searchText: 'group settings menu name members',
				answer: 'Yes. Group settings can be accessed from the chat menu.'
			}
		]
	},
	{
		id: 'messages',
		title: 'Messages',
		description: 'Learn how to send and manage messages.',
		icon: ChatText,
		questions: [
			{
				question: 'How do I send a message?',
				searchText: 'Message Editor rich text formatting type send',
				answer: <>Open a conversation, type your message in the <strong>Message Editor</strong>, and send it. The editor supports rich text formatting.</>
			},
			{
				question: 'How are messages displayed?',
				searchText: 'chronological newest bottom instant updates scroll older messages notifications',
				answer: <>Messages appear in chronological order, with the newest messages at the bottom. New messages appear instantly in an open chat. Scroll upward to load older messages.</>
			},
			{
				question: 'Can I edit or delete a message?',
				searchText: '10 minutes edit sent delete message',
				answer: <>Yes. You can edit a sent message within <strong>10 minutes</strong> of sending it or delete it.</>
			},
			{
				question: 'Can I reply to a specific message?',
				searchText: 'reply reference original message',
				answer: <>Yes. Replying to a message creates a reference to the original message, helping keep conversations organized.</>
			}
		]
	},
	{
		id: 'groups',
		title: 'Group Management',
		description: 'Manage members, permissions, and group settings.',
		icon: People,
		questions: [
			{
				question: 'Who can manage a group chat?',
				searchText: 'administrators admins settings members deletion Crown icon Users panel permissions',
				answer: <>Only group chat administrators can manage group settings, members, and group deletion. Administrators are identified by a <Crown className="help-inline-icon" /> Crown icon in the Users panel.</>
			},
			{
				question: 'How can I edit a group name?',
				searchText: '3-dot menu Settings edit control save',
				answer: <>Open the group chat, access the <strong>3-dot menu</strong>, and select <strong>Settings</strong>. Use the edit control to update the group name and save your changes.</>
			},
			{
				question: 'How can I manage group members?',
				searchText: 'chat menu Users participants add remove members administrator',
				answer: <>Open the chat menu and select <strong>Users</strong>. You can view participants, add users, or remove members if you are an administrator.</>
			},
			{
				question: 'How can I assign or remove administrators?',
				searchText: 'grant revoke admin permissions Crown Users panel',
				answer: <>Administrators can grant or revoke admin permissions using the Crown controls in the Users panel.</>
			},
			{
				question: 'How can I delete a group chat?',
				searchText: 'Advanced Settings Delete Chat confirm',
				answer: <>Open the chat menu, go to <strong>Advanced Settings</strong>, and select <strong>Delete Chat</strong>. You will be asked to confirm the action.</>
			},
			{
				question: 'Can a group have no administrators?',
				searchText: 'at least one admin assign admin permissions',
				answer: <>No. A group always has at least one administrator. Only administrators can assign admin permissions to other users.</>
			}
		]
	}
]

function HelpSection({ title, description, icon: Icon, questions }) {
	return <Accordion title={title} description={description} icon={Icon}>
		<div className="help-questions">
			{questions.map(({ question, answer }) => (
				<details className="help-question" key={question}>
					<summary className="help-question-header">
						<span className="fore-2">{question}</span>
						<ChevronDown className="help-question-chevron fore-1" />
					</summary>
					<div className="help-answer fore-1">{answer}</div>
				</details>
			))}
		</div>
	</Accordion>
}

export default function HelpPage() {
	const [search, setSearch] = useState('')

	const filteredSections = useMemo(() => {
		const query = search.trim().toLowerCase()
		if (!query) return helpSections

		return helpSections
			.map(section => ({
				...section,
				questions: section.questions.filter(({ question, searchText = '' }) =>
					`${question} ${searchText}`.toLowerCase().includes(query)
				)
			}))
			.filter(section => section.questions.length > 0)
	}, [search])

	return <div className="d-flex flex-column align-self-stretch gap-6">
		<FullPageContainer>
			<main className="help-page">
				<header className="help-header">
					<h2 className="fore-2">How can we help?</h2>
					<p className="fore-1 mb-5">Find answers and learn how to make the most of Nyla.</p>
					<Text left={<Search className="size-1 fore-1" />} value={search}
						onChange={ev => setSearch(ev.target.value)}
						placeholder="Search for help..."
						aria-label="Search help articles"
						right={search === ""
							? <></>
							: <GhostButton aria-label='Clear searched help value' onClick={() => setSearch("")}>
								<XCircleFill />
							</GhostButton>}
					/>
				</header>
				<div className="help-content">
					{filteredSections.length ? filteredSections.map(section => (
						<HelpSection key={section.id} {...section} />
					)) : <div className="help-empty card-1">
						<div className='d-flex flex-column align-items-start'>
							<h5 className="fore-2 mb-0">No results found</h5>
							<p className="fore-1 m-0">Try searching with a different keyword</p>
						</div>
					</div>}
				</div>
			</main>
		</FullPageContainer>
		<Footer />
	</div>
}