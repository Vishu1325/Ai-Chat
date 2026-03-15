const express = require("express");

const healthRoutes = require("./health.routes");
const pagesRoutes = require("./pages.routes");

const router = express.Router();

router.use("/", healthRoutes);
router.use("/", pagesRoutes);

module.exports = router;
