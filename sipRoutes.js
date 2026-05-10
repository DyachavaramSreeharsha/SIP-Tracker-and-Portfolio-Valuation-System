const express = require("express");

const router = express.Router();

const {
    createSip,
    getSip,
    processSip,
    getTransactions
} = require("../controllers/sipController");

router.post("/", createSip);

router.get("/:sipId", getSip);

router.post("/:sipId/process", processSip);

router.get("/:sipId/transactions", getTransactions);

module.exports = router;