import { Message } from '../models/Message.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

export const createMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  const saved = await Message.create({ name, email, subject, message });
  res.status(201).json({
    message: 'Your message has been sent successfully.',
    id: saved._id,
  });
});

export const listMessages = asyncHandler(async (_req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json(messages);
});

export const toggleMessageRead = asyncHandler(async (req, res) => {
  const existing = await Message.findById(req.params.id);
  if (!existing) {
    return res.status(404).json({ message: 'Message not found' });
  }
  existing.isRead =
    typeof req.body?.isRead === 'boolean' ? req.body.isRead : !existing.isRead;
  await existing.save();
  res.json(existing);
});

export const deleteMessage = asyncHandler(async (req, res) => {
  const deleted = await Message.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: 'Message not found' });
  }
  res.json({ message: 'Message deleted', id: req.params.id });
});
