import { useState, useEffect } from 'react';
import { Icon } from '../lib/icons';
import { Avatar } from '../lib/avatar';
import { useApp, afn } from '../context/AppContext';
import { Stars, StatusPill, SpeakBtn } from '../components/Shared';
import { CUSTOMER, catBy, stIdx } from '../lib/data';
import { getMyProfile } from '../api/workers';
import { listJobs } from '../api/jobs';

export default function WorkerDash({ onNavigate }) {
  const { t, ob, workers, job, W, wname, catName, setAvail, simIncoming, simCustomerConfirm, workerStep, customerConfirmDone, openModal, speak, user, liveMode, apiSetAvail } = useApp();

  // Live worker profile and jobs
  const [liveProfile, setLiveProfile] = useState(null);
  const [liveJobs,    setLiveJobs]    = useState([]);

  useEffect(() => {
    if (!liveMode) return;
    // Load own worker profile
    getMyProfile()
      .then(p => { if (p) setLiveProfile(p); })
      .catch(() => {});
    // Load job list
    listJobs()
      .then(jobs => { if (jobs) setLiveJobs(jobs); })
      .catch(() => {});
  }, [liveMode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Fallback to seeded worker when no live profile
  const me = W('ahmad');

  // Real stats from API or seed fallback
  const rating   = liveProfile?.rating_avg   ?? me.rating;
  const jobCount = liveProfile?.total_jobs    ?? me.jobs;
  const revCount = liveProfile?.total_reviews ?? me.count;
  const myStatus = liveProfile?.status        ?? me.status;

  const active      = job && stIdx(job.status) >= stIdx('confirmed') && stIdx(job.status) < stIdx('closed');
  const incoming    = job && ['requested', 'negotiating'].includes(job.status);
  const waitConfirm = job && job.status === 'agreed';
  const on          = myStatus === 'available';

  // Display info — real API data first, then onboarding, then seed fallback
  const displayName  = user?.name        || (ob.name && ob.name.trim() ? ob.name.trim() : me.name);
  const displayTrade = liveProfile?.trade || ob.profession || me.cat;
  const displayArea  = liveProfile?.area_name?.split(',')[0]?.trim() || ob.area || me.area;
  const tradeObj     = catBy(displayTrade);

  // Completed jobs from live API or demo data
  const completedJobs = liveMode && liveJobs.length
    ? liveJobs.filter(j => j.status === 'completed')
    : null; // null = use demo data below

  // Earned this week from live completed jobs
  const earned = liveMode && liveJobs.length
    ? liveJobs
        .filter(j => j.status === 'completed' && j.agreed_price)
        .reduce((s, j) => s + j.agreed_price, 0)
    : 9400 + (job && stIdx(job.status) >= stIdx('closed') ? (job.price || 0) : 0);

  // Availability card
  const availCard = (
    <section className={`avail-card ${active ? 'locked' : on ? 'on' : 'off'}`}>
      <div className="row between">
        <div>
          <p className="ur" style={{ fontSize: 18, opacity: 0.9 }}>
            {active
              ? t('You are on a job', 'شما در حال کار هستید')
              : on
              ? t('You are now available', 'شما اکنون در دسترس هستید')
              : t('You are busy', 'شما مشغول هستید')}
          </p>
          <h2>
            {active
              ? t('You are on a job', 'در حال کار')
              : on
              ? t('You are available', 'در دسترس هستید')
              : t('You are busy', 'مشغول')}
          </h2>
          <p className="small" style={{ opacity: 0.9, marginTop: 4 }}>
            {active
              ? t('Customers can\u2019t book you until this job is finished.', 'تا پایان این کار، مشتریان نمی‌توانند شما را رزرو کنند.')
              : on
              ? t('Customers nearby can see you and send jobs.', 'مشتریان نزدیک می‌توانند شما را ببینند و کار بفرستند.')
              : t('You are hidden from new requests.', 'شما از درخواست‌های جدید پنهان هستید.')}
          </p>
        </div>
        <SpeakBtn
          id="avail"
          en={active ? 'You are on a job' : on ? 'You are available' : 'You are busy'}
          fa={active ? 'در حال کار' : on ? 'در دسترس هستید' : 'مشغول'}
        />
      </div>
      <div className="bigtoggle" role="group" aria-label="Availability">
        <button aria-pressed={on && !active} onClick={() => { setAvail('available'); if (liveMode && apiSetAvail) apiSetAvail('available'); }} disabled={active}>
          <Icon name="checkCircle" /><span>{t('Available', 'در دسترس')}</span>
        </button>
        <button aria-pressed={!on || active} onClick={() => { setAvail('busy'); if (liveMode && apiSetAvail) apiSetAvail('busy'); }} disabled={active}>
          <Icon name="clock" /><span>{t('Busy', 'مشغول')}</span>
        </button>
      </div>
      {active && (
        <p className="small" style={{ marginTop: 10, opacity: 0.9 }}>
          <Icon name="lock" /> {t('Set automatically by your confirmed booking', 'به‌طور خودکار توسط رزرو تأیید‌شده تنظیم شده')}
        </p>
      )}
    </section>
  );

  // Job card
  let jobCard;
  if (incoming) {
    jobCard = (
      <section className="jobreq">
        <div className="row between">
          <span className="newtag">{t('New job', 'کار جدید')}</span>
          <span className="small muted"><Icon name="clock" /> {t('2 min ago', '۲ دقیقه پیش')}</span>
        </div>
        <div className="row">
          <Avatar id="mariam" size={52} radius={16} />
          <div className="grow">
            <b style={{ fontSize: 18 }}>{t(CUSTOMER.name, CUSTOMER.nameFa)}</b>
            <div className="small muted">{CUSTOMER.area} · <span className="num">1.2 km</span></div>
          </div>
        </div>
        <div className="row" style={{ gap: 12 }}>
          <div className="thumb" style={{ width: 76, height: 76 }}>
            <svg viewBox="0 0 120 120" style={{ width: '100%', height: '100%' }}>
              <rect width="120" height="120" fill="#DCE8E2" />
              <rect x="10" y="22" width="100" height="16" rx="3" fill="#B9C9C1" />
              <rect x="38" y="38" width="10" height="34" fill="#9AA8A1" />
              <path d="M48 70h22a6 6 0 0 1 6 6v20" stroke="#7D8C85" strokeWidth="8" fill="none" />
              <circle cx="76" cy="80" r="7" fill="#087F5B" />
              <rect x="0" y="96" width="120" height="24" fill="#C4D2CB" />
            </svg>
          </div>
          <div className="grow">
            <b>{job.title}</b>
            <p className="ur" style={{ fontSize: 16 }}>
              {t('Water leaking under the kitchen sink', 'آب از زیر سینک آشپزخانه نشت می‌کند')}
            </p>
            <div className="meta"><span><Icon name="clock" />{job.time}</span></div>
          </div>
        </div>
        <div className="voice-big" style={{ padding: '10px 12px' }}>
          <button className="mic-sm" style={{ background: 'var(--amber)', color: 'var(--forest-900)' }}><Icon name="play" /></button>
          <div className="grow"><b className="small">{t('Listen to the customer', 'به مشتری گوش دهید')}</b></div>
          <span className="xs num">0:14</span>
        </div>
        <div className="bigact">
          <button className="btn btn-primary" onClick={() => onNavigate('chat')}>
            <Icon name="msg" />{t('Reply', 'پاسخ دهید')}<small>{t('Reply / quote price', 'پاسخ / قیمت بدهید')}</small>
          </button>
          <button className="btn btn-danger" onClick={() => openModal('decline')}>
            <Icon name="x" />{t('Decline', 'رد کردن')}<small>{t('Can\'t do it', 'نمی‌توانم')}</small>
          </button>
        </div>
      </section>
    );
  } else if (waitConfirm) {
    jobCard = (
      <section className="card stack" style={{ gap: 12, border: '2px solid var(--emerald)' }}>
        <div className="row"><Icon name="hand" /><b>{t('Price agreed', 'قیمت توافق شد')}: <span className="num">{afn(job.price)}</span></b></div>
        <p className="muted small">{t(`Waiting for ${CUSTOMER.name.split(' ')[0]} to confirm the booking.`, 'منتظر تأیید رزرو از طرف مشتری هستیم.')}</p>
        <button className="btn btn-outline btn-block" onClick={simCustomerConfirm}>
          <Icon name="refresh" />{t('Demo: simulate customer confirming', 'دمو: تأیید توسط مشتری')}
        </button>
      </section>
    );
  } else if (active) {
    const nextMap = {
      confirmed: ['onway', 'nav', t('I\u2019m on my way', 'دارم می‌آیم')],
      onway: ['working', 'wrench', t('Start work', 'شروع کار')],
      working: ['done', 'flag', t('Mark job complete', 'کار تمام شد')],
    };
    const next = nextMap[job.status];
    jobCard = (
      <section className="card stack" style={{ gap: 14, border: '2px solid var(--emerald)' }}>
        <div className="row between">
          <span className="pill pill-info">{t('Current job', 'کار فعلی')}</span>
          <span className="small muted num">#{job.id}</span>
        </div>
        <div className="row">
          <Avatar id="mariam" size={52} radius={16} />
          <div className="grow">
            <b style={{ fontSize: 18 }}>{job.title}</b>
            <div className="small muted">{CUSTOMER.name} · {job.time}</div>
          </div>
          <b className="num" style={{ fontSize: 20, color: 'var(--forest)' }}>{afn(job.price)}</b>
        </div>
        <div className="locbar"><Icon name="pin" /><span className="small grow">{CUSTOMER.address}</span></div>
        {next ? (
          <button className="btn btn-primary btn-lg btn-block" style={{ minHeight: 72, fontSize: 20 }} onClick={workerStep}>
            <Icon name={next[1]} />{next[2]}
          </button>
        ) : (
          <>
            <div className="disclaimer">
              <Icon name="clock" />
              <span>{t(`Waiting for ${CUSTOMER.name.split(' ')[0]} to confirm the work is done.`, 'منتظر تأیید اتمام کار از طرف مشتری هستیم.')}</span>
            </div>
            <button className="btn btn-outline btn-block" onClick={() => { customerConfirmDone(); }}>
              <Icon name="refresh" />{t('Demo: simulate customer confirming & rating', 'دمو: تأیید و امتیازدهی توسط مشتری')}
            </button>
          </>
        )}
        <div className="row">
          <button className="btn btn-outline grow" onClick={() => openModal('call')}><Icon name="phone" />{t('Call', 'تماس')}</button>
          <button className="btn btn-outline grow" onClick={() => onNavigate('chat')}><Icon name="msg" />{t('Chat', 'چت')}</button>
        </div>
      </section>
    );
  } else {
    jobCard = (
      <section className="card empty">
        <span className="tile"><Icon name="bell" /></span>
        <b>{t('No new requests right now', 'هنوز درخواست جدیدی نیست')}</b>
        <span className="muted small">
          {on
            ? t('Keep your status on Available. We\u2019ll ring when a job comes in.', 'وضعیت خود را روی «در دسترس» نگه دارید. وقتی کار آمد خبر می‌دهیم.')
            : t('Switch to Available to start getting jobs.', 'برای دریافت کار، به حالت «در دسترس» تغییر دهید.')}
        </span>
        <button className="btn btn-outline btn-sm" onClick={simIncoming}>
          <Icon name="refresh" />{t('Demo: receive a job request', 'دمو: دریافت درخواست کار')}
        </button>
      </section>
    );
  }

  return (
    <main className="appmain">
      <div className="wrap stack" style={{ gap: 18 }}>
        {/* Greeting */}
        <div className="row between wrapit">
          <div className="row">
            {ob.photo ? (
              <span className="ava" style={{ width: 56, height: 56 }}><img src={ob.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></span>
            ) : (
              <Avatar id="ahmad" size={56} radius={18} />
            )}
            <div>
              <p className="muted">{t('Welcome', 'خوش آمدید')}</p>
              <h1 style={{ fontSize: 'clamp(24px,3vw,32px)' }}>{displayName}</h1>
            </div>
          </div>
          <span className="pill pill-info">
            <Icon name={tradeObj.icon} />
            {t(tradeObj.en, tradeObj.fa)}{displayArea ? ` · ${displayArea}` : ''}
          </span>
        </div>

        <div className="wd-grid">
          {/* Left */}
          <div className="stack" style={{ gap: 18 }}>
            {availCard}
            {jobCard}
          </div>

          {/* Right */}
          <div className="stack" style={{ gap: 18 }}>
            {/* Stats */}
            <div className="statrow">
              <div className="stat"><Icon name="star" /><b className="num">{Number(rating).toFixed(1)}</b><span>{t('rating', 'امتیاز')} · {revCount}</span></div>
              <div className="stat"><Icon name="checkCircle" /><b className="num">{jobCount}</b><span>{t('jobs done', 'کار انجام شده')}</span></div>
              <div className="stat"><Icon name="wallet" /><b className="num" style={{ fontSize: 20 }}>{afn(earned)}</b><span>{t('this week', 'این هفته')}</span></div>
            </div>
            <p className="xs muted" style={{ marginTop: -8 }}>
              <Icon name="info" /> {t('Earnings are a record of agreed prices. Karigar does not handle payments.', 'درآمد فقط قیمت‌های توافق‌شده را ثبت می‌کند. کاریگر پرداخت را مدیریت نمی‌کند.')}
            </p>

            {/* Upcoming bookings */}
            <section className="card">
              <div className="sect-title"><h2 style={{ fontSize: 18 }}>{t('Upcoming bookings', 'رزروهای پیش‌رو')}</h2></div>
              {active || waitConfirm ? (
                <div className="listrow">
                  <span className="datebox" style={{ background: 'var(--emerald)', color: '#fff' }}><b className="num">10</b><span>{t('Nov', 'نوامبر')}</span></span>
                  <div className="grow"><b>{job.title}</b><div className="small muted">{job.time} · Shahr-e-Naw</div></div>
                  <span className={`pill ${active ? 'pill-info' : 'pill-busy'}`}>{active ? t('Today', 'امروز') : t('Pending', 'در انتظار')}</span>
                </div>
              ) : null}
              {[
                ['12', t('Nov', 'نوامبر'), '10:00 AM', t('Geyser fitting', 'نصب گیزر'), 'Khalid F. · Macroyan'],
                ['14', t('Nov', 'نوامبر'), '3:00 PM',  t('Bathroom mixer', 'شیر میکسر حمام'), 'Omar Z. · Wazir Akbar Khan'],
              ].map(([d, m, ti, title, who], i) => (
                <div key={i} className="listrow">
                  <span className="datebox"><b className="num">{d}</b><span>{m}</span></span>
                  <div className="grow"><b>{title}</b><div className="small muted">{ti} · {who}</div></div>
                  <Icon name="chevR" className="flip" />
                </div>
              ))}
            </section>

            {/* Latest reviews */}
            <section className="card">
              <div className="sect-title">
                <h2 style={{ fontSize: 18 }}>{t('Latest reviews', 'آخرین نظرها')}</h2>
                <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('wprofile')}>{t('All', 'همه')}</button>
              </div>
              {me.reviews.slice(0, 2).length > 0 ? me.reviews.slice(0, 2).map((r, i) => (
                <div key={i} className="review">
                  <div className="row between"><b>{r.by}</b><Stars n={r.stars} /></div>
                  {r.text && <p className="small">{r.text}</p>}
                </div>
              )) : (
                <p className="muted small">{t('No reviews yet. Complete jobs to earn reviews.', 'هنوز نظری نیست. کارها را تکمیل کنید تا نظر دریافت کنید.')}</p>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
