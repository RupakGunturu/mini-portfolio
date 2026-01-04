/** @type {import('next').NextConfig} */
const nextConfig = {
    swcMinify: true,
    experimental: {
        serverComponentsExternalPackages: [
            '@react-email/render',
        ],
    }
}

module.exports = nextConfig
