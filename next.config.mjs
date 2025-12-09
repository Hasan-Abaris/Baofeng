/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  images: {
    domains: [
      "baofengradios.s3.ap-south-1.amazonaws.com",
      "res.cloudinary.com"
    ],
  },
};

export default nextConfig;
