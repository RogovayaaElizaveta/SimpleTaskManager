import { AppDataSource } from "../configs/data-source";
import { User } from "../models/user.entity";
import bcrypt from "bcryptjs"; 
import jwt from "jsonwebtoken"; 
import { config } from "../configs/config";

const userRepo = AppDataSource.getRepository(User);

export class AuthService {
  async register(name: string, email: string, password: string) {
    const hashed = await bcrypt.hash(password, 10);
    const user = userRepo.create({ name, email, password: hashed });
    return await userRepo.save(user);
  }

  async login(email: string, password: string) {
    const user = await userRepo.findOne({ where: { email } });
    if (!user) throw new Error("User not found");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error("Invalid password");

    const token = jwt.sign({ id: user.id }, config.jwtSecret, { expiresIn: "1d" });
    return { user, token };
  }
}

