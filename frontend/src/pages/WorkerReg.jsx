/**
 * WorkerReg — phone + name registration for workers.
 * Runs BEFORE onboarding so the worker account exists in the database
 * when they complete their profile.
 *
 * Flow:
 *   1. Enter phone → OTP (simulated)
 *   2. Enter name
 *   3. apiRegister(phone, name, 'worker') → JWT stored
 *   4. Navigate to onboard
 */
import { useState } from 'react';
import { Icon } from '../lib/icons';
import { useApp } from '../context/AppContext';
import { Brand, LangToggle, SpeakBtn } from '../components/Shared';
import { Avatar } from '../lib/avatar';
import { normalisePhone } from '../api/client';

export default function WorkerReg({ onNavigate }) {
  const { t, fa, setRole, showToast, liveMode, apiSignup, obTyped } = useApp();

  const [step,       setStep]       = useState(0);  // 0=phone, 1=name
  const [phone,      setPhone]      = useState('');
  const [name,       setName]       = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError,  setNameError]  = useState('');
  const [otpSent,    setOtpSent]    = useState(false);
  const [otp,        setOtp]        = useState('');
  const [otpError,   setOtpError]   = useState('');
  const [saving,     setSaving]     = useState(false);

  /* ── Validation ──────────────────────────────────────────────────────── */
  const validatePhone = () => {
    const digits = phone.replace(/\D/g, '');
    if (!digits) return t('Please enter your phone number.', 'لطفاً شماره تلفن خود را وارد کنید.');
    // Get the subscriber portion (strip leading 0 if present)
    // Valid inputs: 0700123456 (10 digits) or 700123456 (9 digits) or 7471173838 (10 — treat as 93+7 prefix? No.)
    // Afghan subscriber numbers are 9 digits: 7XX XXX XXX
    // User can type: 0700123456 (with 0) or 700123456 (without 0) — both valid
    const sub = digits.startsWith('0') ? digits.slice(1) : digits;
    if (sub.length < 9) return t('Phone number too short. Format: 0700 123456 or 700 123456', 'شماره کوتاه است. فرمت: ۰۷۰۰ ۱۲۳۴۵۶ یا ۷۰۰ ۱۲۳۴۵۶');
    if (sub.length > 9) return t('Phone number too long. Use 9 digits e.g. 700 123456 or 10 digits e.g. 0700 123456', 'شماره طولانی است. مثلاً: ۷۰۰ ۱۲۳۴۵۶ یا ۰۷۰۰ ۱۲۳۴۵۶');
    return '';
  };

  /* ── Step 0: phone → OTP ─────────────────────────────────────────────── */
  const handlePhoneNext = () => {
    const err = validatePhone();
    if (err) { setPhoneError(err); return; }
    setPhoneError('');
    setOtpSent(true);
    setTimeout(() => setOtp('1234'), 1500); // simulate delivery
  };

  const handleOtpVerify = () => {
    if (!otp) { setOtpError(t('Enter the OTP.', 'OTP را وارد کنید.')); return; }
    if (otp.length < 4) { setOtpError(t('OTP is 4 digits.', 'OTP ۴ رقم است.')); return; }
    setOtpError('');
    setStep(1);
  };

  /* ── Step 1: name → register → onboard ──────────────────────────────── */
  const handleNameNext = async () => {
    if (!name.trim()) { setNameError(t('Please enter your name.', 'لطفاً نام خود را وارد کنید.')); return; }
    setNameError('');
    setSaving(true);

    if (liveMode && apiSignup) {
      try {
        const normalised = normalisePhone(phone);
        await apiSignup(normalised, name.trim(), 'worker');
        // Also pre-fill the ob.name so onboarding shows their real name
        obTyped(name.trim());
        showToast(t('Account created! Now set up your profile.', 'اکاؤنت ساخته شد! اکنون پروفایل خود را تنظیم کنید.'), true);
        onNavigate('onboard', { fresh: true });
      } catch (err) {
        const detail = err?.response?.data?.detail || '';
        if (err?.response?.status === 400 && detail.includes('already registered')) {
          showToast(t('This number already has an account. Log in instead.', 'این شماره قبلاً ثبت شده. لطفاً وارد شوید.'));
          onNavigate('login');
        } else {
          showToast(detail || t('Registration failed. Try again.', 'ثبت‌نام ناموفق بود. دوباره تلاش کنید.'));
        }
      }
    } else {
      // Demo mode — just set role and go to onboard
      setRole('worker');
      obTyped(name.trim());
      showToast(t('Welcome! Set up your worker profile.', 'خوش آمدید! پروفایل کاریگر خود را تنظیم کنید.'), true);
      onNavigate('onboard', { fresh: true });
    }
    setSaving(false);
  };

  const pct = step === 0 ? 40 : 80;

  return (
    <>
      <header className="lnav">
        <div className="wrap">
          <Brand onClick={() => onNavigate('role')} />
          <div style={{ marginInlineStart: 'auto' }}><LangToggle /></div>
        </div>
      </header>

      <main className="wrap" style={{ paddingBlock: '32px 64px' }}>
        <div className="ob">

          {/* Progress */}
          <div className="ob-top">
            <button className="icon-btn" onClick={() => step === 0 ? onNavigate('role') : setStep(0)} aria-label="Back">
              <Icon name="arrowL" className="flip" />
            </button>
            <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
              <i style={{ width: `${pct}%` }} />
            </div>
            <b className="small num" style={{ whiteSpace: 'nowrap' }}>{step + 1} / 2</b>
          </div>

          <div className="ob-steps" aria-hidden="true">
            {['phone', 'user'].map((icon, i) => (
              <span key={i} className={i < step ? 'done' : i === step ? 'now' : ''}>
                <Icon name={i < step ? 'check' : icon} />
              </span>
            ))}
          </div>

          <div className="ob-card">

            {/* ── Step 0: phone ── */}
            {step === 0 && (
              <>
                <div className="ob-q">
                  <span className="big-ico" style={{ background: 'var(--amber-50)', color: 'var(--amber-ink)' }}>
                    <Icon name="briefcase" />
                  </span>
                  <div className="grow">
                    {fa() && <p className="ur-line">ثبت‌نام به عنوان کاریگر</p>}
                    <h2>{t('Sign up as a Worker', 'ثبت‌نام به عنوان کاریگر')}</h2>
                    <p className="en-line" style={{ marginTop: 4 }}>
                      {t('Enter your phone number to create your worker account.', 'برای ساخت اکاؤنت کاریگر، شماره تلفن خود را وارد کنید.')}
                    </p>
                  </div>
                </div>

                {!otpSent ? (
                  <div style={{ marginTop: 20 }}>
                    <label className="lbl" htmlFor="wphone">{t('Phone number', 'شماره تلفن')}</label>
                    <div style={{ position: 'relative' }}>
                      <span style={{
                        position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                        color: 'var(--muted)', fontWeight: 700, fontSize: 16, zIndex: 1,
                      }}>+93</span>
                      <input
                        id="wphone" type="tel" className="bigfield"
                        style={{ paddingInlineStart: 56 }}
                        placeholder="700 123456  or  0700 123456"
                        value={phone} maxLength={10}
                        onChange={(e) => { setPhone(e.target.value.replace(/\D/g, '').slice(0, 10)); setPhoneError(''); }}
                        onKeyDown={(e) => e.key === 'Enter' && handlePhoneNext()}
                        autoFocus inputMode="tel" autoComplete="tel"
                      />
                    </div>
                    {phone.length >= 7 && (
                      <p className="xs muted" style={{ marginTop: 6 }}>
                        <Icon name="checkCircle" style={{ color: 'var(--success)' }} />{' '}
                        {t('Will be stored as:', 'ذخیره می‌شود به عنوان:')} <b className="num">{normalisePhone(phone)}</b>
                      </p>
                    )}
                    {phoneError && (
                      <div className="fallback" style={{ marginTop: 10, padding: '10px 14px' }}>
                        <Icon name="alert" /> {phoneError}
                      </div>
                    )}
                    <p className="xs muted" style={{ marginTop: 8 }}>
                      <Icon name="info" /> {t('Type 9 digits: 700 123456 — or 10 digits with leading 0: 0700 123456', 'وارد کنید: ۷۰۰ ۱۲۳۴۵۶ (۹ رقم) یا ۰۷۰۰ ۱۲۳۴۵۶ (۱۰ رقم با صفر)')}
                    </p>
                  </div>
                ) : (
                  <div style={{ marginTop: 20 }}>
                    <div className="heard" style={{ marginBottom: 16 }}>
                      <div className="row" style={{ gap: 8 }}>
                        <span className="pill pill-av"><Icon name="checkCircle" />{t('Code sent', 'کد ارسال شد')}</span>
                        <span className="pill pill-sample">{t('Simulated — code is 1234', 'شبیه‌سازی — کد ۱۲۳۴')}</span>
                      </div>
                    </div>
                    <label className="lbl" htmlFor="wotp">{t('Verification code', 'کد تأیید')}</label>
                    <input
                      id="wotp" type="tel" className="bigfield"
                      style={{ letterSpacing: '0.3em', textAlign: 'center', fontSize: 28 }}
                      placeholder="1234" maxLength={4} value={otp}
                      onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '')); setOtpError(''); }}
                      onKeyDown={(e) => e.key === 'Enter' && handleOtpVerify()}
                      autoFocus inputMode="numeric"
                    />
                    {otpError && (
                      <div className="fallback" style={{ marginTop: 10, padding: '10px 14px' }}>
                        <Icon name="alert" /> {otpError}
                      </div>
                    )}
                    <button className="btn btn-ghost btn-sm" style={{ marginTop: 10 }}
                      onClick={() => { setOtpSent(false); setOtp(''); }}>
                      <Icon name="refresh" /> {t('Change number', 'تغییر شماره')}
                    </button>
                  </div>
                )}

                <div className="ob-foot">
                  {!otpSent ? (
                    <button className="btn btn-primary btn-lg"
                      disabled={phone.replace(/\D/g, '').length < 10}
                      onClick={handlePhoneNext}>
                      <Icon name="send" className="flip" />
                      {t('Send code', 'کد را بفرستید')}
                      <Icon name="arrowR" className="flip" />
                    </button>
                  ) : (
                    <button className="btn btn-primary btn-lg"
                      disabled={otp.length < 4}
                      onClick={handleOtpVerify}>
                      <Icon name="check" />
                      {t('Verify', 'تأیید')}
                      <Icon name="arrowR" className="flip" />
                    </button>
                  )}
                </div>
              </>
            )}

            {/* ── Step 1: name ── */}
            {step === 1 && (
              <>
                <div className="ob-q">
                  <span className="big-ico"><Icon name="user" /></span>
                  <div className="grow">
                    {fa() && <p className="ur-line">نام شما چیست؟</p>}
                    <h2>{t('What is your name?', 'نام شما چیست؟')}</h2>
                    <p className="en-line" style={{ marginTop: 4 }}>
                      {t('This is the name customers will see on your profile.', 'این نامی است که مشتریان در پروفایل شما می‌بینند.')}
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: 20 }}>
                  <label className="lbl" htmlFor="wname">{t('Your full name', 'نام کامل شما')}</label>
                  <input
                    id="wname" type="text" className="bigfield"
                    placeholder={t('e.g. Ahmad Shah', 'مثلاً: احمد شاه')}
                    value={name}
                    onChange={(e) => { setName(e.target.value); setNameError(''); }}
                    onKeyDown={(e) => e.key === 'Enter' && handleNameNext()}
                    autoFocus autoComplete="name"
                  />
                  {name.trim() && (
                    <div className="heard" style={{ marginTop: 14 }}>
                      <div className="row" style={{ gap: 12 }}>
                        <Avatar id="ahmad" size={52} radius={16} />
                        <div>
                          <b style={{ display: 'block', fontSize: 18 }}>{name.trim()}</b>
                          <span className="small muted">{t('Worker · Karigar', 'کاریگر')}</span>
                        </div>
                      </div>
                    </div>
                  )}
                  {nameError && (
                    <div className="fallback" style={{ marginTop: 10, padding: '10px 14px' }}>
                      <Icon name="alert" /> {nameError}
                    </div>
                  )}
                  <p className="xs muted" style={{ marginTop: 8 }}>
                    <Icon name="mic" /> {t('You\'ll set your trade and skills by voice on the next screen.', 'در صفحه بعد، تخصص و مهارت‌های خود را با صدا تنظیم می‌کنید.')}
                  </p>
                </div>

                <div className="ob-foot">
                  <button
                    className="btn btn-primary btn-lg"
                    disabled={!name.trim() || saving}
                    onClick={handleNameNext}
                  >
                    {saving ? (
                      <><Icon name="refresh" /> {t('Creating account…', 'در حال ساخت اکاؤنت…')}</>
                    ) : (
                      <><Icon name="mic" /> {t('Continue to voice setup', 'ادامه به تنظیم صوتی')}<Icon name="arrowR" className="flip" /></>
                    )}
                  </button>
                </div>
              </>
            )}

          </div>

          <p className="muted small" style={{ textAlign: 'center', marginTop: 20 }}>
            {t('Already have an account?', 'قبلاً اکاؤنت دارید؟')}{' '}
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('login')}>
              {t('Log in', 'ورود')}
            </button>
          </p>

        </div>
      </main>
    </>
  );
}
