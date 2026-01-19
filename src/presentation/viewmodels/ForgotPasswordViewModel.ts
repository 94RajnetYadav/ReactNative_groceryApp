import { useState } from 'react';
import { SendResetLinkUseCase } from '../../domain/usecases/SendResetLinkUseCase';


export const useForgotPasswordViewModel = (useCase: SendResetLinkUseCase) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const onSendLink = async () => {
    if (!email) return;
    setLoading(true);
    await useCase.execute(email);
    setLoading(false);
  };

  return {
    email,
    setEmail,
    loading,
    onSendLink,
  };
};
