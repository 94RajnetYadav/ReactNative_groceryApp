import { OnboardingRepository } from "../repositories/OnboardingRepository";
import { OnboardingItem } from "../entities/OnboardingItem";

export class GetOnboardingUseCase {
  constructor(private repository: OnboardingRepository) {}

  execute(): OnboardingItem[] {
    return this.repository.getOnboardingData();
  }
}
