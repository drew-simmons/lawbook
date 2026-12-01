import { OrderService } from "./orders.ts";
import { PostgresOrderRepo } from "./postgres.ts";
import { SmtpMailer } from "./smtp.ts";
import { startServer } from "./server.ts";

const repo = new PostgresOrderRepo(process.env.DATABASE_URL ?? "postgres://localhost/app");
const mailer = new SmtpMailer(process.env.SMTP_HOST ?? "localhost", Number(process.env.SMTP_PORT ?? 25));
const orders = new OrderService(repo, mailer, () => Date.now());

startServer({ orders, port: Number(process.env.PORT ?? 3000) });
