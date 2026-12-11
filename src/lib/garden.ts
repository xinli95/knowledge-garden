import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type GardenSection = 'concepts' | 'trails';
type ConceptLink = CollectionEntry<'concepts'>['data']['related'][number];

export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
}

export function notePath(section: GardenSection, id: string) {
  return sitePath(`${section}/${id}/`);
}

export function deepDivePath(id: string) {
  return `${notePath('concepts', id)}deep-dive/`;
}

export async function orderedNotes<T extends GardenSection>(section: T) {
  const notes = await getCollection(section);
  return notes.sort((a, b) =>
    a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'zh-Hans')
  );
}

export async function conceptTopics() {
  return Map.groupBy(await orderedNotes('concepts'), (note) => note.data.topic);
}

export async function resolveConceptLinks(links: ConceptLink[]) {
  return Promise.all(links.map(async ({ concept, reason }) => {
    const entry = await getEntry(concept);
    if (!entry) throw new Error(`找不到概念 ${concept.id}`);
    return { id: entry.id, title: entry.data.title, reason };
  }));
}
