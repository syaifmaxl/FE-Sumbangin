/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@thirdweb-dev/react",
    "@thirdweb-dev/sdk",
    "@tanstack/react-query",
    "ethers",
  ],
};

export default nextConfig;
