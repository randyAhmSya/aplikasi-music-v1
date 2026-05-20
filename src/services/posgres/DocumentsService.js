import { nanoid } from "nanoid";
import fs from "fs";
import path from "path";
import pool from "./pool.js";
import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFound.js";

class DocumentsService {
    async addDocument(userId, filename, url) {
        const id = `document-${nanoid(16)}`;
        const query = {
            text: "INSERT INTO documents VALUES($1, $2, $3, $4) RETURNING id",
            values: [id, filename, url, userId],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new InvariantError("Dokumen gagal ditambahkan");
        return result.rows[0].id;
    }

    async getDocuments() {
        const result = await pool.query("SELECT * FROM documents");
        return result.rows;
    }

    async getDocumentById(id) {
        const query = {
            text: "SELECT * FROM documents WHERE id = $1",
            values: [id],
        };
        const result = await pool.query(query);
        if (!result.rows.length) throw new NotFoundError("Dokumen tidak ditemukan");
        return result.rows[0];
    }

    async deleteDocumentById(id) {
        // Cari dulu datanya untuk dihapus fisiknya dari folder uploads
        const document = await this.getDocumentById(id);

        const query = {
            text: "DELETE FROM documents WHERE id = $1 RETURNING id",
            values: [id],
        };
        const result = await pool.query(query);
        if (!result.rows.length)
            throw new NotFoundError("Dokumen gagal dihapus. Id tidak ditemukan");

        // Hapus file fisik dari server
        const filePath = path.join(
            __dirname,
            "../../../uploads/",
            document.filename,
        );
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    }
}

export default DocumentsService;
