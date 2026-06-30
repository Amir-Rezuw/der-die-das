export const readForm = (form: HTMLFormElement): Record<string, string> =>
  Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

export const resetForm = (form: HTMLFormElement) => form.reset();
