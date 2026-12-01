export class TaskList {
  protected readonly tasks: string[] = [];

  add(task: string): void {
    this.tasks.push(task);
  }

  all(): readonly string[] {
    return this.tasks;
  }
}

export class ArchivedTaskList extends TaskList {
  override add(_task: string): void {
    throw new Error("archived lists cannot change");
  }
}
