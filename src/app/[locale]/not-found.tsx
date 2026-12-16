import Link from 'next/link'
import en from '@/i18n/messages/en.json'
import vi from '@/i18n/messages/vi.json'

export const metadata = {title: `404 · ${en.NotFound.title} | Portfolio`}

export default function NotFound() {
    return (
        <main className="grid-page flex-1 content-center gap-y-6 py-section text-center">
            <h1 className="col-text text-display-lg">404</h1>
            {Object.entries({en, vi}).map(([lang, messages]) => (
                <p key={lang} lang={lang} className="col-text">
                    {messages.NotFound.title}. <Link href={`/${lang}`}>{messages.NotFound.home}</Link>
                </p>
            ))}
        </main>
    )
}
