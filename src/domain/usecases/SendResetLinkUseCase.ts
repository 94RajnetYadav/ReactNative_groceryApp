export interface AuthRepository {
  sendResetLink(email: string): Promise<void>;
}

export class SendResetLinkUseCase {
  constructor(private repository: AuthRepository) {}

  execute(email: string) {
    return this.repository.sendResetLink(email);
  }
}
