const Reconciliation = require("../Models/Reconciliation");

exports.getResults = async (req, res) => {
  try {
    const results = await Reconciliation.find().sort({ createdAt: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
