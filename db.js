const { Client } = require("pg");

const client = new Client({
  host: "aws-1-ap-south-1.pooler.supabase.com",
  port: 6543,
  user: "postgres.sctxutghzjsvamiymqkj",
  password: "UkIV8quWxqDsabyE",
  database: "postgres",
  ssl: {
    rejectUnauthorized: false,
  },
});

client
  .connect()
  .then(() => {
    console.log("Database Connected");
  })
  .catch((error) => {
    console.log(error);
  });

module.exports = client;