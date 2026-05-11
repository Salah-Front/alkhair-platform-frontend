import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/auth.service';
import toast from 'react-hot-toast';
import { useGoogleLogin } from '@react-oauth/google';

const Login = () => {
  const [view, setView] = useState('login'); // 'login', 'register', 'forgot', 'otp'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedRole, setSelectedRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const navigate = useNavigate();
  const { login, googleLogin } = useAuth();

  // ============================================================================
  // GOOGLE AUTHENTICATION INTEGRATION
  // ============================================================================
  const handleGoogleSuccess = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const data = await googleLogin(tokenResponse.access_token);
        toast.success('تم تسجيل الدخول بحساب Google بنجاح');
        
        const role = data?.user?.role?.toLowerCase() || data?.role?.toLowerCase() || 'user';
        if (role === 'admin') navigate('/admin');
        else if (role === 'beneficiary') navigate('/beneficiary');
        else navigate('/user');
      } catch (error) {
        // ----------------------------------------------------------------------
        // TEMPORARY FRONTEND FALLBACK LOGIC
        // Ideal Solution: The backend's /api/Auth/google-login endpoint should 
        // natively handle "Upsert" (Create if not exists) using the Google Token.
        // Currently, it returns an error if the user doesn't exist.
        // This fallback intercepts the error, fetches the Google profile, 
        // auto-registers the user, and retries the login.
        // ----------------------------------------------------------------------
        console.warn('Google account not found. Attempting auto-registration...', error);
        
        try {
          toast.loading('جاري استخراج البيانات لإنشاء حساب جديد...', { id: 'googleAuth' });
          // 1. Fetch User Data directly from Google
          const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
          }).then(res => res.json());

          if (!userInfo.email) throw new Error('Failed to extract email');

          // 2. Register the user automatically
          await authService.register({
            fullName: userInfo.name || 'مستخدم Google',
            email: userInfo.email,
            phone: '0000000000', // Placeholder as Google doesn't provide phone
            password: `GgUser#${Math.random().toString(36).slice(-8)}`, // Secure random string
            role: 1 // Default to 'User' role (integer 1)
          });

          // 3. Retry Google Login
          toast.loading('جاري تسجيل الدخول...', { id: 'googleAuth' });
          const data = await googleLogin(tokenResponse.access_token);
          toast.success('تم إنشاء الحساب وتسجيل الدخول بنجاح!', { id: 'googleAuth' });
          
          navigate('/user');
        } catch (regError) {
          console.error('Google auto-registration failed:', regError);
          toast.error('فشل إنشاء الحساب التلقائي. يرجى التسجيل يدوياً.', { id: 'googleAuth' });
        }
      } finally {
        setLoading(false);
      }
    },
    onError: () => {
      toast.error('حدث خطأ أثناء محاولة الاتصال بـ Google');
    }
  });

  const handleAppleClick = () => {
    toast.error('عذراً، تسجيل الدخول عبر Apple غير مدعوم حالياً من الخادم. يرجى توفير نقطة نهاية /api/Auth/apple-login في الباك اند.', { duration: 5000 });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login({ email, password });
      toast.success('تم تسجيل الدخول بنجاح');
      
      const role = data?.user?.role?.toLowerCase() || data?.role?.toLowerCase() || selectedRole;
      if (role === 'admin') navigate('/admin');
      else if (role === 'beneficiary') navigate('/beneficiary');
      else navigate('/user');
    } catch (error) {
      console.error('Login error', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'فشل تسجيل الدخول. تأكد من بياناتك.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Map role string to backend enum integer
      const roleMap = {
        'admin': 0,
        'user': 1,
        'beneficiary': 2
      };
      const numericRole = roleMap[selectedRole.toLowerCase()] ?? 1;

      await authService.register({ 
        fullName, 
        email, 
        phone, 
        password, 
        role: numericRole 
      });
      toast.success('تم إنشاء الحساب بنجاح');
      setView('otp');
    } catch (error) {
      console.error('Register error', error);
      // Handle ASP.NET Identity or Validation errors
      const errors = error.response?.data?.errors;
      if (errors) {
        const firstError = Object.values(errors)[0];
        toast.error(Array.isArray(firstError) ? firstError[0] : firstError);
      } else {
        toast.error(error.response?.data?.message || 'فشل إنشاء الحساب.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Auto focus next
    if (element.value && element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    const newOtp = [...otp];
    pastedData.forEach((char, index) => {
      if (!isNaN(char) && index < 6) {
        newOtp[index] = char;
      }
    });
    setOtp(newOtp);
    // Focus last or next available
    const lastIndex = Math.min(pastedData.length, 5);
    const inputs = document.querySelectorAll('.otp-input');
    if (inputs[lastIndex]) inputs[lastIndex].focus();
  };

  const handleOtpVerify = async (e) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length < 6) {
      toast.error('يرجى إدخال رمز التحقق كاملاً (6 أرقام)');
      return;
    }

    setLoading(true);
    try {
      await authService.verifyOtp({ email, otpCode });
      toast.success('تم التحقق من الحساب بنجاح');
      setView('login');
    } catch (error) {
      console.error('OTP Error', error);
      toast.error(error.response?.data?.message || 'رمز التحقق غير صحيح');
    } finally {
      setLoading(false);
    }
  };

  const renderView = () => {
    switch (view) {
      case 'login':
        return (
          <main className="min-h-screen w-full flex">
            {/* Form Section */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-gutter sm:p-margin-mobile lg:p-margin-desktop bg-surface z-10 relative">
              <div className="w-full max-w-md mx-auto space-y-8">
                <div className="text-center space-y-4">
                  <h1 className="font-display-lg text-display-lg text-primary">منصة الخير والتطوع</h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">مرحباً بك مجدداً. بادر بالعطاء، اصنع أثراً.</p>
                </div>
                <form className="space-y-6" onSubmit={handleLogin}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="font-body-md text-body-md text-on-surface font-semibold block" htmlFor="email">البريد الإلكتروني</label>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline">mail</span>
                        <input 
                          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-3 px-12 focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-on-surface placeholder:text-outline-variant font-body-md text-body-md outline-none" 
                          dir="ltr" 
                          id="email" 
                          placeholder="admin@test.com" 
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="font-body-md text-body-md text-on-surface font-semibold block" htmlFor="password">كلمة المرور</label>
                        <button type="button" onClick={() => setView('forgot')} className="font-body-md text-body-md text-primary hover:text-primary-container transition-colors">هل نسيت كلمة المرور؟</button>
                      </div>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline">lock</span>
                        <input 
                          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-3 px-12 focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-on-surface placeholder:text-outline-variant font-body-md text-body-md outline-none" 
                          dir="ltr" 
                          id="password" 
                          placeholder="••••••••" 
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                  <button disabled={loading} className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline-sm text-headline-sm rounded-lg py-4 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 ease-in-out disabled:opacity-70" type="submit">
                    {loading ? 'جاري الدخول...' : 'تسجيل الدخول'}
                  </button>
                </form>

                {/* Quick Role Login Buttons */}
                <div className="space-y-4">
                  <div className="relative flex items-center py-2">
                    <div className="flex-grow border-t border-outline-variant/30"></div>
                    <span className="flex-shrink-0 mx-4 text-outline font-label-caps text-[10px] tracking-widest uppercase opacity-60">دخول سريع للأدوار</span>
                    <div className="flex-grow border-t border-outline-variant/30"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setSelectedRole('user')}
                      className={`flex items-center justify-center gap-2 border rounded-xl py-3 px-4 transition-all group ${
                        selectedRole === 'user' 
                        ? 'border-primary bg-primary/10 text-primary shadow-sm' 
                        : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">volunteer_activism</span>
                      <span className="font-bold text-sm">متبرع / متطوع</span>
                    </button>
                    <button 
                      onClick={() => setSelectedRole('beneficiary')}
                      className={`flex items-center justify-center gap-2 border rounded-xl py-3 px-4 transition-all group ${
                        selectedRole === 'beneficiary' 
                        ? 'border-secondary bg-secondary/10 text-secondary shadow-sm' 
                        : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
                      }`}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">health_and_safety</span>
                      <span className="font-bold text-sm">مستفيد</span>
                    </button>
                  </div>
                </div>
                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-outline-variant/50"></div>
                  <span className="flex-shrink-0 mx-4 text-outline font-body-md text-body-md">أو سجل الدخول عبر</span>
                  <div className="flex-grow border-t border-outline-variant/50"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => handleGoogleSuccess()} type="button" disabled={loading} className="flex items-center justify-center space-x-2 space-x-reverse border border-outline-variant rounded-lg py-3 hover:bg-surface-container-lowest transition-colors bg-surface-container-lowest shadow-sm text-on-surface font-body-md text-body-md disabled:opacity-50">
                    <svg className="w-5 h-5 text-on-surface" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                    </svg>
                    <span>Google</span>
                  </button>
                  <button onClick={handleAppleClick} type="button" disabled={loading} className="flex items-center justify-center space-x-2 space-x-reverse border border-outline-variant rounded-lg py-3 hover:bg-surface-container-lowest transition-colors bg-surface-container-lowest shadow-sm text-on-surface font-body-md text-body-md disabled:opacity-50">
                    <svg className="w-5 h-5 text-on-surface" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.15 2.95.97 3.67 2.06-3.3 1.83-2.73 6.35.5 7.64-.78 1.49-1.63 2.72-2.82 3.31zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"></path>
                    </svg>
                    <span>Apple</span>
                  </button>
                </div>
                <p className="text-center font-body-md text-body-md text-on-surface-variant pt-4">
                  ليس لديك حساب؟ <button type="button" onClick={() => setView('register')} className="text-primary font-semibold hover:text-primary-container transition-colors">سجل الآن</button>
                </p>
              </div>
            </div>
            {/* Image Section */}
            <div className="hidden lg:block lg:w-1/2 relative bg-surface-variant">
              <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7NSjg-1cOd0f5p2QYOiZzG53MygvE8wQUoJ9jUy1M_2oOTiO9AyoUyPAXQpYACWPaVRu3odZrLVIYMbjZCu9G7vQuZ_xkZIVKb8moXx-fVMeN1UUSRgPdNJIJEm25kwZmBxzut1feinvItbzjMq1YmWOdNqojhgDTAwYEtIMAkopANgemOa7SeVSL-BfheM3xW2Wvqulz4ND2a-zojjowVM3HgNGeMS3zyyIYiEB401YYkvhZ0XxQ3IaUrWW5H-ttlP7fAFd5QlTE')"}}></div>
              <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent"></div>
            </div>
          </main>
        );
      case 'register':
        return (
          <main className="w-full min-h-screen flex grid grid-cols-1 lg:grid-cols-2">
            <section className="hidden lg:block cinematic-bg" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYFX41pSaXtSiWZHM2WMUbuSeiHzuudhSmY4AkAHqxX9Wa4esTqB_O2uZ8elUxc4msftQqwFvmjI0qgq2BpmkVWURZIqZ1bAb01gZ37ESkEzG4BWSjdAIjg6iaiTpd99FO80tUlU2FgZhq5DWhtT1PzKrBvqEng57flhI4NKf67gWSWiStfvPp4ZjLr-WGRkMjLK3aosqr1psqH-HYDsnlE2YTLxFIQXw3hxfccp-NRrdhvrSODK5g142CF14np9OExV09anNw5Fii')"}}>
              <div className="content-z h-full flex flex-col justify-between p-section-padding">
                <div>
                  <h1 className="font-display-xl text-display-xl text-white mb-4">منصة الخير والتطوع</h1>
                  <p className="font-body-lg text-body-lg text-surface-container-high max-w-md">انضم إلينا في رحلة العطاء. كل مساهمة تصنع فارقاً، وكل جهد يثمر أملاً.</p>
                </div>
                <div className="glass-panel p-8 rounded-xl max-w-sm bg-white/10 border-white/20">
                  <p className="font-body-md text-body-md text-white/90 italic">"العطاء ليس مجرد تبرع، بل هو استثمار في الإنسانية."</p>
                </div>
              </div>
            </section>
            <section className="flex items-center justify-center p-margin-mobile lg:p-margin-desktop bg-surface">
              <div className="w-full max-w-md">
                <div className="text-center mb-10 lg:text-right">
                  <span className="material-symbols-outlined text-primary text-5xl mb-4 lg:hidden">volunteer_activism</span>
                  <h2 className="font-headline-md text-headline-md text-on-surface mb-2">إنشاء حساب جديد</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">مرحباً بك في مجتمع الخير. يرجى ملء البيانات أدناه.</p>
                </div>
                <form className="space-y-6" onSubmit={handleRegister}>
                  <div>
                    <label className="block font-body-md text-body-md text-on-surface mb-2" htmlFor="fullName">الاسم الكامل</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none">person</span>
                      <input value={fullName} onChange={(e) => setFullName(e.target.value)} required className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary text-on-surface font-body-md text-body-md py-3 pr-10 pl-4 rounded-t-DEFAULT transition-colors duration-300 outline-none placeholder:text-outline-variant" id="fullName" placeholder="أحمد المحسن" type="text"/>
                    </div>
                  </div>
                  <div>
                    <label className="block font-body-md text-body-md text-on-surface mb-2" htmlFor="email">البريد الإلكتروني</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none">mail</span>
                      <input value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary text-on-surface font-body-md text-body-md py-3 pr-10 pl-4 rounded-t-DEFAULT transition-colors duration-300 outline-none placeholder:text-outline-variant text-right" dir="ltr" id="email" placeholder="ahmed@example.com" type="email"/>
                    </div>
                  </div>
                  <div>
                    <label className="block font-body-md text-body-md text-on-surface mb-2" htmlFor="phone">رقم الهاتف</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none">call</span>
                      <input value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary text-on-surface font-body-md text-body-md py-3 pr-10 pl-4 rounded-t-DEFAULT transition-colors duration-300 outline-none placeholder:text-outline-variant text-right" dir="ltr" id="phone" placeholder="+966 50 000 0000" type="tel"/>
                    </div>
                  </div>
                  <div>
                    <label className="block font-body-md text-body-md text-on-surface mb-2" htmlFor="password">كلمة المرور</label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none">lock</span>
                      <input value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary text-on-surface font-body-md text-body-md py-3 pr-10 pl-4 rounded-t-DEFAULT transition-colors duration-300 outline-none placeholder:text-outline-variant text-right" dir="ltr" id="password" placeholder="••••••••" type="password"/>
                    </div>
                  </div>
                  <button disabled={loading} className="w-full bg-primary hover:bg-primary-container text-on-primary font-headline-sm text-headline-sm py-4 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex justify-center items-center gap-2 mt-8 disabled:opacity-70" type="submit">
                    {loading ? 'جاري الإنشاء...' : 'إنشاء حساب'}
                    <span className="material-symbols-outlined text-lg">arrow_left_alt</span>
                  </button>
                </form>
                <div className="mt-8 text-center">
                  <p className="font-body-md text-body-md text-on-surface-variant">لديك حساب بالفعل؟ <button type="button" onClick={() => setView('login')} className="text-primary font-bold hover:text-primary-container transition-colors">تسجيل الدخول</button></p>
                </div>
              </div>
            </section>
          </main>
        );
      case 'forgot':
        return (
          <main className="w-full min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-surface">
            <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary-fixed/20 blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-tertiary-fixed/20 blur-[80px] pointer-events-none"></div>
            <div className="relative z-10 w-full max-w-md px-margin-mobile">
              <div className="bg-surface/80 backdrop-blur-2xl rounded-2xl shadow-lg border border-outline-variant/30 p-8 md:p-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary-container/10 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">lock_reset</span>
                </div>
                <h1 className="font-headline-md text-headline-md text-primary mb-3">نسيت كلمة المرور؟</h1>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8 max-w-[280px]">أدخل بريدك الإلكتروني لإرسال رابط استعادة الحساب</p>
                <form className="w-full space-y-6" onSubmit={async (e) => { 
                  e.preventDefault(); 
                  setLoading(true);
                  try {
                    await authService.forgotPassword(email);
                    toast.success('تم إرسال رابط استعادة الحساب');
                    setView('otp');
                  } catch (err) {
                    toast.error(err.response?.data?.message || 'حدث خطأ');
                  } finally {
                    setLoading(false);
                  }
                }}>
                  <div className="relative text-right">
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute right-4 text-outline-variant">mail</span>
                      <input className="w-full bg-surface-container-lowest border-b-2 border-outline-variant/50 focus:border-primary px-4 py-3 pr-12 rounded-t-lg outline-none transition-colors duration-300 font-body-md text-body-md text-on-surface placeholder:text-outline-variant" placeholder="البريد الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} required type="email"/>
                    </div>
                  </div>
                  <button disabled={loading} className="w-full bg-primary hover:bg-primary/90 text-on-primary font-body-lg text-body-lg py-3 px-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-70" type="submit">
                    <span>{loading ? 'جاري الإرسال...' : 'إرسال الرابط'}</span>
                    <span className="material-symbols-outlined text-xl">send</span>
                  </button>
                </form>
                <div className="mt-8 pt-6 border-t border-outline-variant/20 w-full">
                  <button type="button" onClick={() => setView('login')} className="inline-flex items-center justify-center gap-2 text-primary hover:text-primary-container font-label-caps text-label-caps transition-colors duration-300">
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    <span>العودة إلى تسجيل الدخول</span>
                  </button>
                </div>
              </div>
            </div>
          </main>
        );
      case 'otp':
        return (
          <main className="w-full min-h-screen flex items-center justify-center bg-surface">
            <div className="w-full max-w-md px-margin-mobile md:px-0">
              <div className="bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/30 p-8 md:p-12 backdrop-blur-2xl">
                <div className="flex justify-center mb-8">
                  <div className="w-16 h-16 bg-primary-container/20 rounded-full flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-4xl">lock_open</span>
                  </div>
                </div>
                <div className="text-center mb-8">
                  <h1 className="font-headline-md text-headline-md text-on-surface mb-2">رمز التحقق</h1>
                  <p className="font-body-md text-body-md text-on-surface-variant">تم إرسال رمز التحقق إلى بريدك الإلكتروني</p>
                  <p className="font-body-md text-body-md text-primary mt-1 font-semibold" dir="ltr">{email || 'user@example.com'}</p>
                </div>
                <form onSubmit={handleOtpVerify}>
                  <div className="flex justify-center gap-2 md:gap-3 mb-8" dir="ltr">
                    {otp.map((data, index) => (
                      <input 
                        key={index} 
                        className="otp-input w-10 h-14 md:w-12 md:h-16 text-center font-headline-md text-headline-md bg-surface border-b-2 border-outline-variant focus:border-primary focus:bg-surface-bright focus:ring-0 transition-colors duration-300 rounded-t-lg outline-none" 
                        maxLength="1" 
                        placeholder="-" 
                        type="text"
                        value={data}
                        onChange={e => handleOtpChange(e.target, index)}
                        onFocus={e => e.target.select()}
                        onPaste={handleOtpPaste}
                      />
                    ))}
                  </div>
                  <button disabled={loading} className="w-full bg-primary text-on-primary font-body-lg text-body-lg font-semibold py-4 rounded-lg shadow-sm hover:bg-on-primary-fixed-variant hover:scale-[1.02] transition-all duration-300 disabled:opacity-70" type="submit">
                    {loading ? 'جاري التحقق...' : 'التحقق'}
                  </button>
                </form>
                <div className="mt-8 text-center">
                  <p className="font-body-md text-body-md text-on-surface-variant">لم تستلم الرمز؟ <span className="text-primary font-semibold ml-1 cursor-pointer">إعادة إرسال</span></p>
                  <button type="button" onClick={() => setView('login')} className="inline-block mt-6 text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center gap-2 font-body-md text-body-md w-full">
                    <span className="material-symbols-outlined">arrow_forward</span>
                    العودة لتسجيل الدخول
                  </button>
                </div>
              </div>
            </div>
          </main>
        );
      default:
        return null;
    }
  };

  return renderView();
};

export default Login;
