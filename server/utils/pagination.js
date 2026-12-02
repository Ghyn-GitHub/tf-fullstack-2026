const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

const toPositiveInt = (value, fallback) => {
  const number = Number.parseInt(value, 10);
  return number > 0 ? number : fallback;
};

const getPagination = (query) => {
  const page = toPositiveInt(query.page, 1);
  const limit = Math.min(toPositiveInt(query.limit, DEFAULT_LIMIT), MAX_LIMIT);

  return { page, limit, offset: (page - 1) * limit };
};

const formatPage = ({ count, rows }, { page, limit }) => ({
  data: rows,
  pagination: {
    page,
    limit,
    total: count,
    totalPages: Math.ceil(count / limit),
  },
});

module.exports = { getPagination, formatPage };
