const logger = (req, res, next) => {
  console.log(`📌 Se consultó la ruta: ${req.method} ${req.originalUrl}`);
  next();
};

export default logger;
