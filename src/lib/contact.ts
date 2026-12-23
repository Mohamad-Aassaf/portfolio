// Regras do formulário, usadas no navegador e no servidor.
export type ContactFields = { name: string; email: string; message: string };
export type FieldError = "required" | "email" | "short" | "long";
export type ContactErrors = Partial<Record<keyof ContactFields, FieldError>>;

const limits = { name: 100, email: 200, message: 5000 };

export function validateContact(data: ContactFields): ContactErrors {
  const errors: ContactErrors = {};

  for (const field of ["name", "email", "message"] as const) {
    if (!data[field].trim()) errors[field] = "required";
    else if (data[field].length > limits[field]) errors[field] = "long";
  }

  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = "email";
  if (!errors.message && data.message.trim().length < 10) errors.message = "short";

  return errors;
}
