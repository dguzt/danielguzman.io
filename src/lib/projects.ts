import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n/ui';
import { localizePath } from '@/i18n/utils';

export type Project = CollectionEntry<'projects'>;

export function projectSlug(project: Project) {
  return project.id.split('/')[1];
}

export async function getProjects(lang: Lang) {
  const projects = await getCollection('projects', ({ id }) => id.startsWith(`${lang}/`));
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export function projectPath(project: Project) {
  return `/projects/${projectSlug(project)}`;
}

export function projectHref(project: Project, lang: Lang) {
  return project.data.page ? localizePath(projectPath(project), lang) : project.data.links[0]?.href;
}
