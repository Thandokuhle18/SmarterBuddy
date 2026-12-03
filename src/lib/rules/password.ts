export const isValidPassword = (value: string) => value.length >= 8 && /\d/.test(value);
