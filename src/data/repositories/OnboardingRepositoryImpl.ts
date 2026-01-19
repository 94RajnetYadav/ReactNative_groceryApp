import { OnboardingRepository } from '../../domain/repositories/OnboardingRepository';
import { OnboardingItem } from '../../domain/entities/OnboardingItem';
import { IMAGES, IMAGESONBORDING } from '../../utils/Images';

export class OnboardingRepositoryImpl implements OnboardingRepository {
  getOnboardingData(): OnboardingItem[] {
    return [
      {
        id: '1',
        title: 'Get Discounts\nOn All Products',
        description:
          'Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy',
        image: IMAGESONBORDING.screen1,
      },
      {
        id: '2',
        title: 'Get Discounts\nOn All Products',
        description:
          'Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy',
        image: IMAGESONBORDING.screen2,
      },
      {
        id: '3',
        title: 'Get Discounts\nOn All Products',
        description:
          'Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy',
        image: IMAGESONBORDING.screen3,
      },
      {
        id: '4',
        title: 'Get Discounts\nOn All Products',
        description:
          'Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy',
        image: IMAGESONBORDING.screen4,
      },
      {
        id: '5',
        title: 'Get Discounts\nOn All Products',
        description:
          'Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy',
        image: IMAGESONBORDING.screen5,
      },
      {
        id: '6',
        title: 'Get Discounts\nOn All Products',
        description:
          'Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy',
        image: IMAGESONBORDING.screen6,
      },
      {
        id: '7',
        title: 'Get Discounts\nOn All Products',
        description:
          'Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam nonumy',
        image: IMAGESONBORDING.screen7,
      },
    ];
  }
}
