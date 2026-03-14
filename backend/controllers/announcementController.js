const Announcement = require("../models/Announcement");

const getAnnouncements = async (req, res, next) => {
  try {
    const announcements = await Announcement.find()
      .sort({ date: -1 })
      .limit(50);
    return res.json({ announcements });
  } catch (err) {
    return next(err);
  }
};

module.exports = { getAnnouncements };

