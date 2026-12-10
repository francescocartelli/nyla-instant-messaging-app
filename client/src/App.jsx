import { useCallback } from 'react'
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom'

import './App.css'

import '@/styles/misc.css'
import '@/styles/schemes.css'
import '@/styles/spacing.css'
import '@/styles/tokens.css'
import '@/styles/typography.css'

import { AuthWall } from '@/components/Commons/AuthWalls'
import { IsLogged, IsNotLogged } from '@/components/Commons/Barriers'

import { Nav } from '@/components/UI/Nav/Nav'
import { PushContainer } from '@/components/UI/Push/Push'
import { WebSocketProvider } from '@/components/Ws/WsContext'

import AboutPage from '@/pages/About/About'
import AccountPage from '@/pages/Account/Account'
import ChatPage from '@/pages/Chats/Chat'
import ChatsPage from '@/pages/Chats/Chats'
import NewChatEditorPage from '@/pages/Chats/NewChatEditor'
import HomePage from '@/pages/Home/Home'
import NotFoundPage from '@/pages/NotFound/NotFound'
import SettingsPage from '@/pages/Settings/Settings'
import UsersSearchPage from '@/pages/Users/Users'

import { useAuth } from '@/hooks'

import usersAPI from '@/api/userAPI'

function MainContainer({ children }) {
  return <div className="main-container">{children}</div>
}

function BodyContainer({ children }) {
  return <div className='d-flex flex-column max-w-body-container flex-grow-1 adaptive-p mt-2'>
    {children}
  </div>
}

function App() {
  const getCurrentUserApi = useCallback(() => usersAPI.getCurrentUser().then(res => res.json()), [])
  const auth = useAuth(getCurrentUserApi)
  const { user, isLoading, setUser } = auth

  return <MainContainer>
    <Router>
      <WebSocketProvider user={user}>
        <PushContainer />
        <Nav isWaitingUser={isLoading} user={user} setUser={setUser} onLogout={usersAPI.logout} />
        <BodyContainer>
          <Routes>
            <Route path="/about" element={<AboutPage />} />
            <Route path="/account" element={<>
              <IsNotLogged isWaitingUser={isLoading} user={user}><AccountPage setUser={setUser} /> </IsNotLogged>
              <IsLogged isWaitingUser={isLoading} user={user}><Navigate to="/" /></IsLogged>
            </>} />
            <Route path="/chats/new" element={<AuthWall {...auth}><NewChatEditorPage user={user} /></AuthWall>} />
            <Route path="/chats/:id/*" element={<AuthWall {...auth}><ChatPage user={user} /></AuthWall>} />
            <Route path="/chats" element={<AuthWall {...auth}><ChatsPage /></AuthWall>} />
            <Route path="/people" element={<AuthWall {...auth}><UsersSearchPage user={user} /></AuthWall>} />
            <Route path="/settings" element={<AuthWall {...auth}><SettingsPage user={user} setUser={setUser} /></AuthWall>} />
            <Route exact path="/" element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BodyContainer>
      </WebSocketProvider>
    </Router>
  </MainContainer>
}

export default App
