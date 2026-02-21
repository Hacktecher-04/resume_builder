const Redis = require('ioredis');

const redisClient = new Redis({
    password: process.env.REDIS_PASSWORD,
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: process.env.REDIS_PORT || 6379
});

redisClient.on('connect', () => {
    console.log('Connection to Redis has been established successfully.');
});

redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err);
});


module.exports = redisClient;
