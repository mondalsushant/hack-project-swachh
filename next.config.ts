import type {NextConfig} from 'next';

// Configures Next.js for static export and optimizes Carbon icon imports.
const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['@carbon/icons-react'],
  },
  output: 'export',
  trailingSlash: true,
};

export default nextConfig;
