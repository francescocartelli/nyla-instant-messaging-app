const version = import.meta.env.VITE_VERSION || '0.0.1'
const shortCommitHash = import.meta.env.VITE_COMMIT_HASH?.slice(0, 7)

function Footer() {
    return <footer className="p-3 pl-6 pl-6 fore-1 fs-60 text-center">
        v{version}{shortCommitHash ? ` / ${shortCommitHash}` : ''} • <i>created by</i> <b>Francesco Cartelli</b>
    </footer>
}

export { Footer }