import { UserRepository } from "./user-repository.ts";

export class UserService {
  constructor(private readonly repo: UserRepository) {}

  findById(id: string): Promise<User | undefined> {
    return this.repo.findById(id);
  }

  save(user: User): Promise<void> {
    return this.repo.save(user);
  }

  delete(id: string): Promise<void> {
    return this.repo.delete(id);
  }
}

interface User { id: string; email: string }
