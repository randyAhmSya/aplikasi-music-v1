import { nanoid } from "nanoid";
import pool from "./pool.js";
import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFound.js";

class JobsService {
    async addJob(payload) {
        const {
            company_id,
            category_id,
            title,
            description,
            job_type,
            experience_level,
            location_type,
            location_city,
            salary_min,
            salary_max,
            is_salary_visible = false,
            status = "open",
        } = payload;
        const id = `job-${nanoid(16)}`;

        const query = {
            text: "INSERT INTO jobs VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING id",
            values: [
                id,
                company_id,
                category_id,
                title,
                description,
                job_type,
                experience_level,
                location_type,
                location_city,
                salary_min,
                salary_max,
                is_salary_visible,
                status,
            ],
        };

        const result = await pool.query(query);
        if (!result.rows[0].id) throw new InvariantError("Job gagal ditambahkan");
        return result.rows[0].id;
    }

    // FITUR ADVANCED: Pencarian menggunakan query parameter
    async getJobs({ title, companyName }) {
        let text = `
      SELECT jobs.*, companies.name AS company_name, categories.name AS category_name 
      FROM jobs 
      LEFT JOIN companies ON jobs.company_id = companies.id
      LEFT JOIN categories ON jobs.category_id = categories.id
      WHERE 1=1
    `;
        const values = [];
        let placeholderIndex = 1;

        // ILIKE digunakan di PostgreSQL untuk pencarian text case-insensitive
        if (title) {
            text += ` AND jobs.title ILIKE $${placeholderIndex}`;
            values.push(`%${title}%`);
            placeholderIndex++;
        }

        if (companyName) {
            text += ` AND companies.name ILIKE $${placeholderIndex}`;
            values.push(`%${companyName}%`);
            placeholderIndex++;
        }

        const result = await pool.query({ text, values });
        return result.rows;
    }

    async getJobById(id) {
        const query = {
            text: `
        SELECT jobs.*, companies.name AS company_name, categories.name AS category_name 
        FROM jobs 
        LEFT JOIN companies ON jobs.company_id = companies.id
        LEFT JOIN categories ON jobs.category_id = categories.id
        WHERE jobs.id = $1
      `,
            values: [id],
        };
        const result = await pool.query(query);
        if (!result.rows.length) throw new NotFoundError("Job tidak ditemukan");
        return result.rows[0];
    }

    async getJobsByCompanyId(companyId) {
        const query = {
            text: "SELECT * FROM jobs WHERE company_id = $1",
            values: [companyId],
        };
        const result = await pool.query(query);
        return result.rows;
    }

    async getJobsByCategoryId(categoryId) {
        const query = {
            text: "SELECT * FROM jobs WHERE category_id = $1",
            values: [categoryId],
        };
        const result = await pool.query(query);
        return result.rows;
    }

    async editJobById(id, payload) {
        // Karena test hanya meng-update beberapa field, kita bisa membuat dynamic update,
        // Tapi untuk kesederhanaan, kita ambil payload dari req.body dan gabungkan dengan data lama
        const oldData = await this.getJobById(id);
        const newData = { ...oldData, ...payload };

        const query = {
            text: `UPDATE jobs SET 
        title = $1, description = $2, job_type = $3, experience_level = $4, location_type = $5, location_city = $6, salary_min = $7, salary_max = $8, is_salary_visible = $9, status = $10 
        WHERE id = $11 RETURNING id`,
            values: [
                newData.title,
                newData.description,
                newData.job_type,
                newData.experience_level,
                newData.location_type,
                newData.location_city,
                newData.salary_min,
                newData.salary_max,
                newData.is_salary_visible,
                newData.status,
                id,
            ],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new NotFoundError("Gagal memperbarui job. Id tidak ditemukan");
    }

    async deleteJobById(id) {
        const query = {
            text: "DELETE FROM jobs WHERE id = $1 RETURNING id",
            values: [id],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new NotFoundError("Job gagal dihapus. Id tidak ditemukan");
    }
}

export default JobsService;
