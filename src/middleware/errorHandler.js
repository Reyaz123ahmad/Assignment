export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  // Default error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(statusCode).json({
    error: message,
    timestamp: new Date().toISOString()
  });
};

export const notFound = (req, res) => {
  res.status(404).json({ error: 'Route not found' });
};