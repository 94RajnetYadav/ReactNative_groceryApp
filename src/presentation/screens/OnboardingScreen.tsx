import React, { useRef } from 'react';
import { View, FlatList, StyleSheet, Dimensions } from 'react-native';
import { OnboardingRepositoryImpl } from '../../data/repositories/OnboardingRepositoryImpl';
import { GetOnboardingUseCase } from '../../domain/usecases/GetOnboardingUseCase';
import { useOnboardingViewModel } from '../viewmodels/OnboardingViewModel';
import { OnboardingItemView } from '../components/OnboardingItemView';
import { AppButton } from '../components/AppButton';
import { AppColors } from '../../core/theme/Colors';

const { height } = Dimensions.get('window');

const repository = new OnboardingRepositoryImpl();
const useCase = new GetOnboardingUseCase(repository);

const OnboardingScreen = ({ onFinish }: any) => {
  const flatListRef = useRef(null);

  const { onboardingData, currentIndex, setCurrentIndex } =
    useOnboardingViewModel(useCase);

  return (
    <View style={styles.container}>
      {/* Fullscreen Onboarding */}
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        onMomentumScrollEnd={e => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x /
              e.nativeEvent.layoutMeasurement.width,
          );
          setCurrentIndex(index);
        }}
        renderItem={({ item }) => <OnboardingItemView item={item} />}
      />

      {/* Floating Button (Stack equivalent) */}
      <View style={styles.buttonContainer}>
        <AppButton title="Get started" onPress={onFinish} />
      </View>
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    left: 16,
    right: 16,
  },
});
