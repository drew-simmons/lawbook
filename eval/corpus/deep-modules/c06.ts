export class ReportWriter {
  private lines: string[] | undefined;
  private title: string | undefined;

  init(): void {
    this.lines = [];
  }

  setTitle(title: string): void {
    this.title = title;
  }

  begin(): void {
    this.lines!.push(`# ${this.title!}`);
  }

  addRow(text: string): void {
    this.lines!.push(`- ${text}`);
  }

  finish(): string {
    return this.lines!.join("\n");
  }
}
