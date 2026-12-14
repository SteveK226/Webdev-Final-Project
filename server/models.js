const { Sequelize, DataTypes } = require("sequelize");
const bcrypt = require("bcryptjs");


let sequelize;
if (process.env.DATABASE_URL) {
    sequelize = new Sequelize(process.env.DATABASE_URL, {
        dialect: "postgres",
        logging: false,
        dialectOptions: { ssl: { require: true, rejectUnauthorized: false } },
    });
} else {
    sequelize = new Sequelize({
        dialect: "sqlite",
        storage: "database.sqlite",
        logging: false,
    });
}


const User = sequelize.define("User", {
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: DataTypes.STRING,
    role: { type: DataTypes.STRING, defaultValue: "user" },
});

const Dish = sequelize.define("Dish", {
    name: DataTypes.STRING,
    description: DataTypes.STRING,
    price: DataTypes.INTEGER,
    image: DataTypes.TEXT,
});

const Order = sequelize.define("Order", {
    total: DataTypes.INTEGER,
    items: DataTypes.TEXT, 
});

const Message = sequelize.define("Message", {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    subject: DataTypes.STRING,
    message: DataTypes.TEXT,
});


User.hasMany(Order);
Order.belongsTo(User);


async function startDb() {
    await sequelize.sync(); 
    if (process.env.DATABASE_URL) {
    await sequelize.query('ALTER TABLE "Dishes" ALTER COLUMN "image" TYPE TEXT');
}

   
    if ((await Dish.count()) == 0) {
        await Dish.bulkCreate([
            { name: "Thiebou dienne", description: "Thiebou dienne served with a side of vegetables.", price: 12, image: "Thiep.jpg" },
            { name: "Mafe guinar", description: "Mafe served with some rice and chicken.", price: 10, image: "mafe.jpg" },
            { name: "Yassa guinar", description: "Yassa served with some rice and oignons chicken sauce.", price: 11, image: "yassa.jpg" },
        ]);
    }

  
    let adminEmail = process.env.ADMIN_EMAIL;
    let adminPassword = process.env.ADMIN_PASSWORD;
    if ((await User.findOne({ where: { email: adminEmail } })) == null) {
        await User.create({
            name: "Admin",
            email: adminEmail,
            password: await bcrypt.hash(adminPassword, 12),
            role: "admin",
        });
    }
}

module.exports = { User, Dish, Order, Message, startDb };
