'use client'

import {useSyncExternalStore} from 'react'
import {RollText} from './RollText'

type FooterCopyrightProps = {
    template: string
}

const subscribeToYear = () => () => {}
const getCurrentYear = () => String(new Date().getFullYear())
const getServerYear = () => '2026'

export function FooterCopyright({template}: FooterCopyrightProps) {
    const year = useSyncExternalStore(subscribeToYear, getCurrentYear, getServerYear)

    return <RollText>{template.replace('__YEAR__', year)}</RollText>
}
