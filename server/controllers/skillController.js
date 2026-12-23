import { Skill } from '../models/Skill.js';
import { createCrudHandlers } from './crudFactory.js';

function sanitizeSkillBody(body = {}) {
  const { name, category, level, order } = body;
  const cleaned = {};
  if (name !== undefined) cleaned.name = name;
  if (category !== undefined) cleaned.category = category;
  if (level !== undefined) cleaned.level = level;
  if (order !== undefined) cleaned.order = Number(order) || 0;
  return cleaned;
}

export const skillController = createCrudHandlers(Skill, 'Skill', {
  buildFilter: (query) => {
    const filter = {};
    if (query.category && query.category !== 'All') {
      filter.category = query.category;
    }
    return filter;
  },
  sortBy: { order: 1, name: 1 },
  sanitizeBody: sanitizeSkillBody,
});
