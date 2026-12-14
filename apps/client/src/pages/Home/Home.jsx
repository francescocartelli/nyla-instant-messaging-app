import { Logo } from '@/components/Icons'

import { FullPageContainer } from '@/components/Commons/Layout'

import { Footer } from '@/components/UI/Footer/Footer'

import './Home.css'

function HomePage() {
    return <div className='d-flex flex-column flex-grow-1 gap-6'>
        <FullPageContainer className="flex-row justify-content-center align-items-center gap-1">
            <Logo fontSize={192} />
            <div className="d-flex flex-column">
                <span className="app-title">nyla</span>
            </div>
        </FullPageContainer>
        <Footer />
    </div>
}

export default HomePage