/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.createTable("documents", {
        id: { type: "VARCHAR(50)", primaryKey: true },
        filename: { type: "TEXT", notNull: true },
        url: { type: "TEXT", notNull: true },
        user_id: {
            type: "VARCHAR(50)",
            notNull: false,
            references: '"users"',
            onDelete: "CASCADE",
        }, // Opsional untuk tau siapa penguploadnya
    });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable("documents");
};
