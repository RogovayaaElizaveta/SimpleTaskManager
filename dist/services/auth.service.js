"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const data_source_1 = require("../configs/data-source");
const user_entity_1 = require("../models/user.entity");
const bcrypt = ("bcryptjs");
const jwt = ("jsonwebtoken");
const config_1 = require("../configs/config");
const userRepo = data_source_1.AppDataSource.getRepository(user_entity_1.User);
class AuthService {
    async register(name, email, password) {
        const hashed = await bcrypt.hash(password, 10);
        const user = userRepo.create({ name, email, password: hashed });
        return await userRepo.save(user);
    }
    async login(email, password) {
        const user = await userRepo.findOne({ where: { email } });
        if (!user)
            throw new Error("User not found");
        const valid = await bcrypt.compare(password, user.password);
        if (!valid)
            throw new Error("Invalid password");
        const token = jwt.sign({ id: user.id }, config_1.config.jwtSecret, { expiresIn: "1d" });
        return { user, token };
    }
}
exports.AuthService = AuthService;
