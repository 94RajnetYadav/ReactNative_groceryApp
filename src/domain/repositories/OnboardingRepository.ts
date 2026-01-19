import { OnboardingItem } from "../entities/OnboardingItem";

export interface OnboardingRepository {
  getOnboardingData(): OnboardingItem[];
}
