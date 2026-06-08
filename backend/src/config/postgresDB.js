const pg = require('pg');

const pool = new pg.Pool({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT,
    // Secure system: Enforce SSL in production environment
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: true } : false
});

// Secure system: Catch unhandled errors on idle clients to prevent app crashes
pool.on('error', (err, client) => {
    console.error('Unexpected error on idle PostgreSQL client:', err.message);
});

const connectDB = async () => {
    try {
        const client = await pool.connect();
        // Secure system: Verify the connection is active
        await client.query('SELECT NOW()');
        console.log('PostgreSQL connected successfully');
        client.release();
    } catch (error) {
        console.error('PostgreSQL connection error:', error.message);
        process.exit(1);
    }
};

module.exports = { pool, connectDB };