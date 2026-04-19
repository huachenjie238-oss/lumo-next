'use client';

import { useState, useEffect, useRef } from 'react';
import type { Step, Card3Resolution, UploadedFile } from '@/types';

/* ── Icons ── */
const Spark = ({ size = 11 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
    <path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" />
  </svg>
);

const TrailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="12" r="2" />
    <path d="M8 6h4a4 4 0 0 1 4 4v0M8 18h4a4 4 0 0 0 4-4v0" />
  </svg>
);

const SettingsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const UploadIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C0C0BC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const FileChipIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const ArrowLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 5l-7 7 7 7" />
  </svg>
);

const More = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" />
  </svg>
);

const MicIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="3" width="6" height="12" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

const CheckIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const FileIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
  </svg>
);

const WarnIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

/* ── Sub-components ── */
const Badge = ({ step }: { step: Step }) => {
  if (step === 0) return <span className="badge badge-idle">Not started</span>;
  if (step === 1) return <span className="badge badge-active"><span className="spinner" />Tagging…</span>;
  if (step === 2) return <span className="badge badge-warn">Review needed · 3 items</span>;
  if (step === 3) return <span className="badge badge-active"><span className="spinner" />Validating…</span>;
  if (step === 4) return <span className="badge badge-idle">Validated</span>;
  if (step === 5) return <span className="badge badge-ok">Submitted ✓</span>;
  return null;
};

const AgentMeta = ({ company }: { company?: string | null }) => (
  <div className="agent-label">
    <Spark /> <span>Lumo{company ? ` · ${company}` : ''}</span>
  </div>
);

const Thinking = () => (
  <div className="msg msg-agent">
    <AgentMeta />
    <div className="thinking"><i /><i /><i /></div>
  </div>
);

/* ── Main App ── */
export default function Home() {
  const [step, setStep] = useState<Step>(0);
  const [thinking, setThinking] = useState(false);
  const [progPct, setProgPct] = useState(0);
  const [card2resolved, setCard2resolved] = useState(false);
  const [card3resolved, setCard3resolved] = useState<Card3Resolution>(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [coOpen, setCoOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setStep(0); setProgPct(0); setCard2resolved(false);
    setCard3resolved(null); setUserPrompt(''); setUploadedFile(null);
  };

  const company = step >= 1 ? 'Acme Ltd' : null;

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [step, thinking, progPct]);

  useEffect(() => {
    if (step === 1) {
      const t1 = setTimeout(() => setProgPct(60), 400);
      const t2 = setTimeout(() => setProgPct(93.6), 1800);
      const t3 = setTimeout(() => setStep(2), 4000);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }
  }, [step]);

  useEffect(() => {
    if (step === 3) {
      const t = setTimeout(() => setStep(4), 3000);
      return () => clearTimeout(t);
    }
  }, [step]);

  const startWorkflow = (prompt: string) => {
    setUserPrompt(prompt);
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      if (prompt === 'Tag my accounts') setStep(1);
      else if (prompt === 'Validate my XBRL filing') setStep(3);
      else if (prompt === 'Submit to Companies House') setStep(5);
      else if (prompt === 'View audit trail') { setCard3resolved('fix'); setStep(4); }
      else setStep(1);
    }, 900);
  };

  const confirmTag = () => {
    setCard2resolved(true);
    setThinking(true);
    setTimeout(() => { setThinking(false); setStep(3); }, 1200);
  };

  const runDemo = () => {
    reset();
    setTimeout(() => setUploadedFile({ name: 'financials_2024.xlsx' }), 300);
    setTimeout(() => { setUserPrompt('Tag my accounts'); setThinking(true); }, 1000);
    setTimeout(() => { setThinking(false); setStep(1); }, 3500);
    setTimeout(() => { setCard2resolved(true); setThinking(true); }, 11000);
    setTimeout(() => { setThinking(false); setStep(3); }, 13000);
    setTimeout(() => setCard3resolved('ignore'), 21000);
    setTimeout(() => setThinking(true), 26000);
    setTimeout(() => { setThinking(false); setStep(5); }, 29000);
  };

  const handleFile = (file: File | undefined) => { if (file) setUploadedFile({ name: file.name, file }); };
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const chevronStyle: React.CSSProperties = {
    transition: 'transform 200ms',
    transform: coOpen ? 'rotate(180deg)' : 'rotate(0deg)',
    flexShrink: 0,
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-company" style={{ cursor: 'pointer' }} onClick={() => setCoOpen(o => !o)}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="co-name">Acme Ltd</div>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={chevronStyle}>
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          <div className="co-meta">FRS-102 · FY2024</div>
        </div>

        {coOpen && (
          <div className="co-panel">
            {([
              ['Company No.', '12345678'],
              ['SIC code', '62012'],
              ['Standard', 'FRS-102'],
              ['Year end', '31 Mar 2024'],
              ['Employees', '12'],
              ['Industry', 'Professional svcs'],
            ] as [string, string][]).map(([l, v]) => (
              <div key={l} className="co-panel-row">
                <span className="cp-label">{l}</span>
                <span className="cp-val">{v}</span>
              </div>
            ))}
            <button className="co-save">Save changes</button>
          </div>
        )}

        <div className="side-label">Filings</div>
        <div className="side-row active"><span>FY2024 · In progress</span><span className="sr-date">Mar 14</span></div>
        <div className="side-row"><span>FY2023 · Filed</span><span className="sr-date">Feb 03</span></div>
        <div className="side-row"><span>FY2022 · Filed</span><span className="sr-date">Jan 28</span></div>
        <div className="sidebar-spacer" />
        <div className="side-foot">
          <div className="side-icon-row"><TrailIcon /><span>Audit trail</span></div>
          <div className="side-icon-row"><SettingsIcon /><span>Settings</span></div>
        </div>
      </aside>

      {/* Main */}
      <div className="main">
        <header className="header">
          <button className="header-back" aria-label="Back" onClick={reset}><ArrowLeft /></button>
          <div className="header-title">{step === 0 ? 'Lumo' : 'Lumo · Acme Ltd'}</div>
          <Badge step={step} />
          {step === 0 && (
            <button onClick={runDemo} style={{
              marginLeft: 4, padding: '5px 12px', borderRadius: 999, border: '1px solid #D0D0CB',
              background: '#0A0A0A', color: '#fff', font: 'inherit', fontSize: 12, fontWeight: 500,
              cursor: 'pointer', whiteSpace: 'nowrap',
            }}>▶ Demo</button>
          )}
          <button className="header-menu" aria-label="More"><More /></button>
        </header>

        {/* Scroll area */}
        <div className="scroll" ref={scrollRef}>
          {step === 0 ? (
            <div className="home">
              <div className="home-icon"><Spark size={22} /></div>

              {!uploadedFile ? (
                <div className="fade-in" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div className="home-title">How can I help with your filing?</div>
                  <div className="home-sub">Start by uploading your accounts or an existing XBRL file.</div>
                  <div
                    className={`dropzone${dragOver ? ' drag-over' : ''}`}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={onDrop}
                  >
                    <UploadIcon />
                    <div className="dropzone-label">Drop your Excel, PDF or XBRL file here</div>
                    <div className="dropzone-sub">or click to browse</div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xlsx,.pdf,.xbrl,.xml"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </div>
              ) : (
                <div className="fade-in" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div className="file-chip">
                    <FileChipIcon />
                    <span>{uploadedFile.name}</span>
                    <button className="file-chip-remove" onClick={() => setUploadedFile(null)}>×</button>
                  </div>
                  <div className="home-title">What would you like to do?</div>
                  <div className="home-sub" style={{ marginBottom: 22 }}>File ready. Choose an action below.</div>
                  <div className="chips">
                    {['Tag my accounts', 'Validate my XBRL filing', 'Submit to Companies House', 'View audit trail'].map(p => (
                      <button key={p} className="chip" onClick={() => startWorkflow(p)}>{p}</button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="thread">

              {/* Step 1 — Tagging */}
              {step >= 1 && (
                <>
                  <div className="msg msg-user">
                    <div className="bubble">{userPrompt || 'Tag my accounts'}</div>
                    {uploadedFile && <div className="attachment"><FileIcon />{uploadedFile.name}</div>}
                  </div>
                  <div className="msg msg-agent">
                    <AgentMeta company={company} />
                    <div className="agent-text">
                      Detected FRS-102 · 47 line items found. Tagging now — I'll flag anything I&apos;m not sure about.
                    </div>
                    <div className="prog">
                      <div className="prog-meta">
                        <span>Tagging in progress</span>
                        <span>{Math.round(progPct / 100 * 47)} of 47 done</span>
                      </div>
                      <div className="prog-track"><div className="prog-fill" style={{ width: progPct + '%' }} /></div>
                    </div>
                  </div>
                </>
              )}

              {/* Step 2 — Tag confirmation */}
              {step >= 2 && (
                <div className="msg msg-agent">
                  <AgentMeta company={company} />
                  <div className="agent-text">Done. 44 tagged automatically. 3 items need your input.</div>
                  {!card2resolved ? (
                    <div className="card">
                      <div className="card-head">Confirm · Tag mapping · 1 of 3</div>
                      <div className="card-title">Other income · £12,000</div>
                      <div className="card-body">
                        <div className="cand">
                          <span className="cn">uk-gaap:OtherOperatingIncome</span>
                          <span className="ct"><i style={{ width: '82%' }} /></span>
                          <span className="cp">82%</span>
                        </div>
                        <div className="cand muted">
                          <span className="cn">uk-gaap:MiscellaneousIncome</span>
                          <span className="ct"><i style={{ width: '71%' }} /></span>
                          <span className="cp">71%</span>
                        </div>
                      </div>
                      <div className="card-actions">
                        <button className="btn btn-outline" onClick={confirmTag}>Not this one</button>
                        <button className="btn btn-filled" onClick={confirmTag}>Confirm <CheckIcon size={13} /></button>
                      </div>
                    </div>
                  ) : (
                    <div className="card">
                      <div className="card-head ok">Confirmed · 3 of 3 mapped</div>
                      <div className="card-action-single" style={{ padding: '10px 16px' }}>
                        <span style={{ fontSize: 13, color: 'var(--t2)' }}>All tags confirmed by user · Human reviewed</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3 — Validation starts */}
              {step >= 3 && (
                <>
                  <div className="msg msg-user">
                    <div className="bubble">Confirmed</div>
                  </div>
                  <div className="msg msg-agent">
                    <AgentMeta company={company} />
                    <div className="agent-text">All 47 items tagged. Running validation against FRS-102 rules before submission.</div>
                  </div>
                </>
              )}

              {/* Step 4 — Validation results */}
              {step >= 4 && (
                <div className="msg msg-agent">
                  <AgentMeta company={company} />
                  <div className="agent-text">
                    {card3resolved === 'fix'
                      ? 'Fixed. ProfitLoss updated to £142,300. Turnover confirmed — proceeding.'
                      : card3resolved === 'ignore'
                      ? '1 error fixed, warning noted. Filing is ready to submit.'
                      : 'Validation complete. Found 1 error and 1 warning.'}
                  </div>
                  {!card3resolved && (
                    <div className="card">
                      <div className="card-head danger">Errors · XBRL validation · 1 error · 1 warning</div>
                      <div className="card-body">
                        <div className="drow">
                          <span className="dl">Calculation error</span>
                          <span className="dv">uk-gaap:ProfitLoss</span>
                          <span className="ds">Children sum to £142,300 · Parent shows £139,800 · Difference £2,500</span>
                        </div>
                        <div className="drow">
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <WarnIcon /><span className="dl" style={{ fontWeight: 400 }}>Warning</span>
                          </div>
                          <span className="dv">uk-gaap:Turnover</span>
                          <span className="ds">Value unchanged from 2023 · Please confirm this is correct</span>
                        </div>
                      </div>
                      <div className="card-actions">
                        <button className="btn btn-outline" onClick={() => setCard3resolved('fix')}>Fix with me</button>
                        <button className="btn btn-filled" onClick={() => setCard3resolved('ignore')}>Ignore warning</button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Audit trail (after resolving step 4) */}
              {step >= 4 && card3resolved && (
                <>
                  <div className="msg msg-user">
                    <div className="bubble">View audit trail</div>
                  </div>
                  <div className="msg msg-agent">
                    <AgentMeta company={company} />
                    <div className="agent-text">Here&apos;s every decision made in this filing.</div>
                    <div className="card">
                      <div className="card-head">Audit trail · 47 decisions</div>
                      <div className="card-body">
                        {([
                          { tag: 'auto',  concept: 'uk-gaap:Turnover',         val: '£284,000', conf: '96%' },
                          { tag: 'auto',  concept: 'uk-gaap:CostOfSales',      val: '£142,300', conf: '91%' },
                          { tag: 'human', concept: 'uk-gaap:OtherOpIncome',    val: '£12,000',  conf: '82%', sub: 'Confirmed by user · 19:34' },
                          { tag: 'auto',  concept: 'uk-gaap:AdminExpenses',    val: '£38,200',  conf: '88%' },
                          { tag: 'warn',  concept: 'uk-gaap:AverageEmployees', val: '12',       conf: '74%', sub: 'Low confidence · review suggested' },
                        ] as { tag: string; concept: string; val: string; conf: string; sub?: string }[]).map((r, i) => (
                          <div key={i} className="arow">
                            <span className={`atag ${r.tag}`}>{r.tag === 'human' ? 'Human' : 'Auto'}</span>
                            <span className="aconcept">{r.concept}</span>
                            <span className="aval">{r.val}</span>
                            <span className="aconf">{r.conf}</span>
                            {r.sub && <span className="asub">{r.sub}</span>}
                          </div>
                        ))}
                      </div>
                      <div className="card-action-single">
                        <button
                          className="btn btn-filled btn-block"
                          onClick={() => { setThinking(true); setTimeout(() => { setThinking(false); setStep(5); }, 1200); }}
                        >
                          Submit to Companies House
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Step 5 — Filed */}
              {step >= 5 && (
                <>
                  <div className="msg msg-user">
                    <div className="bubble">Submit to Companies House</div>
                  </div>
                  <div className="msg msg-agent">
                    <AgentMeta company={company} />
                    <div className="agent-text">Generating XBRL file… Submitting to Companies House.</div>
                    <div className="card">
                      <div className="card-head ok">Submitted · Companies House</div>
                      <div className="card-title">Filing complete <CheckIcon size={15} /></div>
                      <div className="card-body">
                        <div className="drow"><span className="dl">Confirmation</span><span className="dv">CH-2024-98765</span></div>
                        <div className="drow"><span className="dl">Company</span><span className="dv">Acme Ltd</span></div>
                        <div className="drow"><span className="dl">Period</span><span className="dv">FY2024</span></div>
                        <div className="drow"><span className="dl">Submitted</span><span className="dv">19 Apr 2026 · 19:41</span></div>
                      </div>
                      <div className="card-action-single">
                        <button className="btn btn-filled btn-block" onClick={reset}>Done</button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {thinking && <Thinking />}
            </div>
          )}
        </div>

        {/* Composer */}
        <div className="composer-wrap">
          <div className="composer">
            <input className="composer-input" placeholder="Ask Lumo…" />
            <button className="mic" aria-label="Record"><MicIcon /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
