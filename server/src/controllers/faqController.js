import Faq from "../models/faqModel.js";
import { createError } from "../utils/error.js";

export const getFaqs = async (req, res) => {
  const faqs = await Faq.find({}).sort({ order: 1, createdAt: 1 });
  res.json(faqs);
};

export const createFaq = async (req, res) => {
  const faq = await Faq.create(req.body);
  res.status(201).json(faq);
};

export const updateFaq = async (req, res, next) => {
  const faq = await Faq.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!faq) return next(createError(404, "Faq not found"));
  res.json(faq);
};

export const deleteFaq = async (req, res, next) => {
  const faq = await Faq.findByIdAndDelete(req.params.id);
  if (!faq) return next(createError(404, "Faq not found"));
  res.json({ message: "deleted" });
};
