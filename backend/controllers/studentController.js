const getProfile = async (req, res) => {
  return res.json({ student: req.user });
};

module.exports = { getProfile };

