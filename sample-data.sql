INSERT INTO investors
(investor_name, pan_number, mobile_number, email)
VALUES
('Rahul', 'ABCDE1234F', '9876543210', 'rahul@gmail.com');

INSERT INTO mutual_funds
(fund_name, amc_name, nav)
VALUES
('SBI Bluechip Fund', 'SBI Mutual Fund', 50.75);

INSERT INTO sips
(investor_id, fund_id, sip_amount, sip_date)
VALUES
(1, 1, 5000, 5);