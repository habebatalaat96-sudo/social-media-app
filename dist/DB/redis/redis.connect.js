"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectRedis = exports.redis_client = void 0;
const redis_1 = require("redis");
exports.redis_client = (0, redis_1.createClient)({
    url: "rediss://default:Afa0AAIncDJiZDc0OGJiMmFkNzI0ZWQwOGU2MGUzYTEzZjBkNjU3M3AyNjMxNTY@faithful-asp-63156.upstash.io:6379"
});
const connectRedis = async () => {
    await exports.redis_client.connect()
        .then(() => {
        console.log("connected to redis successfully");
    }).catch((err) => {
        console.log("failed to connect to redis", err);
    });
};
exports.connectRedis = connectRedis;
