import { nanoid } from "nanoid";
import bcrypt from "bcrypt";
import pool from "./pool.js";
import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFound.js";
import AuthenticationError from "../../exceptions/AuthenticationError.js";

class UsersService {
    async addUser({ name, email, password, role }) {
        // 1. Verifikasi email unik
        await this.verifyNewEmail(email);

        // 2. Siapkan data id & hash password
        const id = `user-${nanoid(16)}`;
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Masukkan ke database
        const query = {
            text: "INSERT INTO users VALUES($1, $2, $3, $4, $5) RETURNING id",
            values: [id, name, email, hashedPassword, role],
        };

        const result = await pool.query(query);

        if (!result.rows.length) {
            throw new InvariantError("User gagal ditambahkan");
        }
        return result.rows[0].id;
    }

    async verifyNewEmail(email) {
        const query = {
            text: "SELECT email FROM users WHERE email = $1",
            values: [email],
        };
        const result = await pool.query(query);

        if (result.rows.length > 0) {
            throw new InvariantError(
                "Gagal menambahkan user. Email sudah digunakan.",
            );
        }
    }

    async getUserById(id) {
        const query = {
            text: "SELECT id, name, email, role FROM users WHERE id = $1",
            values: [id],
        };
        const result = await pool.query(query);

        if (!result.rows.length) {
            throw new NotFoundError("User tidak ditemukan");
        }
        return result.rows[0];
    }
    async verifyUserCredential(email, password) {
        const query = {
            text: "SELECT id, password FROM users WHERE email = $1",
            values: [email],
        };
        const result = await pool.query(query);

        if (!result.rows.length) {
            throw new AuthenticationError("Kredensial yang Anda berikan salah");
        }

        const { id, password: hashedPassword } = result.rows[0];
        const match = await bcrypt.compare(password, hashedPassword);

        if (!match) {
            throw new AuthenticationError("Kredensial yang Anda berikan salah");
        }
        return id;
    }
}

export default UsersService;
