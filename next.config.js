/** @type {import('next').NextConfig} */
const nextConfig = {
    swcMinify: true,
    eslint: {
        ignoreDuringBuilds: true,
    },
    experimental: {
        serverComponentsExternalPackages: [
            '@react-email/render',
        ],
    }
}

module.exports = nextConfig
