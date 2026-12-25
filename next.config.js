/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // keeps SQLIte3 and Prisma adapter for better-sqlite3 as external packages to avoid bundling them
  //loading causes prisma queries to fail at runtime 
  serverExternalPackages: ["better-sqlite3", "@prisma/adapter-better-sqlite3"],
};

module.exports = nextConfig;
