import Link from 'next/link'
import {RollText} from '@/components/ui/RollText'
import en from '@/i18n/messages/en.json'
import vi from '@/i18n/messages/vi.json'

export const metadata = {title: `404 · ${en.NotFound.title} | Portfolio`}

export default function NotFound() {
    return (
        <main className="grid-page flex-1 content-center gap-y-6 py-section text-center">
            <RollText as="h1" trigger="ready" className="col-text text-display-lg">
                404
            </RollText>
            {Object.entries({en, vi}).map(([lang, messages]) => (
                <p key={lang} lang={lang} className="col-text">
                    <RollText trigger="ready" delay={80}>
                        {`${messages.NotFound.title}.`}
                    </RollText>{' '}
                    <Link href={`/${lang}`}>
                        <RollText trigger="ready" delay={140}>
                            {messages.NotFound.home}
                        </RollText>
                    </Link>
                </p>
            ))}
        </main>
    )
}
