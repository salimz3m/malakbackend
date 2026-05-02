const store = require("../data/store");

// POST /api/orders  (protected)
function placeOrder(req, res) {
  try {
    const { items, delivery } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    if (!delivery || !delivery.name || !delivery.address || !delivery.city)
      return res.status(400).json({ message: "Delivery info is incomplete" });

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = {
      id: "ORD-" + Date.now(),
      userId: req.user.id,
      userName: req.user.name,
      items,
      delivery,
      total: parseFloat(total.toFixed(2)),
      createdAt: new Date().toISOString(),
    };

    store.orders.push(order);
    res.status(201).json({ message: "Order placed successfully!", order });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

// GET /api/orders  (protected – returns own orders)
function getOrders(req, res) {
  const userOrders = store.orders.filter((o) => o.userId === req.user.id);
  res.json(userOrders);
}

module.exports = { placeOrder, getOrders };
