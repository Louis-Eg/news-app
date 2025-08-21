const Category = require("../models/Category");

class CategoryController {
  static async CreateCategory(req, res) {
    const { name } = req.body;
    try {
      if (!name)
        return res.status(400).json({ error: "All fields are required" });
      const category = new Category({ name });
      await category.save();
      res.json({ message: "Category created successfully", category });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async GetAllCategories(_req, res) {
    try {
      const categories = await Category.find();
      res.json({ message: "Categories fetched successfully", categories });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

module.exports = CategoryController;
