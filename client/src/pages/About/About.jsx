
import { Github, Linkedin, Medium, ArrowUpRight } from 'react-bootstrap-icons'

import { Logo } from '@/components/Icons'

function AboutPage() {
    return <div className="d-flex flex-row flex-grow-1 justify-content-center align-items-center gap-2">
        <div className="d-flex flex-column align-items-center" style={{ maxWidth: 640, width: '100%' }}>
            <div className="d-flex flex-column align-items-center text-center gap-3">
                <Logo fontSize={80} />

                <div className="d-flex flex-column align-items-center gap-2">
                    <span className="fore-2 fs-80 fw-600" style={{ textTransform: 'uppercase', opacity: 0.5, letterSpacing: 1.2 }}>
                        About the project
                    </span>

                    <h1 className="fore-2 m-0 fs-80">
                        Welcome to <i><b>Nyla</b></i>
                    </h1>

                    <p className="fore-2 mt-2 mb-0 fs-120" style={{ opacity: 0.8 }}>
                        <b>Nyla</b> is an open-source instant messaging app
                        built to make communication simple and seamless.
                    </p>
                </div>

                <a href="https://github.com/francescocartelli/nyla-instant-messaging-app" target="_blank" rel="noopener noreferrer" className="d-flex button-wrap fore-1 mt-3 align-items-center gap-2 fw-600">
                    explore the source code <Github className="fore-2 size-2" /> <ArrowUpRight className="fore-2" />
                </a>
            </div>

            <div style={{ width: '100%', maxWidth: 400, height: 1, background: 'currentColor', opacity: 0.2, margin: '3rem' }} />

            <div className="d-flex flex-column align-items-center gap-3">
                <span className="fore-2 fs-80">
                    a project by
                </span>

                <span className="fore-2 fs-120" style={{ letterSpacing: '-0.05em' }}>
                    Francesco Cartelli
                </span>

                <div className="d-flex flex-row gap-3 fore-2 align-items-center ">
                    <a href="https://www.linkedin.com/in/francescocartelli/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="fore-2">
                        <Linkedin fontSize={24} />
                    </a>
                    <a href="https://github.com/francescocartelli" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="fore-2">
                        <Github fontSize={24} />
                    </a>
                    <a href="https://medium.com/@cartelli.francesco" target="_blank" rel="noopener noreferrer" aria-label="Medium" className="fore-2">
                        <Medium fontSize={24} />
                    </a>
                </div>

                <span className="fs-80 fore-2 mt-4">© 2026</span>
            </div>
        </div>
    </div>
}

export default AboutPage
