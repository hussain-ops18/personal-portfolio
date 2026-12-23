import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * Shared CRUD handlers for Mongoose models to avoid repetitive controller code.
 */
export function createCrudHandlers(Model, resourceName, { buildFilter, sortBy, sanitizeBody } = {}) {
  const list = asyncHandler(async (req, res) => {
    const filter = buildFilter ? buildFilter(req.query) : {};
    const items = await Model.find(filter).sort(sortBy || { createdAt: -1 });
    res.json(items);
  });

  const create = asyncHandler(async (req, res) => {
    const payload = sanitizeBody ? sanitizeBody(req.body) : req.body;
    const item = await Model.create(payload);
    res.status(201).json(item);
  });

  const update = asyncHandler(async (req, res) => {
    const payload = sanitizeBody ? sanitizeBody(req.body) : req.body;
    const item = await Model.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ message: `${resourceName} not found` });
    }
    res.json(item);
  });

  const remove = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: `${resourceName} not found` });
    }
    res.json({ message: `${resourceName} deleted`, id: req.params.id });
  });

  return { list, create, update, remove };
}
