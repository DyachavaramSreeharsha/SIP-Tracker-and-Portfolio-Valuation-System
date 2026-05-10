const client = require("../db");

const createInvestor = async (request, response) => {
    try {

        const {
            investor_name,
            pan_number,
            mobile_number,
            email
        } = request.body;

        const result = await client.query(
            `
            INSERT INTO investors
            (
                investor_name,
                pan_number,
                mobile_number,
                email
            )
            VALUES ($1,$2,$3,$4)
            RETURNING *
            `,
            [
                investor_name,
                pan_number,
                mobile_number,
                email
            ]
        );

        response.json(result.rows[0]);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

const getInvestor = async (request, response) => {
    try {

        const { investorId } = request.params;

        const result = await client.query(
            `
            SELECT *
            FROM investors
            WHERE investor_id = $1
            `,
            [investorId]
        );

        response.json(result.rows[0]);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

const getHoldings = async (request, response) => {
    try {

        const { investorId } = request.params;

        const result = await client.query(
            `
            SELECT
                mf.fund_name,
                SUM(it.units_purchased) AS units_held,
                mf.nav,
                SUM(it.units_purchased) * mf.nav AS current_value
            FROM investment_transactions it
            JOIN mutual_funds mf
            ON it.fund_id = mf.fund_id
            WHERE it.investor_id = $1
            GROUP BY mf.fund_name, mf.nav
            `,
            [investorId]
        );

        response.json(result.rows);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

const getNetWorth = async (request, response) => {
    try {

        const { investorId } = request.params;

        const result = await client.query(
            `
            SELECT
                SUM(it.units_purchased * mf.nav) AS total_networth
            FROM investment_transactions it
            JOIN mutual_funds mf
            ON it.fund_id = mf.fund_id
            WHERE it.investor_id = $1
            `,
            [investorId]
        );

        response.json(result.rows[0]);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

module.exports = {
    createInvestor,
    getInvestor,
    getHoldings,
    getNetWorth
};