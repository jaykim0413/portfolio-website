import { getCollection } from 'astro:content';

/** Everything on the site in display order: projects first, then papers. */
export async function getEntries() {
  const entries = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const projects = entries.filter(({ data }) => data.kind === 'project');
  const papers = entries.filter(({ data }) => data.kind === 'paper');
  return { projects, papers, all: [...projects, ...papers] };
}
