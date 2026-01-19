const { Pool } = require("pg");

// Configure PostgreSQL connection
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "customers",
  password: "2004",
  port: 5432, // default PostgreSQL port
});

// Create table if it doesn't exist
const createCustomerTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS customers (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      age INT NOT NULL,
      members INT NOT NULL,
      place VARCHAR(100) NOT NULL,
      pickup_date DATE NOT NULL,
      drop_date DATE NOT NULL,
      pickup_location VARCHAR(150) NOT NULL,
      contact VARCHAR(20) NOT NULL,
      email VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  try {
    await pool.query(query);
    console.log("Table 'customers' is ready!");
  } catch (err) {
    console.error("Error creating table:", err);
  }
};

// Call table creation on startup
createCustomerTable();

module.exports = pool;
