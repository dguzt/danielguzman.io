import { langs, localizePath } from '@/i18n/utils';

const notFoundRoute = '/404';

function withoutTrailingSlash(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

const pageFiles = Object.keys(import.meta.glob('/src/pages/**/*.astro'));

const projectFiles = import.meta.glob<string>('/src/content/projects/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function toRoute(file: string) {
  const route = file
    .replace(/^\/src\/pages/, '')
    .replace(/\.astro$/, '')
    .replace(/\/index$/, '');
  return route || '/';
}

function projectRoutes() {
  return Object.entries(projectFiles)
    .filter(([, source]) => /^page:\s*true\s*$/m.test(source))
    .flatMap(([file]) => {
      const [lang, slug] = file.replace('/src/content/projects/', '').replace('.md', '').split('/');
      const target = langs.find((candidate) => candidate === lang);
      return target ? [withoutTrailingSlash(localizePath(`/projects/${slug}`, target))] : [];
    });
}

const builtRoutes = new Set([
  ...pageFiles.map(toRoute).filter((route) => route !== notFoundRoute && !route.includes('[')),
  ...projectRoutes(),
]);

export function isBuilt(href: string) {
  return builtRoutes.has(withoutTrailingSlash(href));
}
