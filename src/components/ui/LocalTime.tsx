'use client'

import {useEffect, useState} from 'react'

const localTimeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
})

export function LocalTime() {
    const [time, setTime] = useState('--:--')

    useEffect(() => {
        const updateTime = () => setTime(localTimeFormatter.format(new Date()))
        updateTime()

        const intervalId = window.setInterval(updateTime, 60_000)
        return () => window.clearInterval(intervalId)
    }, [])

    return <time aria-live="off">{time}</time>
}
