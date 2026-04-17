"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.get = exports.setValue = void 0;
const redis_connect_1 = require("./redis.connect");
const setValue = async ({ key, value, ttl }) => {
    try {
        const data = typeof value == "string" ? value : JSON.stringify(value);
        return ttl ? await redis_connect_1.redis_client.set(key, value, { EX: ttl }) : await redis_connect_1.redis_client.set(key, value);
    }
    catch {
        console.log("fail to set operation");
    }
};
exports.setValue = setValue;
const get = async (key) => {
    try {
        const value = await redis_connect_1.redis_client.get(key);
        if (!value)
            return null;
        try {
            return JSON.parse(value);
        }
        catch {
            return value;
        }
    }
    catch (error) {
        console.log("fail to get operation");
        return null;
    }
};
exports.get = get;
