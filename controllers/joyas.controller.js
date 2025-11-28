import { pool } from "../database/connection.js";

export const getJoyas = async (req, res, next) => {
  try {
    const { limits, page, order_by } = req.query;

    const limit = limits ? Number(limits) : 10;
    const currentPage = page ? Number(page) : 1;
    const offset = (currentPage - 1) * limit;

    const order = order_by ? order_by.split("_")[0] : "id";
    const direction = order_by ? order_by.split("_")[1] : "ASC";

    const query = `
      SELECT * FROM inventario
      ORDER BY ${order} ${direction}
      LIMIT $1 OFFSET $2
    `;

    const { rows } = await pool.query(query, [limit, offset]);

    const totalQuery = await pool.query("SELECT COUNT(*) FROM inventario");
    const totalJoyas = Number(totalQuery.rows[0].count);

    const results = rows.map(j => ({
      name: j.nombre,
      href: `/joyas/${j.id}`
    }));

    res.json({
      totalJoyas,
      page: currentPage,
      results
    });

  } catch (error) {
    next(error);
  }
};



export const getJoyasFiltradas = async (req, res, next) => {
  try {
    const { precio_min, precio_max, categoria, metal } = req.query;

    let filtros = [];
    let values = [];
    let index = 1;

    if (precio_min) {
      filtros.push(`precio >= $${index}`);
      values.push(precio_min);
      index++;
    }

    if (precio_max) {
      filtros.push(`precio <= $${index}`);
      values.push(precio_max);
      index++;
    }

    if (categoria) {
      filtros.push(`categoria = $${index}`);
      values.push(categoria);
      index++;
    }

    if (metal) {
      filtros.push(`metal = $${index}`);
      values.push(metal);
      index++;
    }

    const where = filtros.length ? "WHERE " + filtros.join(" AND ") : "";
    const query = `SELECT * FROM inventario ${where}`;

    const { rows } = await pool.query(query, values);
    res.json(rows);
  } catch (error) {
    next(error);
  }
};

