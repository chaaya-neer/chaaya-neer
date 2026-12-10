/**
 * Prefix a root-relative public/ asset URL with the deployment base path.
 *
 * Next.js applies `basePath` to <Link>, <Image> and metadata automatically, but not
 * to raw strings used in a plain <img src>. Use this for every file in public/.
 *
 * @example assetPath('/images/hero.jpg') // "/chaaya-neer/images/hero.jpg" on GitHub Pages
 */
export function assetPath(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}
