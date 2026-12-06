const readNumber = (key: string, fallback: number): number => {
  const raw = process.env[key];
  if (raw === undefined || raw.trim() === '') {
    return fallback;
  }
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`Environment variable ${key} must be a positive number, received: ${raw}`);
  }
  return value;
};

const readOptional = (key: string): string | undefined => {
  const raw = process.env[key];
  return raw === undefined || raw.trim() === '' ? undefined : raw;
};

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://app.wingify.com',
  loginPath: '/#/login',
  headless: process.env.HEADLESS === 'true',
  browserChannel: process.env.BROWSER_CHANNEL ?? 'chrome',
  actionTimeoutMs: readNumber('ACTION_TIMEOUT_MS', 15000),
  navigationTimeoutMs: readNumber('NAVIGATION_TIMEOUT_MS', 45000),
  loginResultTimeoutMs: readNumber('LOGIN_RESULT_TIMEOUT_MS', 20000),
  validEmail: readOptional('WINGIFY_EMAIL'),
  validPassword: readOptional('WINGIFY_PASSWORD'),
} as const;

export const expectedUi = {
  title: 'Login - Wingify',
  emailLabel: 'Email address',
  emailPlaceholder: 'Enter email ID',
  passwordLabel: 'Password',
  passwordPlaceholder: 'Enter password',
  rememberMeLabel: 'Remember me',
  signInButton: 'Sign in',
  forgotPassword: 'Forgot Password?',
  googleSignIn: 'Sign in with Google',
  ssoSignIn: 'Sign in using SSO',
  passkeySignIn: 'Sign in with Passkey',
  freeTrial: 'Start a free trial',
  passwordToggleAriaLabel: 'Toggle password visibility',
  invalidLoginMessage: 'Your email, password, IP address or location did not match',
} as const;
