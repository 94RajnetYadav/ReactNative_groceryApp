import { useState } from 'react';

type UseLoginViewModelProps = {
  onLoginSuccess?: () => void; // 👈 optional
};
export const useLoginViewModel = ({
  onLoginSuccess,
}: UseLoginViewModelProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [phonenumber, setPhonenumber] = useState(false);

  const onLogin = () => {
    // ✅ API call / validation here
    if (email && password) {
      console.log('Login success');
      onLoginSuccess?.(); // 🔥 THIS triggers BottomTab
    }
  };

  return {
    email,
    password,
    rememberMe,
    setEmail,
    setPassword,
    setRememberMe,
    phonenumber,
    setPhonenumber,
    onLogin,
  };
};
