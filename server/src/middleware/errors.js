export function notFound(req, res) {
  res.status(404).json({ message: `No route found for ${req.method} ${req.path}.` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: Object.values(error.errors).map((item) => item.message).join(" ") });
  }
  if (error.name === "CastError") return res.status(400).json({ message: "That ID is not valid." });
  if (error.code === 11000) return res.status(409).json({ message: "That record already exists." });

  console.error(error);
  return res.status(500).json({ message: "Something went wrong on our end." });
}
