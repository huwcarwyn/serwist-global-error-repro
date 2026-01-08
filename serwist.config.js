// @ts-check
import { serwist } from '@serwist/next/config';

export default serwist.withNextConfig((nextConfig) => ({
  swSrc: 'sw.ts',
  swDest: 'public/sw.js',
  globIgnores: [
    `${nextConfig.distDir}/server/pages/**/*.json`,
    `${nextConfig.distDir}/server/app/ignored.html`,
    `${nextConfig.distDir}/server/app/_global-error`,
  ],
}));