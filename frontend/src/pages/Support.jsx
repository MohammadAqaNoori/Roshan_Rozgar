/**
 * Support — in-app contact form for users to report problems.
 * Authenticated users submit tickets; stored in DB and visible in admin portal.
 */
import { useState } from 'react';
import { Icon } from '../lib/icons';
import { useApp } from '../context/AppContext';
import { createTicket } from '../api/support';

const COMMON_ISSUES = [
  'Worker did not show up',
  'App is not loading',
  'Cannot send messages in chat',
  'Payment / price dispute',
  'Profile not saving',
  'Other issue',
];

const COMMON_ISSUES_FA = [
  'کاریگر نیامد',
  'برنامه بارگذاری نمی‌شود',
  'نمی‌توانم پیام بفرستم',
  'اختلاف در قیمت / پرداخت',
  'پروفایل ذخیره نمی‌شود',
  'مشکل دیگر',
];

export default function Support({ onNavigate }) {
  const { t, fa, liveMode, user } = useApp();

  const [subject, setSubject] = useState('');
  const [body,    setBody]    = useState('');
  const [sending, setSending] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [error,   setError]   = useState('');

  const issues = fa() ? COMMON_ISSUES_FA : COMMON_ISSUES;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) {
      setError(t('Please fill in both fields.', 'لطفاً هر دو فیلد را پر کنید.'));
      return;
    }
    setError('');
    setSending(true);

    if (liveMode) {
      try {
        await createTicket(subject.trim(), body.trim());
        setSent(true);
      } catch (err) {
        const detail = err?.response?.data?.detail;
        setError(detail || t('Failed to send. Please try again.', 'ارسال ناموفق بود. دوباره تلاش کنید.'));
      }
    } else {
      // Demo mode — simulate success
      await new Promise(r => setTimeout(r, 800));
      setSent(true);
    }
    setSending(false);
  };

  // ── Success screen ────────────────────────────────────────────────────────
  if (sent) {
    return (
      <main className="appmain">
        <div className="wrap narrow">
          <div className="card success-burst" style={{ padding: 36, marginTop: 20 }}>
            <div className="burst" style={{ background: 'var(--emerald)', boxShadow: '0 0 0 12px var(--mint)' }}>
              <Icon name="checkCircle" />
            </div>
            <h2 style={{ fontSize: 26 }}>{t('Ticket submitted!', 'تیکت ارسال شد!')}</h2>
            <p className="muted" style={{ maxWidth: '28em', textAlign: 'center' }}>
              {t(
                'Our team will review your request and reply as soon as possible. Check back in the app for a response.',
                'تیم ما درخواست شما را بررسی کرده و در اسرع وقت پاسخ می‌دهد.'
              )}
            </p>
            {user && (
              <p className="xs muted num">{user.phone}</p>
            )}
            <div className="row wrapit" style={{ justifyContent: 'center', gap: 10 }}>
              <button className="btn btn-primary" onClick={() => onNavigate('discover')}>
                <Icon name="home" />{t('Back to home', 'بازگشت به خانه')}
              </button>
              <button className="btn btn-outline" onClick={() => { setSent(false); setSubject(''); setBody(''); }}>
                {t('Submit another', 'ارسال مشکل دیگر')}
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────────
  return (
    <main className="appmain">
      <div className="wrap narrow stack" style={{ gap: 20 }}>

        {/* Header */}
        <div>
          <h1 style={{ fontSize: 'clamp(24px,3vw,32px)' }}>{t('Contact Support', 'تماس با پشتیبانی')}</h1>
          <p className="muted" style={{ marginTop: 6 }}>
            {t(
              'Having a problem? Tell us what happened and we\'ll help you.',
              'مشکلی دارید؟ بگویید چه اتفاقی افتاده تا کمک کنیم.'
            )}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card stack" style={{ gap: 18 }}>

          {/* Quick select */}
          <div>
            <label className="lbl">{t('What is the issue?', 'مشکل چیست؟')}</label>
            <div className="row wrapit" style={{ gap: 8, marginTop: 8 }}>
              {issues.map((issue, i) => (
                <button
                  key={i}
                  type="button"
                  className={`chip${subject === issue ? ' pressed' : ''}`}
                  onClick={() => setSubject(issue)}
                >
                  {issue}
                </button>
              ))}
            </div>
          </div>

          {/* Subject text */}
          <div>
            <label className="lbl" htmlFor="sup-subject">
              {t('Subject', 'موضوع')}
            </label>
            <input
              id="sup-subject"
              className="bigfield"
              style={{ fontSize: 16 }}
              placeholder={t('Brief description of the problem', 'توضیح کوتاه مشکل')}
              value={subject}
              onChange={e => setSubject(e.target.value)}
            />
          </div>

          {/* Body */}
          <div>
            <label className="lbl" htmlFor="sup-body">
              {t('Details', 'جزئیات')}
            </label>
            <textarea
              id="sup-body"
              className="textarea"
              rows={5}
              placeholder={t(
                'Describe what happened, what you expected, and any error messages you saw.',
                'بگویید چه اتفاقی افتاد، چه انتظاری داشتید، و اگر پیام خطایی دیدید.'
              )}
              value={body}
              onChange={e => setBody(e.target.value)}
            />
          </div>

          {/* User info preview */}
          {user && (
            <div className="disclaimer">
              <Icon name="user" />
              <span>
                {t('Submitting as', 'ارسال به عنوان')} <b>{user.name || user.phone}</b>
                {user.phone && <> · <span className="num">{user.phone}</span></>}
              </span>
            </div>
          )}

          {error && (
            <div className="fallback" style={{ padding: '10px 14px' }}>
              <Icon name="alert" /> {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-lg btn-block"
            disabled={!subject.trim() || !body.trim() || sending}
          >
            {sending ? (
              <><Icon name="refresh" />{t('Sending…', 'در حال ارسال…')}</>
            ) : (
              <><Icon name="send" className="flip" />{t('Send to support team', 'ارسال به تیم پشتیبانی')}</>
            )}
          </button>
        </form>

        {/* FAQ */}
        <div className="card stack" style={{ gap: 14 }}>
          <h3 style={{ fontSize: 16 }}>{t('Common questions', 'سوالات متداول')}</h3>
          {[
            [
              t('How do I cancel a booking?', 'چطور رزرو را لغو کنم؟'),
              t('Go to your booking in Track, tap Cancel before the worker sets out.', 'به رزرو خود در Track بروید و قبل از حرکت کاریگر لغو را بزنید.'),
            ],
            [
              t('Worker is not responding in chat?', 'کاریگر در چت پاسخ نمی‌دهد؟'),
              t('Wait 10 minutes then call directly using the phone button in chat.', '۱۰ دقیقه صبر کنید سپس با دکمه تلفن در چت مستقیم تماس بگیرید.'),
            ],
            [
              t('How do I update my worker profile?', 'چطور پروفایل کاریگر را به‌روز کنم؟'),
              t('Go to Profile → Working hours → tap the edit icon to update days and hours.', 'به پروفایل بروید ← ساعات کاری ← آیکون ویرایش را بزنید.'),
            ],
          ].map(([q, a], i) => (
            <div key={i} style={{ borderTop: i > 0 ? '1px solid var(--line)' : 'none', paddingTop: i > 0 ? 14 : 0 }}>
              <div style={{ fontWeight: 700, color: 'var(--forest)', marginBottom: 4 }}>{q}</div>
              <p className="small muted">{a}</p>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
