const db = require("../config/db");
const bcrypt = require("bcryptjs");

exports.login = (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM admin WHERE email = ?", [email], (err, result) => {
        if (err) return res.json({ error: err });

        if (result.length === 0) {
            return res.json({ message: "Admin tidak ditemukan" });
        }

        const admin = result[0];

        const isMatch = bcrypt.compareSync(password, admin.password);
        if (!isMatch) return res.json({ message: "Password salah" });

        res.json({ message: "Login berhasil", admin });
    });
};
