/** @type {import('next').NextConfig} */
const nextConfig = {
reactStrictMode: true,

images: {
remotePatterns: [
{
protocol: 'https',
hostname: 'blog-api-t6u0.onrender.com',
},
{
protocol: 'https',
hostname: 'images.unsplash.com',
},
{
protocol: 'https',
hostname: 'picsum.photos',
},
],
},
};

module.exports = nextConfig;
