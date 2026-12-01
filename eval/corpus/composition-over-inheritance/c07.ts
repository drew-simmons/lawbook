import { db, logger, mailer } from "./infra.ts";

abstract class BaseService {
  protected readonly db = db;
  protected readonly logger = logger;
  protected readonly mailer = mailer;
}

export class ReportService extends BaseService {
  async monthly(month: string): Promise<number> {
    const rows = await this.db.query<{ total: number }>("select total from sales where month = $1", [month]);
    this.logger.info(`report for ${month}: ${rows.length} rows`);
    return rows.reduce((sum, row) => sum + row.total, 0);
  }
}
