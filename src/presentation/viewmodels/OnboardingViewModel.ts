import { useState } from 'react';
import { GetOnboardingUseCase } from '../../domain/usecases/GetOnboardingUseCase';
import { OnboardingItem } from '../../domain/entities/OnboardingItem';

export const useOnboardingViewModel = (
  getOnboardingUseCase: GetOnboardingUseCase,
) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const onboardingData: OnboardingItem[] = getOnboardingUseCase.execute();
  return {
    onboardingData,
    currentIndex,
    setCurrentIndex,
  };
};
