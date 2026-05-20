import "dotenv/config";

import express from "express";
import ClientError from "./exceptions/ClientError.js";
import UsersRoutes from "./api/users/routes.js";
import UsersService from "./services/posgres/usersService.js";
import UsersValidator from "./validator/users/index.js";
import UsersHandler from "./api/users/handler.js";
import CompaniesRoutes from "./api/companies/routes.js";
import CompaniesService from "./services/posgres/CompaniesServices.js";
import CompaniesValidator from "./validator/companies/index.js";
import CompaniesHandler from "./api/companies/handler.js";
//import category
import categoriesRoutes from "./api/categories/routes.js";
import CategoriesService from "./services/posgres/CategoriesService.js";
import CategoriesValidator from "./validator/categories/index.js";
import CategoriesHandler from "./api/categories/handler.js";
//jobs
import jobsRoutes from "./api/jobs/routes.js";
import JobsService from "./services/posgres/JobsService.js";
import JobsValidator from "./validator/jobs/index.js";
import JobsHandler from "./api/jobs/handler.js";
//authentications
import authenticationsRoutes from "./api/authentications/routes.js";
import AuthenticationsService from "./services/posgres/AuthenticationsService.js";
import AuthenticationsValidator from "./validator/authentications/index.js";
import TokenManager from "./security/TokenManager.js";
import AuthenticationsHandler from "./api/authentications/handler.js";
//application
import applicationsRoutes from "./api/aplications/routes.js";
import ApplicationsService from "./services/posgres/ApplicationsService.js";
import ApplicationsValidator from "./validator/aplications/index.js";
import ApplicationsHandler from "./api/aplications/handler.js";
//bookmarks
import bookmarksRoutes from "./api/bookmarks/routes.js";
import BookmarksService from "./services/posgres/BookmarksService.js";
import BookmarksHandler from "./api/bookmarks/handler.js";
//profile
import profileRoutes from "./api/profile/routes.js";
import ProfileHandler from "./api/profile/handler.js";
//upload
import path from "path";
import documentsRoutes from "./api/documents/routes.js";
import DocumentsService from "./services/posgres/DocumentsService.js";
import DocumentsHandler from "./api/documents/handler.js";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const usersService = new UsersService();
const usersHandler = new UsersHandler(usersService, UsersValidator);

const authenticationsService = new AuthenticationsService();
const authenticationsHandler = new AuthenticationsHandler(
    authenticationsService,
    usersService,
    TokenManager,
    AuthenticationsValidator,
);

const companiesService = new CompaniesService();
const companiesHandler = new CompaniesHandler(
    companiesService,
    CompaniesValidator,
);

const categoriesService = new CategoriesService();
const categoriesHandler = new CategoriesHandler(
    categoriesService,
    CategoriesValidator,
);

const jobsService = new JobsService();
const jobsHandler = new JobsHandler(jobsService, JobsValidator);

const applicationsService = new ApplicationsService();
const applicationsHandler = new ApplicationsHandler(
    applicationsService,
    ApplicationsValidator,
);

const bookmarksService = new BookmarksService();
const bookmarksHandler = new BookmarksHandler(bookmarksService);

const profileHandler = new ProfileHandler(
    usersService,
    applicationsService,
    bookmarksService,
);

const documentsService = new DocumentsService();
const documentsHandler = new DocumentsHandler(documentsService);

// 2. Panggil dengan nama variabel yang sama persis (usersRoutes)
app.use("/users", UsersRoutes(usersHandler));
app.use("/authentications", authenticationsRoutes(authenticationsHandler));
app.use("/companies", CompaniesRoutes(companiesHandler));
app.use("/categories", categoriesRoutes(categoriesHandler));
app.use("/jobs", jobsRoutes(jobsHandler));
app.use("/applications", applicationsRoutes(applicationsHandler));
app.use("/", bookmarksRoutes(bookmarksHandler));
app.use("/profile", profileRoutes(profileHandler));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use("/documents", documentsRoutes(documentsHandler));

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.use((err, req, res, next) => {
    if (err instanceof ClientError) {
        return res.status(err.statusCode).json({
            status: "failed",
            message: err.message,
        });
    }

    console.error("SERVER_ERROR_LOG:", err);
    return res.status(500).json({
        status: "error",
        message: "Maaf, terjadi kegagalan pada server kami.",
    });
});

// Menjalankan server
const host = process.env.HOST || "localhost";
const port = process.env.PORT || 3000;

app.listen(port, host, () => {
    console.log(`Server berjalan pada http://${host}:${port}`);
});
