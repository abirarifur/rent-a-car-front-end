/** @type {import('next').NextConfig} */

const nextConfig = {
  // output: "standalone",
  // output: "export",
  trailingSlash: true,
  env: {
    API_URL: process.env.NEXT_PUBLIC_API_URL,
    // API_URL: "http://localhost:8000",
    // API_URL: "http://api-sarkar-rent-car-dev.test",
  },
  images: {
    domains: [
      process.env.NEXT_PUBLIC_API_URL,
      "http://localhost:8000",
      "localhost",
      "127.0.0.1",
      "api.sarkerrentacar.com.bd",
      "/api-sarkar-rent-car-dev.test",
      "localhost",
    ], // Add all domains you need
  },
};

export default nextConfig;
