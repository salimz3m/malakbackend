// In-memory data store – resets on server restart
const store = {
  users: [],   // { id, name, email, password (hashed) }
  orders: [],  // { id, userId, items, delivery, total, createdAt }
};

module.exports = store;
