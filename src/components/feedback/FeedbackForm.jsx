import { AnimatePresence, motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { feedbackCategories, validateFeedback } from '../../lib/feedback.js';
import Button from '../ui/Button.jsx';

const initialValues = {
  name: '',
  email: '',
  category: '',
  message: '',
};

export default function FeedbackForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateFeedback(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // Future integration point: send values to Formspree or a small backend endpoint here.
    setSubmitted(true);
    setValues(initialValues);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-soft sm:p-7"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-white">
          <span>Name <span className="text-ink-500">(optional)</span></span>
          <input
            name="name"
            value={values.name}
            onChange={updateField}
            className="min-h-12 rounded-xl border border-white/10 bg-ink-950/80 px-4 text-white outline-none transition placeholder:text-ink-500 focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label className="grid gap-2 text-sm text-white">
          <span>Email <span className="text-ink-500">(optional)</span></span>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={updateField}
            className="min-h-12 rounded-xl border border-white/10 bg-ink-950/80 px-4 text-white outline-none transition placeholder:text-ink-500 focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="text-sm text-red-300">{errors.email}</span> : null}
        </label>
      </div>

      <label className="mt-5 grid gap-2 text-sm text-white">
        <span>Category</span>
        <select
          name="category"
          value={values.category}
          onChange={updateField}
          className="min-h-12 rounded-xl border border-white/10 bg-ink-950/80 px-4 text-white outline-none transition focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
          aria-invalid={Boolean(errors.category)}
        >
          <option value="">Choose a category</option>
          {feedbackCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.category ? <span className="text-sm text-red-300">{errors.category}</span> : null}
      </label>

      <label className="mt-5 grid gap-2 text-sm text-white">
        <span>Message</span>
        <textarea
          name="message"
          value={values.message}
          onChange={updateField}
          rows={6}
          className="resize-y rounded-xl border border-white/10 bg-ink-950/80 px-4 py-3 text-white outline-none transition placeholder:text-ink-500 focus:border-accent/60 focus:ring-2 focus:ring-accent/20"
          placeholder="What should I improve, build, or explain better?"
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message ? <span className="text-sm text-red-300">{errors.message}</span> : null}
      </label>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" icon={Send}>
          Submit
        </Button>
        <AnimatePresence>
          {submitted ? (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-sm text-emerald-200"
              role="status"
            >
              Thanks. Your feedback has been captured locally for this prototype.
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}
