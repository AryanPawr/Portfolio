export const feedbackCategories = [
  'Portfolio',
  'Project idea',
  'Resume / career',
  'Collaboration',
  'Bug / improvement',
];

export function validateFeedback(values) {
  const errors = {};

  if (!values.category) {
    errors.category = 'Choose a feedback category.';
  }

  if (!values.message?.trim()) {
    errors.message = 'Share a little context before submitting.';
  }

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Use a valid email address or leave it blank.';
  }

  return errors;
}
