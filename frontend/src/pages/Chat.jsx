/**
 * Chat — voice-first communication between customer and worker.
 * Modals (counter offer, call) are handled globally by Modal.jsx via openModal().
 */
import { useState, useRef, useEffect } from 'react';
import { Icon } from '../lib/icons';
import { Avatar } from '../lib/avatar';
import { useApp, afn } from '../context/AppContext';
import { StatusPill, Disclaimer } from '../components/Shared';
import { catBy, CUSTOMER, stIdx } from '../lib/data';
import { useVoiceRecorder } from '../lib/useVoiceRecorder';

export default function Chat({ onNavigate }) {
  const {
    t, job, msgs, role, W, wname, catName,
    sendMsg, sendVoice, sendOffer, acceptOffer,
    openModal, _playing, _rec, _typing,
    togglePlay, toggleRec, simCustomerConfirm,
    liveMode, loadMessages, apiSendMessage, apiSendVoiceMsg, apiSendPriceOffer, apiAcceptOffer,
    user,
  } = useApp();

  const [draft, setDraft] = useState('');
  const msgsRef  = useRef(null);
  const pollRef  = useRef(null);  // interval handle for chat polling
  const { recording, start: startRec, stop: stopRec, audioBlob, mimeType, duration, error: recError, reset: resetRec } = useVoiceRecorder();

  // Real-time chat: poll for new messages every 3 seconds in live mode
  useEffect(() => {
    if (!liveMode || !job?._apiId || !loadMessages) return;

    // Load immediately on mount
    loadMessages(job._apiId);

    // Then poll every 3 seconds
    pollRef.current = setInterval(() => {
      loadMessages(job._apiId);
    }, 3000);

    // Clean up on unmount or when job/mode changes
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [liveMode, job?._apiId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-scroll to bottom whenever messages or typing indicator changes
  useEffect(() => {
    if (msgsRef.current) {
      msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
    }
  }, [msgs, _typing]);

  // ── Empty state ──────────────────────────────────────────────────────────
  if (!job) {
    return (
      <main className="appmain">
        <div className="wrap">
          <div className="empty" style={{ marginTop: 40 }}>
            <div className="tile"><Icon name="msg" /></div>
            <h2>{t('No conversations yet', 'هنوز هیچ مکالمه‌ای نیست')}</h2>
            <p className="muted small">
              {t('Find a worker and send a request to start chatting.', 'یک کاریگر پیدا کنید و درخواست بفرستید تا چت شروع شود.')}
            </p>
            <button className="btn btn-primary" onClick={() => onNavigate('discover')}>
              <Icon name="search" />{t('Find a worker', 'پیدا کردن کاریگر')}
            </button>
          </div>
        </div>
      </main>
    );
  }

  const isCustomer = role === 'customer';
  const w = W(job.workerId);
  const c = catBy(job.cat);

  const other = isCustomer
    ? { name: wname(w), sub: catName(job.cat), avatarId: job.workerId, pill: <StatusPill w={w} /> }
    : { name: t(CUSTOMER.name, CUSTOMER.nameFa), sub: `${CUSTOMER.area} · ${w.km} km`, avatarId: 'mariam', pill: null };

  // ── Agreement banner ─────────────────────────────────────────────────────
  let agreeCls = 'none';
  let agreeContent;
  if (job.status === 'declined') {
    agreeContent = <><Icon name="x" />{t('Request declined', 'درخواست رد شد')}</>;
  } else if (stIdx(job.status) >= stIdx('agreed')) {
    agreeCls = 'done';
    agreeContent = (
      <>
        <Icon name="hand" />
        {t('Agreed:', 'توافق شد:')} <b className="num">{afn(job.price)}</b> · {job.time}
        {job.status === 'agreed' && (
          <span> · {isCustomer
            ? t('confirm the booking', 'رزرو را تأیید کنید')
            : t('waiting for customer to confirm', 'منتظر تأیید مشتری')}
          </span>
        )}
      </>
    );
  } else if (msgs.some((m) => m.type === 'offer' && m.state === 'open')) {
    agreeCls = 'pending';
    agreeContent = <><Icon name="tag" />{t('Price offer pending', 'پیشنهاد قیمت در انتظار')}</>;
  } else {
    agreeContent = <><Icon name="tag" />{t('Price not agreed yet', 'قیمت هنوز توافق نشده')}</>;
  }

  const locked = job.status === 'declined';
  const showPriceBtn = stIdx(job.status) < stIdx('agreed');

  // ── Quick replies ─────────────────────────────────────────────────────────
  const quickReplies = isCustomer
    ? [
        [t('Can you come today?', 'آیا امروز می‌توانید بیایید؟')],
        [t('What will it cost?', 'هزینه چقدر می‌شود؟')],
        [t('Please bring the parts', 'لطفاً قطعات را بیاورید')],
        [t('I accept this offer', 'این پیشنهاد را قبول دارم')],
      ]
    : [
        [t('I can come today', 'امروز می‌توانم بیایم')],
        [t('Please share your location', 'لطفاً موقعیت خود را بفرستید')],
        [t('What is the problem?', 'مشکل چیست؟')],
        [t('My estimated price is…', 'قیمت تخمینی من…'), '__price'],
      ];

  const handleQuick = (label, value) => {
    if (value === '__price') { openModal('counter'); return; }
    sendMsg(label);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    if (liveMode && apiSendMessage) {
      await apiSendMessage(text);
    } else {
      sendMsg(text);
    }
    setDraft('');
  };

  // When recording stops and we have a real audio blob → send it
  useEffect(() => {
    if (!audioBlob || recording) return;
    if (liveMode && apiSendVoiceMsg) {
      apiSendVoiceMsg(audioBlob).then(() => resetRec());
    } else {
      sendVoice('Voice note (transcription pending…)');
      resetRec();
    }
  }, [audioBlob, recording]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleMic = () => {
    if (recording) {
      stopRec(); // triggers the effect above
    } else {
      resetRec();
      startRec();
    }
  };

  // ── Render a single message ───────────────────────────────────────────────
  const renderMsg = (m) => {
    if (m.from === 'sys') {
      return (
        <div className="msg sys" key={m.id}>
          <div className="bub" dangerouslySetInnerHTML={{ __html: m.html || m.text }} />
        </div>
      );
    }

    const me = m.from === role;
    let body;

    if (m.type === 'text') {
      body = <div className="bub">{m.text}{m.tr && <div className="vt">{m.tr}</div>}</div>;

    } else if (m.type === 'voice') {
      const playing = _playing === m.id;
      body = (
        <div className="bub">
          <div className="vnote">
            <button className="play" onClick={() => togglePlay(m.id)} aria-label={playing ? 'Pause' : 'Play'}>
              <Icon name={playing ? 'pause' : 'play'} />
            </button>
            <div className={`wave${playing ? ' live' : ''}`} style={{ flex: 1 }}>
              {Array.from({ length: 22 }, (_, i) => (
                <i key={i} style={{ height: `${5 + ((i * 7 + m.id.length * 3) % 15)}px`, animationDelay: `${i * 0.05}s` }} />
              ))}
            </div>
            <span className="small num">{m.dur || '0:06'}</span>
          </div>
          {m.text && <div className="vt"><Icon name="sparkles" /> <i>{m.text}</i></div>}
        </div>
      );

    } else if (m.type === 'offer') {
      const canAct = !me && m.state === 'open' && stIdx(job.status) < stIdx('agreed');
      const cls = m.state === 'accepted' ? 'accepted' : m.state === 'superseded' ? 'superseded' : '';
      body = (
        <div className={`offer ${cls}`}>
          <div className="row between">
            <span className="small" style={{ fontWeight: 700 }}>
              <Icon name="tag" /> {m.from === 'worker' ? t('Price offer', 'پیشنهاد قیمت') : t('Counter-offer', 'پیشنهاد متقابل')}
            </span>
            {m.state === 'accepted'
              ? <span className="pill pill-av"><Icon name="check" />{t('Accepted', 'قبول شد')}</span>
              : m.state === 'superseded'
              ? <span className="pill pill-off">{t('Replaced', 'جایگزین شد')}</span>
              : <span className="pill pill-busy">{t('Waiting', 'در انتظار')}</span>}
          </div>
          <div className="amt num">{afn(m.amount)}</div>
          {m.note && <p className="small">{m.note}</p>}
          {canAct && (
            <div className="row" style={{ gap: 8, marginTop: 10 }}>
              <button className="btn btn-primary btn-sm grow" onClick={() => acceptOffer(m.id)}>
                <Icon name="check" />{t('Accept', 'قبول')}
              </button>
              <button className="btn btn-outline btn-sm grow" onClick={() => openModal('counter')}>
                {t('Counter', 'پیشنهاد متقابل')}
              </button>
            </div>
          )}
        </div>
      );
    } else {
      body = <div className="bub">{m.text}</div>;
    }

    return (
      <div className={`msg ${me ? 'me' : 'them'}`} key={m.id}>
        {body}
        <time>{m.time}</time>
      </div>
    );
  };

  // ── Sidebar ───────────────────────────────────────────────────────────────
  const sidebar = (
    <aside>
      <div className="card stack" style={{ gap: 12 }}>
        <div className="row" style={{ gap: 10 }}>
          <span style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--mint)', color: 'var(--emerald)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <Icon name={c.icon} />
          </span>
          <b>{job.title}</b>
        </div>

        <ul style={{ margin: 0, paddingInlineStart: 18 }} className="small">
          {job.details.map((d, i) => <li key={i}>{d}</li>)}
        </ul>

        <div className="thumb" style={{ width: '100%', height: 140 }}>
          <svg viewBox="0 0 120 120" style={{ width: '100%', height: '100%' }}>
            <rect width="120" height="120" fill="#DCE8E2" />
            <rect x="10" y="22" width="100" height="16" rx="3" fill="#B9C9C1" />
            <rect x="38" y="38" width="10" height="34" fill="#9AA8A1" />
            <path d="M48 70h22a6 6 0 0 1 6 6v20" stroke="#7D8C85" strokeWidth="8" fill="none" />
            <circle cx="76" cy="80" r="7" fill="#087F5B" />
            <rect x="0" y="96" width="120" height="24" fill="#C4D2CB" />
          </svg>
        </div>

        <dl className="kv" style={{ margin: 0 }}>
          <dt><Icon name="clock" />{t('Time', 'زمان')}</dt>
          <dd>{job.time}</dd>
          <dt><Icon name="pin" />{t('Place', 'مکان')}</dt>
          <dd>
            {stIdx(job.status) >= stIdx('confirmed') || isCustomer
              ? job.address
              : <>Shahr-e-Naw · <span className="muted small">{t('full address after booking', 'آدرس کامل پس از رزرو')}</span></>}
          </dd>
          <dt><Icon name="tag" />{t('Price', 'قیمت')}</dt>
          <dd className="num">{job.price ? afn(job.price) : '—'}</dd>
        </dl>

        {job.status === 'agreed' && isCustomer && (
          <button className="btn btn-primary btn-lg btn-block" onClick={() => onNavigate('confirm')}>
            <Icon name="check" />{t('Review & confirm booking', 'بررسی و تأیید رزرو')}
          </button>
        )}
        {job.status === 'agreed' && !isCustomer && (
          <>
            <Disclaimer>{t('Waiting for the customer to confirm the booking.', 'منتظر تأیید رزرو از طرف مشتری هستیم.')}</Disclaimer>
            <button className="btn btn-outline btn-block" onClick={simCustomerConfirm}>
              <Icon name="refresh" />{t('Demo: simulate customer confirming', 'دمو: تأیید توسط مشتری')}
            </button>
          </>
        )}
        {stIdx(job.status) >= stIdx('confirmed') && job.status !== 'reviewed' && (
          <button className="btn btn-outline btn-block" onClick={() => onNavigate(isCustomer ? 'track' : 'wdash')}>
            <Icon name="calendar" />{t('Open booking', 'باز کردن رزرو')}
          </button>
        )}
      </div>
    </aside>
  );

  // ── Main render ───────────────────────────────────────────────────────────
  return (
    <main className="appmain">
      <div className="wrap">
        <div className="chat-layout">
          <section className="chatbox" aria-label="Conversation">

            {/* Header */}
            <div className="chat-head">
              <button className="icon-btn" onClick={() => onNavigate(isCustomer ? 'discover' : 'wdash')} aria-label="Back">
                <Icon name="arrowL" className="flip" />
              </button>
              <Avatar id={other.avatarId} size={44} radius={14} />
              <div className="grow">
                <b style={{ display: 'block' }}>{other.name}</b>
                <span className="small muted">{other.sub}</span>
              </div>
              {other.pill}
              <button className="icon-btn" onClick={() => openModal('call')} aria-label="Call">
                <Icon name="phone" />
              </button>
            </div>

            {/* Agreement banner */}
            <div className={`agree ${agreeCls}`}>{agreeContent}</div>

            {/* Messages */}
            <div className="msgs" ref={msgsRef} aria-live="polite">
              {msgs.map(renderMsg)}
              {_typing && (
                <div className="msg them" key="typing">
                  <div className="bub">
                    <span className="wave live">
                      {[6, 10, 6].map((h, i) => (
                        <i key={i} style={{ height: `${h}px`, animationDelay: `${i * 0.15}s`, background: 'var(--muted-2)' }} />
                      ))}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick replies */}
            {!locked && (
              <div className="quick" aria-label="Quick replies">
                {quickReplies.map(([label, value], i) => (
                  <button key={i} className="chip" onClick={() => handleQuick(label, value)}>{label}</button>
                ))}
                {showPriceBtn && (
                  <button
                    className="chip"
                    style={{ borderColor: 'var(--amber)', background: 'var(--amber-50)' }}
                    onClick={() => openModal('counter')}
                  >
                    <Icon name="tag" />
                    {isCustomer ? t('Offer a price', 'پیشنهاد قیمت') : t('Send price', 'ارسال قیمت')}
                  </button>
                )}
              </div>
            )}

            {/* Composer */}
            {!locked && (
              <form className="composer" onSubmit={handleSend}>
                {recError && (
                  <div style={{ gridColumn: '1/-1', padding: '6px 12px', background: 'var(--error-50)', color: 'var(--error)', borderRadius: 10, fontSize: 13 }}>
                    {recError}
                  </div>
                )}
                <button
                  type="button"
                  className={`mic-sm${recording ? ' listening' : ''}`}
                  onClick={handleMic}
                  aria-label={recording ? 'Stop and send voice note' : 'Record voice note'}
                >
                  <Icon name={recording ? 'send' : 'mic'} />
                </button>
                {recording ? (
                  <div className="grow row" style={{ gap: 10, color: 'var(--error)' }}>
                    <div className="wave live">
                      {Array.from({ length: 16 }, (_, i) => (
                        <i key={i} style={{ height: `${6 + ((i * 5) % 14)}px`, animationDelay: `${i * 0.05}s`, background: 'var(--error)' }} />
                      ))}
                    </div>
                    <b className="small">{duration} · {t('Tap to send', 'برای ارسال بزنید')}</b>
                  </div>
                ) : (
                  <>
                    <label className="sr" htmlFor="chatin">Message</label>
                    <input
                      id="chatin"
                      className="inp"
                      placeholder={t('Type a message, or tap the mic', 'پیامی بنویسید یا میکروفون را بزنید')}
                      autoComplete="off"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                    />
                    <button
                      className="icon-btn"
                      type="submit"
                      aria-label="Send"
                      style={{ background: 'var(--emerald)', color: '#fff', border: 0 }}
                    >
                      <Icon name="send" className="flip" />
                    </button>
                  </>
                )}
              </form>
            )}
          </section>

          {sidebar}
        </div>
      </div>
    </main>
  );
}
