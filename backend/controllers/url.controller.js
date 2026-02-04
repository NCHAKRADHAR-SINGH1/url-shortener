const { nanoid } = require("nanoid");
const Url = require("../models/Url.model");

exports.showHome = (req, res) => {
  res.render("index");
};

exports.createShortUrl = async (req, res) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).send("Long URL required");
    }

    const shortId = nanoid(6);

    await Url.create({
      longUrl,
      shortId,
    });

    res.redirect(`/dashboard/${shortId}`);
  } catch (err) {
    res.status(500).send("Server error");
  }
};

exports.showDashboard = async (req, res) => {
  try {
    const { shortId } = req.params;

    const url = await Url.findOne({ shortId });
    if (!url) {
      return res.status(404).send("URL not found");
    }

    const shortUrl = `${req.protocol}://${req.get("host")}/${shortId}`;

    res.render("dashboard", {
      longUrl: url.longUrl,
      shortUrl: shortUrl
    });
  } catch (err) {
    res.status(500).send("Server error");
  }
};

exports.redirectUrl = async (req, res) => {
  try {
    const { shortId } = req.params;

    const url = await Url.findOne({ shortId });
    if (!url) {
      return res.status(404).send("URL not found");
    }


    await url.save();

    res.redirect(url.longUrl);
  } catch (err) {
    res.status(500).send("Server error");
  }
};

