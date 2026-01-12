import { MetadataRoute } from 'next'
import { portfolioConfig } from '@/config/portfolio.config'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: portfolioConfig.name,
        short_name: portfolioConfig.name,
        description: portfolioConfig.description,
        start_url: '/',
        display: 'standalone',
        background_color: '#fff',
        theme_color: '#fff',
        icons: [
            {
                src: '/favicon.png',
                sizes: 'any',
                type: 'image/png',
            },
            {
                src: '/apple-icon.png',
                sizes: '180x180',
                type: 'image/png',
            },
        ],
    }
}
