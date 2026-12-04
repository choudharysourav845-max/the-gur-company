export const notFoundHandler = (req, res) => {
  res.status(404).json({ error: "API route not found" });
};

export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = Number.isInteger(error.statusCode) ? error.statusCode : 500;
  let message = statusCode < 500 ? error.message : "An unexpected server error occurred";

  if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Submitted data is invalid";
  } else if (error.name === "CastError") {
    statusCode = 400;
    message = "The requested resource identifier is invalid";
  } else if (error.code === 11000) {
    statusCode = 409;
    message = "A record with these details already exists";
  }

  res.status(statusCode).json({ error: message });
};
