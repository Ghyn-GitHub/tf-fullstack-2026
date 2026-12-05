export const trimValues = (values) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value.trim()]),
  );
