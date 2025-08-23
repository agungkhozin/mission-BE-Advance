const { Movie } = require("../models");

const getMovies = async (req, res, next) => {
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

    const total = await Movie.count();
    const movies = await Movie.findAll({
      limit,
      offset,
      order: orders,
    });
    return res.status(200).json({
      message: "berhasil mengambil data produk",
      data: movies,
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
  getMovies,
};
