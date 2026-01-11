/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    serverExternalPackages: [
        '@react-email/render',
    ],
}

module.exports = nextConfig
