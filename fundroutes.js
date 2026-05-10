const express = require("express");

const router = express.Router();

const {
    createFund,
    getFunds,
    updateNav
} = require("../controllers/fundController");

router.post("/", createFund);

router.get("/", getFunds);

router.put("/:fundId/nav", updateNav);

module.exports = router;