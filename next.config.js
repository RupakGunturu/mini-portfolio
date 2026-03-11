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
    // Disables the separate webpack child-process spawning that causes
    // "kill EPERM" errors on Windows when stopping the dev server.
    experimental: {
        webpackBuildWorker: false,
    },
}

module.exports = nextConfig
