import {NotFoundContent} from '@/components/sections/NotFoundContent'
import en from '@/i18n/messages/en.json'

export const metadata = {title: `404 · ${en.NotFound.eyebrow} | Portfolio`}

export default function NotFound() {
    return <NotFoundContent />
}
