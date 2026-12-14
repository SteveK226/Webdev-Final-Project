require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const { User, Dish, Order, Message, startDb } = require("./models");
const { makeToken, needLogin, needAdmin } = require("./auth");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json({ limit: "5mb" }));

app.get("/", (req, res) => {
    res.send("FoodXpress API is running");
});


app.post("/api/register", async (req, res) => {
    let { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Please fill in all the fields." });
    }
    if (password.length < 6) {
        return res.status(400).json({ error: "The password needs at least 6 characters." });
    }
    if ((await User.findOne({ where: { email: email } })) != null) {
        return res.status(400).json({ error: "This email is already used." });
    }

   
    let user = await User.create({
        name: name,
        email: email,
        password: await bcrypt.hash(password, 12),
    });

    res.json({
        token: makeToken(user),
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
});

app.post("/api/login", async (req, res) => {
    let { email, password } = req.body;
    let user = await User.findOne({ where: { email: email } });

    if (user == null || !(await bcrypt.compare(password, user.password))) {
        return res.status(400).json({ error: "Wrong email or password." });
    }

    res.json({
        token: makeToken(user),
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
});




app.get("/api/dishes", async (req, res) => {
    res.json(await Dish.findAll());
});


app.post("/api/dishes", needLogin, needAdmin, async (req, res) => {
    let { name, description, price, image } = req.body;
    if (!name || !description || !price || !image) {
        return res.status(400).json({ error: "Please fill in all the fields." });
    }
    res.json(await Dish.create({ name, description, price: Number(price), image }));
});

app.delete("/api/dishes/:id", needLogin, needAdmin, async (req, res) => {
    await Dish.destroy({ where: { id: req.params.id } });
    res.json({ ok: true });
});




app.post("/api/orders", needLogin, async (req, res) => {
    let ids = req.body.items;
    if (!ids || ids.length == 0) {
        return res.status(400).json({ error: "Your cart is empty." });
    }

    let items = [];
    let total = 0;
    for (let i = 0; i < ids.length; i++) {
        let dish = await Dish.findByPk(ids[i]);
        if (dish != null) {
            items.push({ name: dish.name, price: dish.price });
            total = total + dish.price;
        }
    }

    let order = await Order.create({
        UserId: req.user.id,
        total: total,
        items: JSON.stringify(items),
    });
    res.json(order);
});


app.get("/api/orders", needLogin, async (req, res) => {
    res.json(await Order.findAll({ where: { UserId: req.user.id }, order: [["id", "DESC"]] }));
});



app.post("/api/messages", async (req, res) => {
    let { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: "Please fill in all the fields." });
    }
    await Message.create({ name, email, subject, message });
    res.json({ ok: true });
});


app.get("/api/messages", needLogin, needAdmin, async (req, res) => {
    res.json(await Message.findAll({ order: [["id", "DESC"]] }));
});



let port = process.env.PORT || 5000;
startDb().then(() => {
    app.listen(port, () => {
        console.log("Server running on port " + port);
    });
});
