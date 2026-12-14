import { useMemo } from 'react'

function useRange(to, from = 0) {
    const items = useMemo(() => {
        const count = to - from
        if (isNaN(count) || count < 1) return []

        return [...Array(count).keys()].map(i => i + from)
    }, [to, from])

    return items
}

export default useRange