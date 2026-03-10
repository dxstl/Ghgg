import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [user, setUser] = useState(null);
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);

  const handleLogin = () => {
    // Simulate login
    setUser({ name: 'User' });
    setStep(2);
  };

  const verifyOtp = () => {
    // Simulate OTP verification
    setStep(3);
  };

  const completeOnboarding = () => {
    // Simulate onboarding completion
    setStep(4);
  };

  return (
    <div className="App" dir="rtl">
      <h1>تتبع العادات Night Brain</h1>
      {step === 1 && (
        <div>
          <h2>تسجيل الدخول</h2>
          <button onClick={handleLogin}>تسجيل الدخول</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <h2>التحقق من OTP</h2>
          <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} />
          <button onClick={verifyOtp}>تحقق</button>
        </div>
      )}
      {step === 3 && (
        <div>
          <h2>مرحبا بك في التطبيق!</h2>
          <button onClick={completeOnboarding}>اكمال</button>
        </div>
      )}
      {step === 4 && (
        <div>
          <h2>تتبع العادات</h2>
          {/* Habit tracking features here */}
        </div>
      )}
    </div>
  );
};

export default App;