import { BoxArrowUpRight, Github, Heart, Linkedin, Medium } from 'react-bootstrap-icons'
import { Link } from 'react-router-dom'

import { Logo } from '@/components/Icons'

import './Footer.css'

export function Credits() {
    const currentYear = new Date().getFullYear()

    return <div className="footer-credits">
        <span className="footer-copyright fore-2 fs-80">
            © {currentYear} Nyla
        </span>
        <div className="footer-socials">
            <a href="https://www.linkedin.com/in/francescocartelli" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin />
            </a>
            <a href="https://github.com/francescocartelli" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github />
            </a>
            <a href="https://medium.com/@cartelli.francesco" target="_blank" rel="noreferrer" aria-label="Medium">
                <Medium />
            </a>
        </div>
        <span className="footer-made fore-2 fs-80">
            Made with <Heart /> by Francesco Cartelli
        </span>
    </div>
}

export function Footer() {
    return <footer className="footer">
        <div className="footer-container">
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <Logo className='fs-150' />
                        <span>Nyla</span>
                    </Link>
                    <p className="footer-description fore-2 fs-90">
                        An open-source instant messaging app built to make
                        conversations feel simple.
                    </p>
                </div>
                <div className="footer-column">
                    <h6 className="fore-2">Navigation</h6>
                    <Link to="/">Home</Link>
                    <Link to="/help">Help</Link>
                    <Link to="/chats">Chats</Link>
                    <Link to="/settings">Settings</Link>
                </div>
                <div className="footer-column">
                    <h6 className="fore-2">Project</h6>
                    <a href="https://github.com/francescocartelli/nyla-instant-messaging-app" target="_blank" rel="noreferrer">
                        Repository <BoxArrowUpRight />
                    </a>
                    <a href="https://github.com/francescocartelli/nyla-instant-messaging-app/blob/master/README.md" target="_blank" rel="noreferrer">
                        Documentation <BoxArrowUpRight />
                    </a>
                    <a href="https://github.com/francescocartelli/nyla-instant-messaging-app/issues" target="_blank" rel="noreferrer">
                        Issues <BoxArrowUpRight />
                    </a>
                    <a href="https://github.com/francescocartelli/nyla-instant-messaging-app/commits/master/" target="_blank" rel="noreferrer">
                        Contributions <BoxArrowUpRight />
                    </a>
                </div>
            </div>
            <div className="footer-divider" />
            <div className="footer-bottom">
                <Credits />
            </div>
        </div>
    </footer>
}