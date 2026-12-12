import { ChevronDoubleLeft, ChevronLeft, ChevronRight, ChevronDoubleRight } from 'react-bootstrap-icons'

import { GhostButton } from '@/components/Commons/Buttons'

import './PagesControl.css'

export function PagesControl({ page, nPages, onChangePage = () => { }, disabled = false }) {
    const onClick = (page) => { if (!disabled) onChangePage(page) }

    return <div className='pages-control align-items-center card-2 p-2 gap-2'>
        <GhostButton aria-label='Go to first page' onClick={() => onClick(1)} disabled={page < 2}>
            <ChevronDoubleLeft />
        </GhostButton>
        <GhostButton aria-label='Go to previous page' onClick={() => onClick(page - 1)} disabled={page < 2}>
            <ChevronLeft />
        </GhostButton>
        <span aria-current="page" className='pl-2 pr-2'>{page}</span>
        <GhostButton aria-label='Go to next page' onClick={() => onClick(page + 1)} disabled={page >= nPages}>
            <ChevronRight />
        </GhostButton>
        <GhostButton aria-label='Go to last page' onClick={() => onClick(nPages)} disabled={page >= nPages}>
            <ChevronDoubleRight />
        </GhostButton>
    </div>
}