export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function linkTarget(href: string | undefined) {
  return href && isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export type LinkKind = 'repo' | 'site';

export function linkKind(href: string): LinkKind {
  return new URL(href).hostname === 'github.com' ? 'repo' : 'site';
}
