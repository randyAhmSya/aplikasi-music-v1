import { nanoid } from "nanoid";
import pool from "./pool.js";
import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFound.js";

class ApplicationsService {
    async addApplication({ user_id, job_id, status }) {
        const id = `application-${nanoid(16)}`;
        const query = {
            text: "INSERT INTO applications VALUES($1, $2, $3, $4) RETURNING id",
            values: [id, user_id, job_id, status],
        };
        const result = await pool.query(query);
        if (!result.rows[0].id)
            throw new InvariantError("Application gagal ditambahkan");
        return result.rows[0].id;
    }

    async getApplications() {
        const result = await pool.query("SELECT * FROM applications");
        return result.rows;
    }

    async getApplicationById(id) {
        const query = {
            text: "SELECT * FROM applications WHERE id = $1",
            values: [id],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new NotFoundError("Application tidak ditemukan");
        return result.rows[0];
    }

    async getApplicationsByUserId(userId) {
        const query = {
            text: "SELECT * FROM applications WHERE user_id = $1",
            values: [userId],
        };
        const result = await pool.query(query);
        return result.rows;
    }

    async getApplicationsByJobId(jobId) {
        const query = {
            text: "SELECT * FROM applications WHERE job_id = $1",
            values: [jobId],
        };
        const result = await pool.query(query);
        return result.rows;
    }

    async updateApplicationStatus(id, status) {
        const query = {
            text: "UPDATE applications SET status = $1 WHERE id = $2 RETURNING id",
            values: [status, id],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new NotFoundError("Gagal memperbarui status. Id tidak ditemukan");
    }

    async deleteApplicationById(id) {
        const query = {
            text: "DELETE FROM applications WHERE id = $1 RETURNING id",
            values: [id],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new NotFoundError("Application gagal dihapus. Id tidak ditemukan");
    }
}

export default ApplicationsService;
