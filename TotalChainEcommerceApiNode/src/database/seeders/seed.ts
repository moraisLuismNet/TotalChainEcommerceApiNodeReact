import bcrypt from "bcryptjs";
import { sequelize } from "../../core/config/database";
import { Category } from "../models/Category";
import { SubCategory } from "../models/SubCategory";
import { Reference } from "../models/Reference";
import { Product } from "../models/Product";
import { Stock } from "../models/Stock";
import { User } from "../models/User";
import { Cart } from "../models/Cart";

async function seed() {
  try {
    await sequelize.authenticate();
    console.log("Database connected.");

    const salt = await bcrypt.genSalt(10);
    const adminHash = await bcrypt.hash("123456", salt);

    await Category.bulkCreate([
      { Id: "cat1", Name: "FIRST CATEGORY", Description: "Electronic devices and accessories", IsActive: true },
      { Id: "cat2", Name: "SECOND CATEGORY", Description: "Apparel and fashion items", IsActive: true },
    ]);

    await SubCategory.bulkCreate([
      { Id: "sub1", Name: "FIRST SUBCATEGORY", Description: "Mobile phones", CategoryId: "cat1", IsActive: true },
      { Id: "sub2", Name: "SECOND SUBCATEGORY", Description: "Portable computers", CategoryId: "cat1", IsActive: true },
      { Id: "sub3", Name: "THIRD SUBCATEGORY", Description: "Clothing for men", CategoryId: "cat2", IsActive: true },
    ]);

    await Reference.bulkCreate([
      { Id: "ref1", Name: "FIRST REFERENCE", Description: "Apple smartphones", SubCategoryId: "sub1", IsActive: true },
      { Id: "ref2", Name: "SECOND REFERENCE", Description: "Samsung smartphones", SubCategoryId: "sub1", IsActive: true },
      { Id: "ref3", Name: "THIRD REFERENCE", Description: "Lenovo laptops", SubCategoryId: "sub2", IsActive: true },
    ]);

    await Product.bulkCreate([
      { Id: "prod1", Code: "IPH15P", Name: "FIRST PRODUCT", Description: "Apple iPhone 15 Pro 256GB", ReferenceId: "ref1", UnitPrice: 1099.99, CostPrice: 899.99, MinStock: 5, IsActive: true, ImageProduct: "https://imgur.com/httwRAh.png" },
      { Id: "prod2", Code: "SGS24", Name: "SECOND PRODUCT", Description: "Samsung Galaxy S24 128GB", ReferenceId: "ref2", UnitPrice: 799.99, CostPrice: 649.99, MinStock: 5, IsActive: true, ImageProduct: "https://imgur.com/VOdqZx6.png" },
      { Id: "prod3", Code: "LT14G", Name: "THIRD PRODUCT", Description: "Lenovo ThinkPad X1 Carbon Gen 11", ReferenceId: "ref3", UnitPrice: 1599.99, CostPrice: 1299.99, MinStock: 3, IsActive: true, ImageProduct: "https://imgur.com/143j93g.png" },
    ]);

    await Stock.bulkCreate([
      { Id: "stk1", ProductId: "prod1", Quantity: 10, Warehouse: "Main", CreatedBy: "seed" },
      { Id: "stk2", ProductId: "prod2", Quantity: 20, Warehouse: "Main", CreatedBy: "seed" },
      { Id: "stk3", ProductId: "prod3", Quantity: 25, Warehouse: "Main", CreatedBy: "seed" },
    ]);

    await User.create({
      Email: "luis@mail.com",
      Name: "Admin",
      Password: adminHash,
      Salt: salt,
      Role: "Admin",
      CartId: 1,
      Address: "Admin Address",
      PhoneNumber: "650841201",
    });

    await Cart.create({
      IdCart: 1,
      UserEmail: "luis@mail.com",
      TotalPrice: 0,
      Enabled: true,
    });

    console.log("Seed data inserted successfully.");
  } catch (error) {
    console.error("Seed error:", error);
  } finally {
    await sequelize.close();
  }
}

seed();
