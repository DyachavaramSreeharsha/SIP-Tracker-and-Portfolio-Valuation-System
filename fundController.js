const client = require("../db");

const createFund = async (request, response) => {
    try {

        const {
            fund_name,
            amc_name,
            nav
        } = request.body;

        const result = await client.query(
            `
            INSERT INTO mutual_funds
            (
                fund_name,
                amc_name,
                nav
            )
            VALUES ($1,$2,$3)
            RETURNING *
            `,
            [
                fund_name,
                amc_name,
                nav
            ]
        );

        response.json(result.rows[0]);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

const getFunds = async (request, response) => {
    try {

        const result = await client.query(
            `
            SELECT *
            FROM mutual_funds
            `
        );

        response.json(result.rows);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

const updateNav = async (request, response) => {
    try {

        const { fundId } = request.params;

        const { nav } = request.body;

        const result = await client.query(
            `
            UPDATE mutual_funds
            SET nav = $1
            WHERE fund_id = $2
            RETURNING *
            `,
            [nav, fundId]
        );

        response.json(result.rows[0]);

    } catch (error) {

        response.status(500).json({
            error: error.message
        });

    }
};

module.exports = {
    createFund,
    getFunds,
    updateNav
};