import type { NextConfig } from "next";

// Silence /messages polling logs in development terminal console to keep it clean
if (process.env.NODE_ENV === 'development') {
  const originalWrite = process.stdout.write;
  // @ts-ignore
  process.stdout.write = function (chunk: any, encoding?: any, callback?: any): boolean {
    const str = typeof chunk === 'string' ? chunk : chunk.toString();
    if (str.includes('/messages') && (str.includes('GET') || str.includes('HEAD') || str.includes('404'))) {
      return true;
    }
    return originalWrite.call(process.stdout, chunk, encoding, callback);
  };
}

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/city/:slug',
        destination: '/ev-charging-stations-in-:slug',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
