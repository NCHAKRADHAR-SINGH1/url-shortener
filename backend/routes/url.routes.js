const express = require("express");
const router = express.Router();

const {
  showHome,
  createShortUrl,
  showDashboard,
  redirectUrl,
} = require("../controllers/url.controller");

router.get("/", showHome);              
router.post("/shorten", createShortUrl); 
router.get("/dashboard/:shortId", showDashboard);
router.get("/:shortId", redirectUrl);    

module.exports = router;
