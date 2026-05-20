import { nanoid } from "nanoid";
import pool from "./pool.js";
import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFound.js";

class BookmarksService {
    async addBookmark(userId, jobId) {
        const id = `bookmark-${nanoid(16)}`;
        const query = {
            text: "INSERT INTO bookmarks VALUES($1, $2, $3) RETURNING id",
            values: [id, userId, jobId],
        };
        const result = await pool.query(query);
        if (!result.rows[0].id)
            throw new InvariantError("Bookmark gagal ditambahkan");
        return result.rows[0].id;
    }

    async getBookmarksByUserId(userId) {
        const query = {
            text: "SELECT * FROM bookmarks WHERE user_id = $1",
            values: [userId],
        };
        const result = await pool.query(query);
        return result.rows;
    }

    async getBookmarkById(id) {
        const query = {
            text: "SELECT * FROM bookmarks WHERE id = $1",
            values: [id],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new NotFoundError("Bookmark tidak ditemukan");
        return result.rows[0];
    }

    async deleteBookmarkByUserIdAndJobId(userId, jobId) {
        const query = {
            text: "DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id",
            values: [userId, jobId],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new NotFoundError("Bookmark gagal dihapus. Data tidak ditemukan");
    }
}

export default BookmarksService;
