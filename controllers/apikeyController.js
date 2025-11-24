const crypto = require("crypto");

exports.generateKey = (req, res) => {
    const key = crypto.randomBytes(32).toString("hex"); // 64 char
    res.json({ api_key: key });
};
