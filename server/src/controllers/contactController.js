import Contact from "../models/contactModel.js";
import { createError } from "../utils/error.js";

export const sendMessage = async (req, res) => {
  const { name, email, subject, message } = req.body;
  await Contact.create({ name, email, subject, message });
  res.status(201).json({ message: "Message sent" });
};

export const getMessages = async (req, res) => {
  const filter = {};
  if (req.query.status === "unread") filter.isRead = false;
  if (req.query.status === "read") filter.isRead = true;
  const messages = await Contact.find(filter).sort({ createdAt: -1 });
  res.json(messages);
};

export const updateMessage = async (req, res, next) => {
  const msg = await Contact.findByIdAndUpdate(
    req.params.id,
    { isRead: Boolean(req.body.isRead) },
    { new: true },
  );
  if (!msg) return next(createError(404, "Message not found"));
  res.json(msg);
};

export const deleteMessage = async (req, res, next) => {
  const msg = await Contact.findByIdAndDelete(req.params.id);
  if (!msg) return next(createError(404, "Message not found"));
  res.json({ message: "deleted" });
};
