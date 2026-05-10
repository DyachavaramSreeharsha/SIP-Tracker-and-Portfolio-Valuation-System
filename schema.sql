CREATE TABLE investors (
    investor_id SERIAL PRIMARY KEY,
    investor_name VARCHAR(100),
    pan_number VARCHAR(20) UNIQUE,
    mobile_number VARCHAR(15),
    email VARCHAR(100)
);

CREATE TABLE mutual_funds (
    fund_id SERIAL PRIMARY KEY,
    fund_name VARCHAR(100),
    amc_name VARCHAR(100),
    nav NUMERIC(10,2)
);

CREATE TABLE sips (
    sip_id SERIAL PRIMARY KEY,
    investor_id INTEGER REFERENCES investors(investor_id),
    fund_id INTEGER REFERENCES mutual_funds(fund_id),
    sip_amount NUMERIC(10,2),
    sip_date INTEGER,
    status VARCHAR(20) DEFAULT 'ACTIVE'
);

CREATE TABLE investment_transactions (
    transaction_id SERIAL PRIMARY KEY,
    sip_id INTEGER REFERENCES sips(sip_id),
    investor_id INTEGER REFERENCES investors(investor_id),
    fund_id INTEGER REFERENCES mutual_funds(fund_id),
    transaction_amount NUMERIC(10,2),
    nav_value NUMERIC(10,2),
    units_purchased NUMERIC(12,4),
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);