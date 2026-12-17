export const projectStatuses = ['building', 'live', 'paused', 'archived'] as const;

export type ProjectStatus = (typeof projectStatuses)[number];
