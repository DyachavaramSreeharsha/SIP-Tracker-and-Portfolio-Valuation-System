const express = require("express");

const router = express.Router();

const {
    createInvestor,
    getInvestor,
    getHoldings,
    getNetWorth
} = require("../controllers/investorController");

router.post("/", createInvestor);

router.get("/:investorId", getInvestor);

router.get("/:investorId/holdings", getHoldings);

router.get("/:investorId/networth", getNetWorth);

module.exports = router;