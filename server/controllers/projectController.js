import { Project } from '../models/Project.js';
import { createCrudHandlers } from './crudFactory.js';

function normalizeTechStack(raw) {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === 'string') {
    return raw.split(',').map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

function sanitizeProjectBody(body = {}) {
  const {
    title,
    summary,
    description,
    techStack,
    category,
    imageUrl,
    liveUrl,
    repoUrl,
    featured,
    order,
  } = body;

  const cleaned = {};
  if (title !== undefined) cleaned.title = title;
  if (summary !== undefined) cleaned.summary = summary;
  if (description !== undefined) cleaned.description = description;
  if (techStack !== undefined) cleaned.techStack = normalizeTechStack(techStack);
  if (category !== undefined) cleaned.category = category;
  if (imageUrl !== undefined) cleaned.imageUrl = imageUrl;
  if (liveUrl !== undefined) cleaned.liveUrl = liveUrl;
  if (repoUrl !== undefined) cleaned.repoUrl = repoUrl;
  if (featured !== undefined) cleaned.featured = Boolean(featured);
  if (order !== undefined) cleaned.order = Number(order) || 0;
  return cleaned;
}

export const projectController = createCrudHandlers(Project, 'Project', {
  buildFilter: (query) => {
    const filter = {};
    if (query.category && query.category !== 'All') {
      filter.category = query.category;
    }
    if (query.featured === 'true') {
      filter.featured = true;
    }
    return filter;
  },
  sortBy: { order: 1, createdAt: -1 },
  sanitizeBody: sanitizeProjectBody,
});
