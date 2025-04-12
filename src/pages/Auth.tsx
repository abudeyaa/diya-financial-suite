
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState('ar');
  const { signIn, user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if user is already logged in
    if (user) {
      navigate('/');
    }
    
    // Get language preference
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
  }, [user, navigate]);
  
  const isRTL = language === 'ar';
  
  const texts = {
    ar: {
      welcome: "مرحباً بك",
      signInDescription: "قم بتسجيل الدخول للوصول إلى حسابك",
      signIn: "تسجيل الدخول",
      signUp: "إنشاء حساب",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      fullName: "الاسم الكامل",
      emailPlaceholder: "أدخل البريد الإلكتروني",
      passwordPlaceholder: "أدخل كلمة المرور",
      namePlaceholder: "أدخل الاسم الكامل",
      signingIn: "جاري تسجيل الدخول...",
      signingUp: "جاري إنشاء الحساب...",
      termsText: "بالاستمرار، أنت توافق على شروط الخدمة وسياسة الخصوصية",
      errors: {
        missingFields: "الرجاء إدخال البريد الإلكتروني وكلمة المرور",
        loginFailed: "فشل في تسجيل الدخول",
        signupNotImplemented: "ميزة التسجيل غير متاحة في هذا العرض التجريبي"
      },
      success: {
        loggedIn: "تم تسجيل الدخول بنجاح"
      }
    },
    en: {
      welcome: "Welcome",
      signInDescription: "Sign in to access your account",
      signIn: "Sign In",
      signUp: "Sign Up",
      email: "Email",
      password: "Password",
      fullName: "Full Name",
      emailPlaceholder: "Enter email address",
      passwordPlaceholder: "Enter password",
      namePlaceholder: "Enter full name",
      signingIn: "Signing in...",
      signingUp: "Signing up...",
      termsText: "By continuing, you agree to our Terms of Service and Privacy Policy.",
      errors: {
        missingFields: "Please enter both email and password",
        loginFailed: "Failed to sign in",
        signupNotImplemented: "Sign up feature is not implemented in this demo"
      },
      success: {
        loggedIn: "Successfully signed in"
      }
    }
  };
  
  const t = isRTL ? texts.ar : texts.en;
  
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({
        title: 'Error',
        description: t.errors.missingFields,
        variant: 'destructive',
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      const result = await signIn(email, password);
      
      if (result.success) {
        toast({
          title: 'Success',
          description: t.success.loggedIn,
        });
        navigate('/');
      } else {
        toast({
          title: 'Error',
          description: result.error || t.errors.loginFailed,
          variant: 'destructive',
        });
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || t.errors.loginFailed,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // This is just a placeholder - actual signup would be implemented in a real system
    toast({
      title: 'Info',
      description: t.errors.signupNotImplemented,
    });
  };
  
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">{t.welcome}</CardTitle>
          <CardDescription className="text-center">
            {t.signInDescription}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="signin">{t.signIn}</TabsTrigger>
              <TabsTrigger value="signup">{t.signUp}</TabsTrigger>
            </TabsList>
            
            <TabsContent value="signin">
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t.email}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    dir="ltr"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">{t.password}</Label>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder={t.passwordPlaceholder}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    dir="ltr"
                  />
                </div>
                
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? t.signingIn : t.signIn}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">{t.fullName}</Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="signup-email">{t.email}</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    dir="ltr"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="signup-password">{t.password}</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder={t.passwordPlaceholder}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    dir="ltr"
                  />
                </div>
                
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? t.signingUp : t.signUp}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-center border-t pt-4">
          <p className="text-sm text-gray-500">
            {t.termsText}
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Auth;
