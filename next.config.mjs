const basePath = '/grapeeditor';

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  basePath,
  output: 'standalone',
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;