const express = require("express");
const router = express.Router();
router.post("/register", registerUser);
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../src/model/User");
const auth = require("../src/controller/auth");

router.post("/register", async (req, res) => {
    try 
    {
        const { name, email, password } = req.body;
        if (!name || !email || !password)
        {
            return res.status(400).json({ msg: "Please enter all fields" });
        }

        let user = await User.findOne({ email });
        if (user) 
        {
            return res.status(400).json({ msg: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt);

        user = new User({ name, email, password: hashed });
        await user.save();

        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1h" });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 
        });

        res.json({ msg: "Registered", user: { id: user.id, name: user.name, email: user.email } });
    } 
    catch(err) 
    {
        console.error(err);
        res.status(500).send("Server error");
    }
});

router.post("/login", async (req, res) => {
    try 
    {
        const { email, password } = req.body;
        if (!email || !password)
        {
            return res.status(400).json({ msg: "Please enter all fields" });
        }

        const user = await User.findOne({ email });
        if (!user) 
        {
            return res.status(400).json({ msg: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) 
        {
            return res.status(400).json({ msg: "Invalid credentials" });
        }

        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1h" });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 1000 * 60 * 60
        });

        res.json({ msg: "Logged in", user: { id: user.id, name: user.name, email: user.email } });
    } 
    catch (err) 
    {
        console.error(err);
        res.status(500).send("Server error");
    }
});

router.post("/logout", (req, res) => {
    res.clearCookie("token", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
    res.json({ msg: "Logged out" });
});

router.get("/profile", auth, async (req, res) => {
    try 
    {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) 
        {
            return res.status(404).json({ msg: "User not found" });
        }
        res.json(user);
    }
    catch (err)
    {
        console.error(err);
        res.status(500).send("Server error");
    }
});

module.exports = router;
