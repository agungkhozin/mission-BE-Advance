const { Product } = require("../models");

const getProducts = async (req, res, next) => {
  try {
    let { page, size, order } = req.query;
    if (!page) page = 1;
    if (!size) size = 5;

    const orders = [];
    if (order && ["ASC", "DESC"].includes(order)) {
      orders.push(["price", order]);
    }
    const offset = (parseInt(page) - 1) * parseInt(size);
    const limit = parseInt(size);

    const total = await Product.count();
    const products = await Product.findAll({
      limit,
      offset,
      order: orders,
    });
    return res.status(200).json({
      message: "berhasil mengambil data produk",
      data: products,
      pagination: {
        page: parseInt(page),
        size: parseInt(size),
        total,
        totalPage: Math.ceil(total / size),
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Serveer Error",
    });
  }
};

module.exports = {
  getProducts,
};
