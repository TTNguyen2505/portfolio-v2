import NotFound from './[locale]/not-found'
import {SiteDocument} from './SiteDocument'

export {metadata} from './[locale]/not-found'

export default function GlobalNotFound() {
    return (
        <SiteDocument lang="en">
            <NotFound />
        </SiteDocument>
    )
}
