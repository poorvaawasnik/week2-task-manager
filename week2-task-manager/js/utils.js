export const generateId = () => Date.now();

export const validateText = (text) =>
  text && text.trim().length > 0;
