"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Hash = Hash;
exports.Compare = Compare;
const bcrypt_1 = require("bcrypt");
function Hash({ plain_text, SALT }) {
    return (0, bcrypt_1.hashSync)(plain_text.toString(), Number(SALT));
}
function Compare({ plain_text, cipher_text }) {
    return (0, bcrypt_1.compareSync)(plain_text, cipher_text);
}
