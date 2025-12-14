const dotenv = require( "dotenv");
dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || "secret",
  uploadPath: "upload/"
};
