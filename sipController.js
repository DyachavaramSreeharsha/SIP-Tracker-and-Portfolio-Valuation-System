const client = require("../db");

const createSip = async (request, response) => {
    try {

        const {
            investor_id,
            fund_id,
            sip_amount,
            sip_date
        } = request.body;

        const result = await client.query(
            `
            INSERT INTO sips
            (
                investor_id,
                fund_id,
                sip_amount,
                sip_date
            )
            VALUES ($1,$2,$3,$4)
            RETURNING *
            `,
            [
                investor_id,
                fund_id,
                sip_amount,
                sip_date
            ]
        );

        response.json(result.rows[0]);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

const getSip = async (request, response) => {
    try {

        const { sipId } = request.params;

        const result = await client.query(
            `
            SELECT *
            FROM sips
            WHERE sip_id = $1
            `,
            [sipId]
        );

        response.json(result.rows[0]);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

const processSip = async (request, response) => {

    try {

        await client.query("BEGIN");

        const { sipId } = request.params;

        const sipResult = await client.query(
            `
            SELECT *
            FROM sips
            WHERE sip_id = $1
            `,
            [sipId]
        );

        const sip = sipResult.rows[0];

        const fundResult = await client.query(
            `
            SELECT *
            FROM mutual_funds
            WHERE fund_id = $1
            `,
            [sip.fund_id]
        );

        const fund = fundResult.rows[0];

        const unitsPurchased =
            sip.sip_amount / fund.nav;

        const transactionResult = await client.query(
            `
            INSERT INTO investment_transactions
            (
                sip_id,
                investor_id,
                fund_id,
                transaction_amount,
                nav_value,
                units_purchased
            )
            VALUES ($1,$2,$3,$4,$5,$6)
            RETURNING *
            `,
            [
                sip.sip_id,
                sip.investor_id,
                sip.fund_id,
                sip.sip_amount,
                fund.nav,
                unitsPurchased
            ]
        );

        await client.query("COMMIT");

        response.json(transactionResult.rows[0]);

    } catch (error) {

        await client.query("ROLLBACK");

        response.status(500).json({
            error: error.message
        });

    }
};

const getTransactions = async (request, response) => {
    try {

        const { sipId } = request.params;

        const result = await client.query(
            `
            SELECT
                transaction_id,
                transaction_amount,
                nav_value,
                units_purchased,
                transaction_date
            FROM investment_transactions
            WHERE sip_id = $1
            `,
            [sipId]
        );

        response.json(result.rows);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

module.exports = {
    createSip,
    getSip,
    processSip,
    getTransactions
};