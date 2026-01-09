import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, Phone, MessageSquare, Eye, EyeOff } from 'lucide-react';
import './AuthPage.css';

const AuthPage = () => {
    const [authMethod, setAuthMethod] = useState('email'); // 'email' or 'phone' (Only for Register)
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', phoneNumber: '', otp: '' });
    const [error, setError] = useState('');
    const [verificationId, setVerificationId] = useState('');
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { login, register, googleSignIn, phoneSignIn, setUpRecaptcha, linkPhoneWithPassword } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/';

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleGoogleSignIn = async () => {
        try {
            await googleSignIn();
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.message);
        }
    };

    const handlePhoneRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (showOtpInput) {
            // Step 2: Verify OTP and Link Password
            if (!window.confirmationResult) {
                setError("Session expired. Please request OTP again.");
                return;
            }
            if (!formData.password) {
                setError("Please set a password for your account.");
                return;
            }
            try {
                const result = await window.confirmationResult.confirm(formData.otp);

                // Check if user already has a password set (is already registered fully)
                const isPasswordLinked = result.user.providerData.some(p => p.providerId === 'password');
                if (isPasswordLinked) {
                    setError('This phone number is already registered. Please login instead.');
                    return;
                }

                // Now link the password to this phone user
                await linkPhoneWithPassword(result.user, formData.password);
                navigate(from, { replace: true });
            } catch (err) {
                console.error(err);
                if (err.code === 'auth/email-already-in-use' || err.code === 'auth/credential-already-in-use' || err.code === 'auth/account-exists-with-different-credential') {
                    setError('This phone number is already registered. Please login instead.');
                } else {
                    setError("Error completing registration. " + err.message);
                }
            }
        } else {
            // Step 1: Send OTP
            let phoneNumber = formData.phoneNumber;
            if (!phoneNumber) return setError("Phone number is required");
            if (!formData.password) return setError("Please enter a password for future logins");

            // Auto-format
            if (!phoneNumber.startsWith('+')) {
                phoneNumber = '+91' + phoneNumber;
            }

            try {
                setUpRecaptcha('recaptcha-container');
                const confirmationResult = await phoneSignIn(phoneNumber);
                window.confirmationResult = confirmationResult;
                setVerificationId(confirmationResult.verificationId);
                setShowOtpInput(true);
            } catch (err) {
                console.error(err);
                setError(err.message);
            }
        }
    };

    const handleUnifiedLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            // formData.email here is treated as "Identifier" (Email or Phone)
            await login(formData.email, formData.password);
            navigate(from, { replace: true });
        } catch (err) {
            setError("Login failed. Check your credentials.");
            console.error(err);
        }
    };

    const handleEmailRegister = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (!formData.name) return setError('Name is required');
            await register(formData.name, formData.email, formData.password, formData.phoneNumber);
            navigate(from, { replace: true });
        } catch (err) {
            console.error(err);
            if (err.code === 'auth/email-already-in-use') {
                setError('An account with this email already exists. Please login instead.');
            } else if (err.code === 'auth/weak-password') {
                setError('Password should be at least 6 characters.');
            } else {
                setError(err.message);
            }
        }
    };

    return (
        <Layout>
            <div className="container section auth-page-container">
                <div className="auth-card glass-panel animate-slide-up">
                    <div className="auth-header">
                        <h2 className="text-3xl font-bold mb-2">
                            {isLogin
                                ? 'Welcome Back'
                                : (authMethod === 'email' ? 'Create Account' : 'Register with Phone')}
                        </h2>
                        <p className="text-muted">
                            {isLogin
                                ? 'Sign in with Email or Phone'
                                : 'Join us to plan your perfect journeys'}
                        </p>
                    </div>

                    {/* Show Tabs ONLY for Registration */}
                    {!isLogin && (
                        <div className="flex gap-4 mb-6 justify-center">
                            <button
                                className={`tab-btn ${authMethod === 'email' ? 'tab-btn-active' : 'tab-btn-inactive'}`}
                                onClick={() => { setAuthMethod('email'); setError(''); setShowOtpInput(false); }}
                            >
                                Email
                            </button>
                            <button
                                className={`tab-btn ${authMethod === 'phone' ? 'tab-btn-active' : 'tab-btn-inactive'}`}
                                onClick={() => { setAuthMethod('phone'); setError(''); }}
                            >
                                Phone
                            </button>
                        </div>
                    )}

                    {isLogin ? (
                        // UNIFIED LOGIN FORM
                        <form onSubmit={handleUnifiedLogin} className="auth-form">
                            <div className="form-group">
                                <label className="form-label">Email or Phone Number</label>
                                <div className="input-wrapper">
                                    <User size={18} className="input-icon" />
                                    <input
                                        type="text"
                                        name="email"
                                        className="form-input"
                                        placeholder="user@example.com or +91 98765..."
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <div className="input-wrapper">
                                    <Lock size={18} className="input-icon" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        className="form-input password-input"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                                    </button>
                                </div>
                            </div>
                            {error && <div className="auth-error animate-shake">{error}</div>}
                            <Button type="submit" className="w-full mt-4">
                                Sign In <ArrowRight size={18} className="ml-2" />
                            </Button>
                        </form>
                    ) : (
                        // REGISTRATION FORMS
                        <div key={authMethod} className="animate-fade-in w-full">
                            {authMethod === 'email' ? (
                                <form onSubmit={handleEmailRegister} className="auth-form">
                                    <div className="form-group animate-fade-in">
                                        <label className="form-label">Full Name</label>
                                        <div className="input-wrapper">
                                            <User size={18} className="input-icon" />
                                            <input
                                                type="text"
                                                name="name"
                                                className="form-input"
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email Address</label>
                                        <div className="input-wrapper">
                                            <Mail size={18} className="input-icon" />
                                            <input
                                                type="email"
                                                name="email"
                                                className="form-input"
                                                placeholder="name@example.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Password</label>
                                        <div className="input-wrapper">
                                            <Lock size={18} className="input-icon" />
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                name="password"
                                                className="form-input password-input"
                                                placeholder="••••••••"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                            />
                                            <button
                                                type="button"
                                                className="password-toggle"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                                            </button>
                                        </div>
                                    </div>
                                    {error && <div className="auth-error animate-shake">{error}</div>}
                                    <Button type="submit" className="w-full mt-4">
                                        Sign Up <ArrowRight size={18} className="ml-2" />
                                    </Button>
                                </form>
                            ) : (
                                <form onSubmit={handlePhoneRegister} className="auth-form">
                                    {!showOtpInput ? (
                                        <>
                                            <div className="form-group">
                                                <label className="form-label">Phone Number</label>
                                                <div className="input-wrapper">
                                                    <Phone size={18} className="input-icon" />
                                                    <input
                                                        type="tel"
                                                        name="phoneNumber"
                                                        className="form-input"
                                                        placeholder="+91 98765 43210"
                                                        value={formData.phoneNumber}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Set Password</label>
                                                <div className="input-wrapper">
                                                    <Lock size={18} className="input-icon" />
                                                    <input
                                                        type={showPassword ? "text" : "password"}
                                                        name="password"
                                                        className="form-input password-input"
                                                        placeholder="••••••••"
                                                        value={formData.password}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                    <button
                                                        type="button"
                                                        className="password-toggle"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                    >
                                                        {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                                                    </button>
                                                </div>
                                                <p className="text-xs text-muted mt-1">You will use this password to login next time.</p>
                                            </div>
                                            <div id="recaptcha-container" className="mt-4"></div>
                                        </>
                                    ) : (
                                        <div className="form-group animate-fade-in">
                                            <label className="form-label">Verification Code</label>
                                            <div className="input-wrapper">
                                                <MessageSquare size={18} className="input-icon" />
                                                <input
                                                    type="text"
                                                    name="otp"
                                                    className="form-input"
                                                    placeholder="123456"
                                                    value={formData.otp}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                    )}
                                    {error && <div className="auth-error animate-shake">{error}</div>}
                                    <Button type="submit" className="w-full mt-4">
                                        {showOtpInput ? 'Verify & Register' : 'Send OTP'}
                                        <ArrowRight size={18} className="ml-2" />
                                    </Button>
                                </form>
                            )}
                        </div>
                    )}

                    {/* Google Login - Only show if not OTP step to avoid clutter */}
                    {!showOtpInput && (
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full my-4 flex items-center justify-center gap-2"
                            onClick={handleGoogleSignIn}
                        >
                            {/* Google SVG */}
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            {isLogin ? 'Sign in with Google' : 'Sign up with Google'}
                        </Button>
                    )}

                    <div className="auth-footer text-center">
                        <p className="text-sm text-gray-600">
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <button
                                className="text-primary font-bold hover:underline"
                                onClick={() => { setIsLogin(!isLogin); setError(''); setShowOtpInput(false); }}
                            >
                                {isLogin ? 'Register' : 'Login'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default AuthPage;
