import type {NextConfig} from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin()

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    experimental: {globalNotFound: true},
    redirects() {
        return [
            {source: '/', destination: '/en', permanent: false},
            {source: '/about', destination: '/en/about', permanent: false},
            {source: '/projects', destination: '/en/projects', permanent: false}
        ]
    },
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css'
            }
        }
    }
}

export default withNextIntl(nextConfig)
