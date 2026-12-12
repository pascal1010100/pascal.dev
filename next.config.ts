/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  async redirects() {
    return ['archivo', 'blog', 'estrategias', 'recursos', 'laboratorio', 'buscar', 'contacto', 'acerca-de'].map(path => ({ source: '/' + path + '/:path*', destination: '/', permanent: false }));
  },
  experimental: {
    serverActions: {}, // ← CORREGIDO AQUÍ
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

export default nextConfig;
