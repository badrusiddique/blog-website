exports.healthCheck = async (req, res) => {
  try {
    return res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  } catch (error) {
    return res.status(503).json({
      status: 'ERROR',
      message: error.message
    });
  }
};
