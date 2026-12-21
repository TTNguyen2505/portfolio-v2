import {getTranslations} from 'next-intl/server'
import {SplashScreenClient} from './SplashScreenClient'

export async function SplashScreen() {
    const t = await getTranslations('Splash')
    return <SplashScreenClient message={t('message')} />
}
