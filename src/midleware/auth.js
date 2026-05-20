import jwt from "jsonwebtoken";
import AuthenticationError from "../exceptions/AuthenticationError.js";

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(
            new AuthenticationError("Autentikasi gagal. Token tidak ditemukan."),
        );
    }

    const token = authHeader.split(" ")[1];

    // // --- TAMBAHKAN 2 BARIS INI SEMENTARA ---
    // console.log("1. Token yang masuk:", token);
    // console.log(
    //     "2. Secret Key (Harus ada isinya):",
    //     process.env.ACCESS_TOKEN_KEY,
    // );
    // // ---------------------------------------
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
        req.user = decoded; // Menyimpan data user (id) ke request
        next();
    } catch (error) {
        // console.log("Alasan JWT gagal:", error.message);
        return next(
            new AuthenticationError("Token tidak valid atau sudah kadaluarsa"),
        );
    }
};

export default verifyToken;
