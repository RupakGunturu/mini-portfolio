/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'cdn.jsdelivr.net',
            },
        ],
    },
    serverExternalPackages: [
        '@react-email/render',
    ],
}

module.exports = nextConfig
