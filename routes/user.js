const router = require("express").Router();
const User = require("../models/User");
const auth = require("../middleware/auth"); // optional: protect route

// GET all users except the logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user.id } })
      .select("username _id"); // only username & _id
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
