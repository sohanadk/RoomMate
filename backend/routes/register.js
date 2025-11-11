const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required." });

    const result = await req.models.user.createUser(email, password);
    await req.models.user.addPref(email, null, null, null, null, null, null, null, null, null, null, null, null, null);

    res.status(201).json({ message: "User registered successfully." });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      res.status(409).json({ message: "Email already exists." });
    } else {
      res.status(500).json({ message: err.message });
    }
  }
});

module.exports = router;
