import { useEffect } from 'react'

export default function useDocumentTitle(title) {
    useEffect(() => {
        document.title = title ? `NEXORA | ${title}` : 'NEXORA | Digital Systems & Software'
    }, [title])
}
