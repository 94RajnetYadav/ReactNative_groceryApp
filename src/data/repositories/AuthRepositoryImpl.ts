import { AuthRepository } from '../../domain/usecases/SendResetLinkUseCase';

export class AuthRepositoryImpl implements AuthRepository {
  async sendResetLink(email: string): Promise<void> {
    console.log('Reset link sent to:', email);
    // API call will go here
  }
}
