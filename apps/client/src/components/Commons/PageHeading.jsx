export function PageHeading({ title, subtitle }) {
    return <div className="d-flex flex-column gap-2 mb-3">
        <h2 className="fore-2 mb-0">{title}</h2>
        {subtitle && <p className="fore-1 m-0">
            {subtitle}
        </p>}
    </div>
}