export class UserService {
  constructor(private readonly repo: Repo) {}

  /**
   * Gets the user.
   * @param id The id.
   * @returns The user.
   */
  getUser(id: string): Promise<User> {
    return this.repo.find(id);
  }

  /**
   * Deletes the user.
   * @param id The id.
   */
  deleteUser(id: string): Promise<void> {
    return this.repo.remove(id);
  }
}

interface User { id: string }
interface Repo { find(id: string): Promise<User>; remove(id: string): Promise<void> }
