/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // Optimisations de performance
    swcMinify: true,
    // Optimisation compilation en dev
    experimental: {
      optimizePackageImports: ['lucide-react', 'framer-motion', '@tabler/icons-react'],
    },
    // Configuration WebSocket pour HMR
    assetPrefix: process.env.NODE_ENV === 'production' ? '' : undefined,
    // Les images de public/ sont déjà au bon format et à la bonne taille :
    // les convertir à chaque visite prenait plusieurs secondes sur le serveur
    images: { unoptimized: true },
    redirects: async () => [
      { source: '/login', destination: '/connexions/login', permanent: false },
    ],
    // Optimisations générales
    poweredByHeader: false,
    compress: true,
  };
  
  export default nextConfig;