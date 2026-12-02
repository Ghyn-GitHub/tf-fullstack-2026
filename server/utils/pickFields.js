// Copia solo los campos permitidos y quita los espacios de los extremos
const pickFields = (body = {}, fields) =>
  Object.fromEntries(
    fields
      .filter((field) => body[field] !== undefined)
      .map((field) => [
        field,
        typeof body[field] === 'string' ? body[field].trim() : body[field],
      ]),
  );

module.exports = pickFields;
