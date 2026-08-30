const { useState, useEffect, useRef, useCallback, useMemo } = React;
const APP_VERSION = '3.43.50';
// Aktualizacje internetowe są włączone dla bieżącego wydania.
const RELEASE_UPDATES_ENABLED = true;

/* â”€â”€ Inline SVG icons â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const Ic = {
  home:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>,
  folder: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
  trash:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
  check:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  box:    <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  info:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  spark:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  hdd:    <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
  warn:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  shield: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>,
  power:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>,
  x:      <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  search: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  refresh:<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
  disc:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>,
  layers: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
  robot:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>,
  send:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  minus:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  plus:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  settings: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.5 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 6 13.18a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 6.9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  download: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  spark:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  info:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  folder: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
  file:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
  disc:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>,
  layers: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
  robot:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>,
  send:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  minus:  <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  plus:   <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  settings: <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.5 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6h.08A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.12.6.65 1.03 1.27 1.04H21a2 2 0 1 1 0 4h-.09A1.65 1.65 0 0 0 19.4 15z"/></svg>
,
  thermometer:<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 14.76V5a4 4 0 0 0-8 0v9.76a6 6 0 1 0 8 0z"/><line x1="10" y1="11" x2="10" y2="17"/></svg>,
  cpu:<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>,
  gpu:<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="18" height="14" rx="2"/><circle cx="10" cy="12" r="4"/><circle cx="10" cy="12" r="1"/><path d="M20 9h2v6h-2M5 19v2M15 19v2"/></svg>,
  memory:<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h3v4H6zM12 10h3v4h-3zM18 10v4M5 18v3M9 18v3M15 18v3M19 18v3"/></svg>,
  chip:<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M19 9h4M19 15h4M1 9h4M1 15h4"/></svg>,
  plug:<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22v-5M9 8V2M15 8V2M18 8v3a6 6 0 0 1-12 0V8z"/></svg>};

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   AIConsentModal
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function waitForApi() {
  return new Promise(resolve => {
    const check = () => {
      if (window.pywebview && window.pywebview.api) resolve(window.pywebview.api);
      else setTimeout(check, 50);
    };
    check();
  });
}

async function api(method, ...args) {
  const a = await waitForApi();
  return a[method](...args);
}

/* â”€â”€ Helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   AccountModal
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function AccountModal({ onClose, showToast, accountData, setAccountData }) {
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [authCode, setAuthCode] = useState(null);

  useEffect(() => {
    checkWebsiteSession();
  }, []);

  const checkWebsiteSession = async () => {
    setLoading(true);
    try {
      const result = await api('check_website_session', 'https://sam.fyy.pl');
      if (result.logged_in) {
        setAccountData(result.user_data);
        showToast(`âś… Zalogowano jako ${result.user_data.username}`, 'success', 3000);
      } else {
        setAccountData(null);
      }
      setLoading(false);
    } catch {
      setAccountData(null);
      setLoading(false);
    }
  };

  const generateAuthCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleLogin = async () => {
    setChecking(true);
    try {
      // Generuj kod autoryzacji
      const code = generateAuthCode();
      setAuthCode(code);
      
      // OtwĂłrz stronÄ™ bridge ktĂłra sprawdzi czy juĹĽ zalogowany
      await api('open_url', `https://sam.fyy.pl/app_auth_bridge.php?app_auth=${code}`);
      showToast('đźŚ Sprawdzanie sesji...', 'info', 5000);
      
      // Poll co 2 sekundy
      let attempts = 0;
      const maxAttempts = 30; // 60 sekund
      
      const pollInterval = setInterval(async () => {
        attempts++;
        
        if (attempts > maxAttempts) {
          clearInterval(pollInterval);
          setChecking(false);
          setAuthCode(null);
          showToast('âŹ±ď¸Ź Czas oczekiwania upĹ‚ynÄ…Ĺ‚. SprĂłbuj ponownie.', 'warning');
          return;
        }
        
        const result = await api('check_app_auth_token', 'https://sam.fyy.pl', code);
        
        if (result.logged_in) {
          clearInterval(pollInterval);
          setAccountData(result.user_data);
          setChecking(false);
          setAuthCode(null);
          showToast(`âś… Zalogowano jako ${result.user_data.username}`, 'success');
        }
      }, 2000);
      
    } catch {
      setChecking(false);
      setAuthCode(null);
      showToast('âťŚ BĹ‚Ä…d otwierania strony logowania', 'warning');
    }
  };

  const handleLogout = async () => {
    try {
      const result = await api('logout_website_session', 'https://sam.fyy.pl');
      if (result.success) {
        setAccountData(null);
        showToast('âś… Wylogowano pomyĹ›lnie', 'success');
      }
    } catch {
      showToast('âťŚ BĹ‚Ä…d wylogowania', 'warning');
    }
  };

  return ReactDOM.createPortal((
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{maxWidth:480}}>
        <div className="modal-head">
          <div>
            <h2>đź‘¤ Konto</h2>
            <p>Konto zsynchronizowane z sam.fyy.pl</p>
          </div>
          <button className="close-btn" onClick={onClose}>{Ic.x}</button>
        </div>

        {loading ? (
          <div className="state-center" style={{padding:'40px 0'}}>
            <div className="spinner"></div>
            <p>Sprawdzanie sesji...</p>
          </div>
        ) : accountData ? (
          <div style={{padding:'20px'}}>
            <div className="toast toast-success" style={{marginBottom:16}}>
              {Ic.check}
              <span>Zalogowano jako <strong>{accountData.username}</strong></span>
            </div>
            
            {accountData.email && (
              <div style={{marginBottom:12,color:'var(--t2)'}}>
                đź“§ Email: <strong style={{color:'var(--t1)'}}>{accountData.email}</strong>
              </div>
            )}
            
            <div className="modal-foot" style={{marginTop:24}}>
              <div/>
              <div className="modal-foot-btns">
                <button className="btn btn-ghost" onClick={handleLogout}>
                  đźšŞ Wyloguj
                </button>
                <button className="btn btn-primary" onClick={onClose}>
                  Zamknij
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div style={{padding:'20px'}}>
            <div className="toast toast-info" style={{marginBottom:16}}>
              {Ic.info}
              <span>Nie jesteĹ› zalogowany. Zaloguj siÄ™ na stronie sam.fyy.pl</span>
            </div>
            
            <p style={{color:'var(--t2)',marginBottom:16,fontSize:'.9rem'}}>
              Kliknij poniĹĽej aby otworzyÄ‡ stronÄ™ logowania. Po zalogowaniu aplikacja automatycznie wykryje Twoje konto.
            </p>
            
            <div className="modal-foot">
              <div/>
              <div className="modal-foot-btns">
                <button className="btn btn-ghost" onClick={onClose}>
                  Anuluj
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={handleLogin}
                  disabled={checking}
                >
                  {checking ? (
                    <>
                      <span className="spinner" style={{width:14,height:14,borderWidth:2}}></span>
                      Oczekiwanie...
                    </>
                  ) : (
                    <>đźŚ Zaloguj siÄ™</>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  ), document.body);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   AIConsentModal
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function AIConsentModal({ onConfirm, onCancel }) {
  return (
    <div className="overlay" style={{zIndex:2100}} onClick={onCancel}>
      <div className="modal confirm-modal" onClick={e => e.stopPropagation()}>
        <div style={{width:58,height:58,margin:'0 auto 12px',color:'var(--cyan)'}}>{Ic.robot}</div>
        <h2>WĹ‚Ä…czyÄ‡ asystenta AI?</h2>
        <p>
          Smart Assistant Maciek uĹĽyje dostawcy wybranego w Ustawieniach. Lokalna Llama dziaĹ‚a
          przez OllamÄ™ i pozostawia dane na komputerze. Przy OpenAI, Gemini, DeepSeek lub Groq
          ograniczony kontekst pytania zostanie wysĹ‚any do wybranej usĹ‚ugi internetowej.
        </p>
        <div className="toast toast-info" style={{margin:'14px 0 4px',textAlign:'left'}}>
          {Ic.info}<span>Program nie zmieni wybranego AI. Zgoda zostanie zapamiÄ™tana i moĹĽna jÄ… pĂłĹşniej wyĹ‚Ä…czyÄ‡ w Ustawieniach.</span>
        </div>
        <div className="confirm-btns">
          <button className="btn btn-ghost" onClick={onCancel}>Nie teraz</button>
          <button className="btn btn-primary" onClick={onConfirm}>{Ic.robot} WĹ‚Ä…cz AI</button>
        </div>
      </div>
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   LeftoverModal
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function AntivirusConsentModal({ hasInstaller, onConfirm, onCancel }) {
  return (
    <div className="overlay" style={{zIndex:2100}} onClick={onCancel}>
      <div className="modal confirm-modal" onClick={event => event.stopPropagation()}>
        <div style={{width:58,height:58,margin:'0 auto 12px',color:'var(--emerald)'}}>{Ic.shield}</div>
        <h2>WĹ‚Ä…czyÄ‡ skaner antywirusowy?</h2>
        <p>
          Smart Assistant Maciek korzysta z silnika <strong style={{color:'#f1f5f9'}}>ClamAV</strong>.
          Skanuje pliki, foldery, dyski lub caĹ‚y komputer i nie usuwa wykrytych plikĂłw automatycznie.
        </p>
        <div className="toast toast-info" style={{margin:'14px 0 4px',textAlign:'left'}}>
          {Ic.info}<span>
            {hasInstaller
              ? 'Instalator jest juĹĽ doĹ‚Ä…czony do aplikacji. Nic nie zostanie zainstalowane bez osobnego klikniÄ™cia â€žZainstaluj ClamAVâ€ť.'
              : 'Program nie pobierze niczego automatycznie. InstalacjÄ™ trzeba rozpoczÄ…Ä‡ osobnym przyciskiem.'}
            {' '}TwĂłj wybĂłr zostanie zapamiÄ™tany.
          </span>
        </div>
        <div className="confirm-btns">
          <button className="btn btn-ghost" onClick={onCancel}>Nie teraz</button>
          <button className="btn btn-primary" onClick={onConfirm}>{Ic.shield} ChcÄ™ korzystaÄ‡</button>
        </div>
      </div>
    </div>
  );
}

function LeftoverModal({ app, initialLeftovers=null, onClose }) {
  const [loading,   setLoading]   = useState(true);
  const [leftovers, setLeftovers] = useState([]);
  const [selected,  setSelected]  = useState([]);
  const [cleaning,  setCleaning]  = useState(false);
  const [results,   setResults]   = useState(null);
  const [error,     setError]     = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setResults(null);
    if (Array.isArray(initialLeftovers)) {
      setLeftovers(initialLeftovers);
      setSelected(initialLeftovers.map(item => item.path));
      setLoading(false);
      return;
    }
    api('scan_leftovers', app.name, app.publisher).then(list => {
      const safeList = Array.isArray(list) ? list : [];
      setLeftovers(safeList);
      setSelected(safeList.map(i => i.path));
      setLoading(false);
    }).catch(() => {
      setLeftovers([]);
      setSelected([]);
      setError('Nie udaĹ‚o siÄ™ sprawdziÄ‡ pozostaĹ‚oĹ›ci. SprĂłbuj ponownie.');
      setLoading(false);
    });
  }, [app.name, app.publisher, initialLeftovers]);

  const toggle = path => setSelected(s => s.includes(path) ? s.filter(p => p !== path) : [...s, path]);

  const handleClean = () => {
    if (!selected.length) return;
    if (!window.confirm(
      `Trwale usunÄ…Ä‡ ${selected.length} zaznaczone elementy pozostaĹ‚oĹ›ci?

` +
      'Elementy zostanÄ… ponownie zweryfikowane przez skaner i nie trafiÄ… do Kosza.'
    )) return;
    setCleaning(true);
    api('clean_leftovers', selected, app.name, app.publisher || '', true)
      .then(r => { setResults(Array.isArray(r) ? r : []); setCleaning(false); })
      .catch(() => {
        setResults(selected.map(path => ({path, status:'Operacja zostaĹ‚a zablokowana.'})));
        setCleaning(false);
      });
  };

  return ReactDOM.createPortal((
    <div className="overlay leftover-overlay" onClick={onClose}>
      <div className="modal leftover-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h2>Skaner PozostaĹ‚oĹ›ci</h2>
            <p>AppData / ProgramData dla: <strong style={{color:'var(--cyan)'}}>{app.name}</strong></p>
          </div>
          <button className="close-btn" onClick={onClose}>{Ic.x}</button>
        </div>

        {loading ? (
          <div className="state-center" style={{padding:'40px 0'}}>
            <div className="spinner"></div><p>Przeszukiwanie folderĂłw systemowychâ€¦</p>
          </div>
        ) : error ? (
          <div className="state-center" style={{padding:'40px 0'}}>
            {Ic.warn}<h3>BĹ‚Ä…d wyszukiwania</h3>
            <p>{error}</p>
            <button className="btn btn-ghost" onClick={onClose} style={{marginTop:8}}>Zamknij</button>
          </div>
        ) : results ? (
          <>
            <div className="toast toast-success">{Ic.check}
              <span>Wyczyszczono {results.filter(r=>r.status.includes('âś“')).length} elementĂłw.</span>
            </div>
            <div className="leftover-list">
              {results.map((r,i) => (
                <div key={i} className="leftover-row" style={{cursor:'default'}}>
                  <span className="leftover-path">{r.path}</span>
                  <span className="badge b-cyan" style={{flexShrink:0}}>{r.status}</span>
                </div>
              ))}
            </div>
            <div className="modal-foot"><div/><div className="modal-foot-btns">
              <button className="btn btn-ghost" onClick={onClose}>Zamknij</button>
            </div></div>
          </>
        ) : leftovers.length === 0 ? (
          <div className="state-center" style={{padding:'40px 0'}}>
            {Ic.check}<h3>Nie wykryto pozostaĹ‚oĹ›ci</h3>
            <p>Nie znaleziono powiÄ…zanych danych w AppData ani ProgramData dla â€ž{app.name}â€ť.</p>
            <button className="btn btn-ghost" onClick={onClose} style={{marginTop:8}}>Zamknij</button>
          </div>
        ) : (
          <>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:'.83rem',color:'var(--t2)'}}>
              <span>Wykryto <strong style={{color:'#fff'}}>{leftovers.length}</strong> elementĂłw</span>
              <button className="btn btn-ghost" style={{padding:'4px 10px',fontSize:'.78rem'}}
                onClick={() => setSelected(selected.length===leftovers.length ? [] : leftovers.map(l=>l.path))}>
                {selected.length===leftovers.length ? 'Odznacz' : 'Zaznacz'} wszystkie
              </button>
            </div>
            <div className="leftover-list">
              {leftovers.map((l,i) => (
                <div key={i} className={`leftover-row ${selected.includes(l.path)?'selected':''}`}
                  onClick={() => toggle(l.path)}>
                  <input type="checkbox" checked={selected.includes(l.path)} onChange={() => toggle(l.path)} onClick={e=>e.stopPropagation()}/>
                  <span style={{color:l.type==='Katalog'?'var(--cyan)':'var(--amber)',flexShrink:0}}>
                    {l.type==='Katalog' ? Ic.folder : Ic.file}
                  </span>
                  <div style={{flex:1,minWidth:0}}>
                    <div className="leftover-path">{l.path}</div>
                    <div className="leftover-meta">{l.source} Â· {l.sizeMB} MB</div>
                    <div className={`leftover-confidence ${l.confidence || 'uncertain'}`}>
                      {l.confidence_label || 'Niepewne â€” podobny folder'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="modal-foot">
              <div className="modal-warn">{Ic.warn}<span>Usuwanie trwaĹ‚e â€“ bez kosza</span></div>
              <div className="modal-foot-btns">
                <button className="btn btn-ghost" onClick={onClose}>Anuluj</button>
                <button className="btn btn-skull" onClick={handleClean} disabled={cleaning||!selected.length}>
                  {cleaning ? <span className="spinner" style={{width:14,height:14,borderWidth:2}}></span> : Ic.trash}
                  UsuĹ„ zaznaczone
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  ), document.body);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   SettingsModal
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function SettingsModal({ onClose, showToast, onUpdateFound, safetyMode='safe', onSafetyModeChange }) {
  const [aiProvider, setAiProvider] = useState('local');
  const [deepseekStatus, setDeepseekStatus] = useState('checking');
  const [groqStatus, setGroqStatus] = useState('checking');
  const [openaiStatus, setOpenaiStatus] = useState('checking');
  const [geminiStatus, setGeminiStatus] = useState('checking');
  const [hasDeepseekKey, setHasDeepseekKey] = useState(false);
  const [hasGroqKey, setHasGroqKey] = useState(false);
  const [hasOpenaiKey, setHasOpenaiKey] = useState(false);
  const [hasGeminiKey, setHasGeminiKey] = useState(false);
  const [deepseekInput, setDeepseekInput] = useState('');
  const [groqInput, setGroqInput] = useState('');
  const [openaiInput, setOpenaiInput] = useState('');
  const [geminiInput, setGeminiInput] = useState('');
  const [deepseekPreview, setDeepseekPreview] = useState('');
  const [groqPreview, setGroqPreview] = useState('');
  const [openaiPreview, setOpenaiPreview] = useState('');
  const [geminiPreview, setGeminiPreview] = useState('');
  const [openaiModel, setOpenaiModel] = useState('gpt-5.6-luna');
  const [geminiModel, setGeminiModel] = useState('gemini-3.6-flash');
  const [localStatus, setLocalStatus] = useState({available:false,has_model:false,models:[]});
  const [autostart, setAutostart] = useState(false);
  const [autostartLoading, setAutostartLoading] = useState(true);
  const [testingAI, setTestingAI] = useState(false);
  const [aiTestResult, setAiTestResult] = useState(null);
  const [aiConsentAccepted, setAiConsentAccepted] = useState(false);
  const [llamaDownloading, setLlamaDownloading] = useState(false);
  const [llamaDownload, setLlamaDownload] = useState(null);
  const [updateChecking, setUpdateChecking] = useState(false);
  const [updateCheck, setUpdateCheck] = useState(null);

  useEffect(() => {
    checkAIKeys();
    checkAutostart();
  }, []);

  const checkAutostart = async () => {
    try {
      const result = await api('get_status');
      setAutostart(result.autostart);
      setAutostartLoading(false);
    } catch {
      setAutostartLoading(false);
    }
  };

  const toggleAutostart = async () => {
    const newValue = !autostart;
    try {
      const result = await api('set_autostart', newValue);
      setAutostart(result.enabled);
      showToast(result.enabled ? 'âś… Autostart wĹ‚Ä…czony' : 'âś… Autostart wyĹ‚Ä…czony', 'success');
    } catch {
      showToast('âťŚ BĹ‚Ä…d zmiany autostart', 'warning');
    }
  };

  const checkAppUpdate = async () => {
    if (!RELEASE_UPDATES_ENABLED) {
      setUpdateCheck({disabled:true});
      showToast('Aktualizacje internetowe bÄ™dÄ… dostÄ™pne w jednej z kolejnych wersji.', 'warning', 9000);
      return;
    }
    setUpdateChecking(true);
    try {
      const result = await api('check_for_updates');
      setUpdateCheck(result);
      if (result?.update_available) onUpdateFound?.(result);
      else if (result?.error) showToast(result.error, 'warning', 12000);
      else showToast('Masz najnowszÄ… wersjÄ™ aplikacji.', 'success');
    } catch (error) {
      const message = error?.message || 'Nie udaĹ‚o siÄ™ sprawdziÄ‡ aktualizacji.';
      setUpdateCheck({error:message});
      showToast(message, 'warning');
    } finally { setUpdateChecking(false); }
  };

  const checkAIKeys = async () => {
    try {
      // Check provider
      const providerResult = await api('get_ai_provider');
      setAiProvider(providerResult.provider || 'local');
      const consentResult = await api('get_ai_consent');
      setAiConsentAccepted(Boolean(consentResult?.accepted));
      
      // Check DeepSeek
      const dsResult = await api('get_deepseek_api_key');
      setHasDeepseekKey(dsResult.has_key);
      setDeepseekPreview(dsResult.key_preview);
      setDeepseekStatus(dsResult.has_key ? 'ok' : 'no_key');
      
      // Check Groq
      const groqResult = await api('get_groq_api_key');
      setHasGroqKey(groqResult.has_key);
      setGroqPreview(groqResult.key_preview);
      setGroqStatus(groqResult.has_key ? 'ok' : 'no_key');

      const openaiResult = await api('get_openai_api_key');
      setHasOpenaiKey(openaiResult.has_key);
      setOpenaiPreview(openaiResult.key_preview);
      setOpenaiStatus(openaiResult.has_key ? 'ok' : 'no_key');

      const openaiModelResult = await api('get_openai_model');
      setOpenaiModel(openaiModelResult.model || 'gpt-5.6-luna');

      // ObecnoĹ›Ä‡ klucza oznacza konfiguracjÄ™; peĹ‚ny test uĹĽytkownik moĹĽe uruchomiÄ‡ poniĹĽej.
      const geminiResult = await api('get_gemini_api_key');
      setHasGeminiKey(geminiResult.has_key);
      setGeminiPreview(geminiResult.key_preview);
      setGeminiStatus(geminiResult.has_key ? 'ok' : 'no_key');

      const geminiModelResult = await api('get_gemini_model');
      setGeminiModel(geminiModelResult.model || 'gemini-3.6-flash');

      const localResult = await api('get_local_ai_status');
      setLocalStatus(localResult || {available:false,has_model:false,models:[]});
      if (localResult?.download?.active) {
        setLlamaDownloading(true);
        setLlamaDownload(localResult.download);
      }
    } catch {
      setDeepseekStatus('error');
      setGroqStatus('error');
      setOpenaiStatus('error');
      setGeminiStatus('error');
    }
  };

  const saveDeepseekKey = async () => {
    if (!deepseekInput.trim()) {
      showToast('âťŚ Wpisz DeepSeek API Key!', 'warning');
      return;
    }
    
    setDeepseekStatus('checking');
    try {
      const result = await api('set_deepseek_api_key', deepseekInput.trim());
      if (!result.success) {
        showToast(`âťŚ BĹ‚Ä…d: ${result.message}`, 'warning');
        setDeepseekStatus('error');
        return;
      }
      
      // Test klucza
      const testResult = await api('test_deepseek_api_key');
      if (testResult.valid) {
        showToast('âś… DeepSeek API Key zapisany i zweryfikowany!', 'success');
        setHasDeepseekKey(true);
        setDeepseekPreview(deepseekInput.substring(0, 10) + '...');
        setDeepseekInput('');
        setDeepseekStatus('ok');
      } else if (testResult.invalid) {
        await api('set_deepseek_api_key', '');
        setHasDeepseekKey(false);
        setDeepseekPreview('');
        showToast(`âťŚ Klucz odrzucony: ${testResult.error}`, 'warning', 10000);
        setDeepseekStatus('invalid');
      } else {
        setHasDeepseekKey(true);
        setDeepseekPreview(deepseekInput.substring(0, 10) + '...');
        setDeepseekInput('');
        setDeepseekStatus('error');
        showToast(`Klucz zapisano, ale nie udaĹ‚o siÄ™ go teraz sprawdziÄ‡: ${testResult.error}`, 'warning', 12000);
      }
    } catch (err) {
      showToast('âťŚ BĹ‚Ä…d zapisu lub testowania klucza', 'warning');
      setDeepseekStatus('error');
    }
  };

  const saveGroqKey = async () => {
    if (!groqInput.trim()) {
      showToast('âťŚ Wpisz Groq API Key!', 'warning');
      return;
    }
    
    setGroqStatus('checking');
    setHasGroqKey(false);
    setGroqPreview('');
    
    // Zostaw zapas ponad limit poĹ‚Ä…czenia backendu.
    const timeoutId = setTimeout(() => {
      setGroqStatus('error');
      showToast('Test klucza trwa zbyt dĹ‚ugo. Klucz pozostaje zapisany.', 'warning');
    }, 25000);
    
    let keySaved = false;
    try {
      const result = await api('set_groq_api_key', groqInput.trim());
      if (!result || !result.success) {
        clearTimeout(timeoutId);
        showToast(`âťŚ BĹ‚Ä…d: ${result?.message || 'Nieznany bĹ‚Ä…d'}`, 'warning');
        setGroqStatus('no_key');
        return;
      }
      keySaved = true;
      
      // Test klucza
      const testResult = await api('test_groq_api_key');
      clearTimeout(timeoutId);
      
      if (testResult && testResult.valid === true) {
        showToast('âś… Groq API Key zapisany i zweryfikowany!', 'success');
        setHasGroqKey(true);
        setGroqPreview(groqInput.substring(0, 10) + '...');
        setGroqInput('');
        setGroqStatus('ok');
      } else if (testResult?.invalid) {
        await api('set_groq_api_key', '');
        const errorMsg = testResult?.error || 'Klucz zostaĹ‚ odrzucony';
        showToast(`âťŚ Klucz odrzucony: ${errorMsg}`, 'warning', 10000);
        setGroqStatus('invalid');
      } else {
        setHasGroqKey(true);
        setGroqPreview(groqInput.substring(0, 10) + '...');
        setGroqInput('');
        setGroqStatus('error');
        showToast(`Klucz zapisano, ale nie udaĹ‚o siÄ™ go teraz sprawdziÄ‡: ${testResult?.error || 'brak poĹ‚Ä…czenia'}`, 'warning', 12000);
      }
    } catch (err) {
      clearTimeout(timeoutId);
      setHasGroqKey(keySaved);
      if (keySaved) {
        setGroqPreview(groqInput.substring(0, 10) + '...');
        setGroqInput('');
      }
      showToast(keySaved
        ? `Klucz zapisano, ale test siÄ™ nie powiĂłdĹ‚: ${err.message || err}`
        : `Nie udaĹ‚o siÄ™ zapisaÄ‡ klucza: ${err.message || err}`, 'warning');
      setGroqStatus('error');
    }
  };

  const saveOpenaiKey = async () => {
    if (!openaiInput.trim()) {
      showToast('âťŚ Wpisz OpenAI API Key!', 'warning');
      return;
    }
    
    setOpenaiStatus('checking');
    try {
      const result = await api('set_openai_api_key', openaiInput.trim());
      if (!result.success) {
        showToast(`âťŚ BĹ‚Ä…d: ${result.message}`, 'warning');
        setOpenaiStatus('error');
        return;
      }
      
      // Test klucza
      const testResult = await api('test_openai_api_key');
      if (testResult.valid) {
        showToast('âś… OpenAI API Key zapisany i zweryfikowany!', 'success');
        setHasOpenaiKey(true);
        setOpenaiPreview(openaiInput.substring(0, 10) + '...');
        setOpenaiInput('');
        setOpenaiStatus('ok');
      } else if (testResult.invalid) {
        await api('set_openai_api_key', '');
        setHasOpenaiKey(false);
        setOpenaiPreview('');
        showToast(`âťŚ Klucz odrzucony: ${testResult.error}`, 'warning', 10000);
        setOpenaiStatus('invalid');
      } else {
        setHasOpenaiKey(true);
        setOpenaiPreview(openaiInput.substring(0, 10) + '...');
        setOpenaiInput('');
        setOpenaiStatus('error');
        showToast(`Klucz zapisano, ale nie udaĹ‚o siÄ™ go teraz sprawdziÄ‡: ${testResult.error}`, 'warning', 12000);
      }
    } catch (err) {
      showToast('âťŚ BĹ‚Ä…d zapisu lub testowania klucza', 'warning');
      setOpenaiStatus('error');
    }
  };

  const changeOpenaiModel = async (model) => {
    const result = await api('set_openai_model', model);
    if (result.success) {
      setOpenaiModel(model);
      showToast('âś… Model OpenAI zapamiÄ™tany', 'success');
    }
  };

  const changeOllamaModel = async (model) => {
    const result = await api('set_ollama_model', model);
    if (result.success) {
      setLocalStatus(current => ({...current, selected_model:model, has_model:true}));
      showToast('âś… Model lokalny zapamiÄ™tany', 'success');
    } else {
      showToast(`âťŚ ${result.message}`, 'warning');
    }
  };

  const saveGeminiKey = async () => {
    if (!geminiInput.trim()) {
      showToast('âťŚ Wpisz Google Gemini API Key!', 'warning');
      return;
    }
    
    setGeminiStatus('checking');
    try {
      const result = await api('set_gemini_api_key', geminiInput.trim());
      if (!result.success) {
        showToast(`âťŚ BĹ‚Ä…d: ${result.message}`, 'warning');
        setGeminiStatus('error');
        return;
      }
      
      // Test klucza
      const testResult = await api('test_gemini_api_key');
      if (testResult.valid) {
        showToast('âś… Gemini API Key zapisany i zweryfikowany!', 'success');
        setHasGeminiKey(true);
        setGeminiPreview(geminiInput.substring(0, 10) + '...');
        setGeminiInput('');
        setGeminiStatus('ok');
      } else if (testResult.invalid) {
        await api('set_gemini_api_key', '');
        setHasGeminiKey(false);
        setGeminiPreview('');
        showToast(`âťŚ Klucz odrzucony: ${testResult.error}`, 'warning', 10000);
        setGeminiStatus('invalid');
      } else {
        setHasGeminiKey(true);
        setGeminiPreview(geminiInput.substring(0, 10) + '...');
        setGeminiInput('');
        setGeminiStatus('error');
        showToast(`Klucz zapisano, ale nie udaĹ‚o siÄ™ go teraz sprawdziÄ‡: ${testResult.error}`, 'warning', 12000);
      }
    } catch (err) {
      showToast('âťŚ BĹ‚Ä…d zapisu lub testowania klucza', 'warning');
      setGeminiStatus('error');
    }
  };

  const changeGeminiModel = async (model) => {
    const result = await api('set_gemini_model', model);
    if (result.success) {
      setGeminiModel(model);
      showToast('âś… Model Gemini zapamiÄ™tany', 'success');
    }
  };

  const downloadLlama = async () => {
    try {
      console.log('downloadLlama: start', localStatus);
      
      // SprawdĹş czy Ollama jest zainstalowana
      if (!localStatus.ollama_installed) {
        showToast('Ollama nie jest zainstalowana!\\n\\nZainstaluj Ollama z ollama.com przed pobraniem modelu.', 'warning', 15000);

        return;
      }
      
      if (localStatus.has_model) {
        showToast('âś… Llama 3.2 3B jest juĹĽ pobrana i gotowa do uĹĽycia.', 'success', 8000);
        return;
      }
      
      if (!window.confirm('PobraÄ‡ lokalny model Llama 3.2 3B?\\n\\nModel zajmuje okoĹ‚o 2 GB. Pobieranie rozpocznie siÄ™ dopiero po potwierdzeniu.')) return;
      
      console.log('downloadLlama: calling ollama_pull_start');
      showToast('đźš€ Rozpoczynam pobieranie Llama 3.2 3B...', 'info', 3000);
      
      const started = await api('ollama_pull_start', 'llama3.2:3b', true);
      console.log('downloadLlama: started =', started);
      
      if (!started?.success) {
        showToast(`âťŚ ${started?.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ pobierania.'}`, 'warning', 12000);
        return;
      }
      
      if (started.ready) {
        showToast('âś… Llama 3.2 3B jest juĹĽ pobrana.', 'success');
        await checkAIKeys();
        return;
      }
      
      setLlamaDownloading(true);
      setLlamaDownload({progress:1,status:'ĹÄ…czenie z Ollama...'});
      console.log('downloadLlama: entering progress loop');
      
      let noProgressCounter = 0;
      while (true) {
        await new Promise(resolve => setTimeout(resolve, 700));
        const state = await api('ollama_pull_progress');
        console.log('downloadLlama: progress =', state);
        
        if (!state) {
          noProgressCounter++;
          if (noProgressCounter > 10) {
            throw new Error('Brak odpowiedzi z Ollama przez 7 sekund.');
          }
          continue;
        }
        
        noProgressCounter = 0;
        setLlamaDownload(state);
        
        if (!state.active) {
          setLlamaDownloading(false);
          if (state.ready) {
            showToast('âś… Llama 3.2 3B zostaĹ‚a pobrana i jest gotowa.', 'success', 10000);
            await checkAIKeys();
          } else {
            showToast(`âťŚ ${state.error || 'Nie udaĹ‚o siÄ™ pobraÄ‡ modelu.'}`, 'warning', 12000);
          }
          break;
        }
      }
    } catch (error) {
      console.error('downloadLlama: error =', error);
      setLlamaDownloading(false);
      showToast(`âťŚ Pobieranie nie dziaĹ‚a: ${error?.message || error}`, 'warning', 12000);
    }
  };

  const switchProvider = async (provider) => {
    try {
      const result = await api('set_ai_provider', provider);
      if (result.success) {
        setAiProvider(provider);
        setAiTestResult(null);
        const names = {deepseek:'DeepSeek', groq:'Groq', openai:'OpenAI', local:'Lokalne AI', gemini:'Google Gemini'};
        showToast(`âś… PrzeĹ‚Ä…czono na ${names[provider]}!`, 'success');
      }
    } catch {
      showToast('âťŚ BĹ‚Ä…d przeĹ‚Ä…czania providera', 'warning');
    }
  };

  const toggleAIConsent = async () => {
    try {
      const result = await api('set_ai_consent', !aiConsentAccepted);
      if (!result?.success) throw new Error(result?.message || 'Nie udaĹ‚o siÄ™ zapisaÄ‡ zgody.');
      setAiConsentAccepted(Boolean(result.accepted));
      showToast(result.accepted ? 'Asystent AI zostaĹ‚ wĹ‚Ä…czony.' : 'Asystent AI zostaĹ‚ wyĹ‚Ä…czony.', 'success');
    } catch (error) {
      showToast(error?.message || 'Nie udaĹ‚o siÄ™ zmieniÄ‡ ustawienia AI.', 'warning');
    }
  };

  const testSelectedAI = async () => {
    setTestingAI(true);
    setAiTestResult(null);
    try {
      const result = await api('test_ai_connection', aiProvider);
      setAiTestResult(result);
    } catch (error) {
      setAiTestResult({success:false,message:error?.message || 'Nie udaĹ‚o siÄ™ wykonaÄ‡ testu.'});
    } finally {
      setTestingAI(false);
    }
  };

  return (
    <div className="settings-modal" onClick={onClose}>
      <div className="settings-panel" onClick={e => e.stopPropagation()}>
        <div className="settings-header">
          <div className="settings-title">
            {Ic.settings}
            <span>Ustawienia</span>
          </div>
          <button className="btn btn-ghost" onClick={onClose} style={{padding:'8px'}}>
            {Ic.x}
          </button>
        </div>

        <div className="settings-body">
          
          {/* AI Provider Selection */}
          <div className="settings-section">
            <div className="settings-section-title">
              {Ic.robot} Asystent AI
            </div>

            <div className="settings-desc" style={{marginBottom:12}}>
              Wybierz jeden tryb. Lokalne AI nie wysyĹ‚a nazw folderĂłw poza komputer.
            </div>
            <div className="settings-row" style={{marginBottom:12}}>
              <div>
                <div className="settings-label">ZezwĂłl na uĹĽywanie asystenta AI</div>
                <div className="settings-desc">WyĹ‚Ä…czenie blokuje wszystkie pytania AI, ale zachowuje wybĂłr dostawcy i klucze.</div>
              </div>
              <div className={`switch ${aiConsentAccepted ? 'on' : ''}`} onClick={toggleAIConsent}>
                <div className="switch-thumb"></div>
              </div>
            </div>
            <div style={{display:'flex',gap:10,marginBottom:12,flexWrap:'wrap'}}>
              <button
                className="btn btn-ghost"
                style={aiProvider === 'local' ? {
                  background:'linear-gradient(135deg,var(--emerald),var(--cyan))',color:'#fff',fontWeight:700
                } : {}}
                onClick={() => switchProvider('local')}
              >
                {aiProvider === 'local' && 'âś“ '} Lokalne AI
              </button>
              <button 
                className="btn btn-ghost"
                style={aiProvider === 'deepseek' ? {
                  background:'linear-gradient(135deg,var(--primary),var(--cyan))',color:'#fff',fontWeight:700
                } : {}}
                onClick={() => switchProvider('deepseek')}
              >
                {aiProvider === 'deepseek' && 'âś“ '} DeepSeek
              </button>
              <button 
                className="btn btn-ghost"
                style={aiProvider === 'groq' ? {
                  background:'linear-gradient(135deg,var(--primary),var(--cyan))',color:'#fff',fontWeight:700
                } : {}}
                onClick={() => switchProvider('groq')}
              >
                {aiProvider === 'groq' && 'âś“ '} Groq
              </button>
              <button
                className="btn btn-ghost"
                style={aiProvider === 'openai' ? {
                  background:'linear-gradient(135deg,var(--primary),var(--emerald))',color:'#fff',fontWeight:700
                } : {}}
                onClick={() => switchProvider('openai')}
              >
                {aiProvider === 'openai' && 'âś“ '} OpenAI
              </button>
              <button
                className="btn btn-ghost"
                style={aiProvider === 'gemini' ? {
                  background:'linear-gradient(135deg,#4285f4,#34a853)',color:'#fff',fontWeight:700
                } : {}}
                onClick={() => switchProvider('gemini')}
              >
                {aiProvider === 'gemini' && 'âś“ '} Gemini
              </button>
            </div>

            {aiProvider === 'local' && <>
            <div className={`toast ${localStatus.available && localStatus.has_model ? 'toast-success' : 'toast-info'}`}>
              {localStatus.available && localStatus.has_model ? Ic.check : Ic.info}
              <span>
                {localStatus.available && localStatus.has_model
                  ? `Ollama gotowa (${localStatus.models.join(', ')})`
                  : localStatus.available
                    ? 'Ollama dziaĹ‚a, ale brakuje modelu llama3.2:3b.'
                    : 'Lokalne AI wymaga zainstalowanej i uruchomionej Ollama oraz modelu llama3.2:3b.'}
              </span>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:10,marginTop:10,flexWrap:'wrap'}}>
              <button className="btn btn-primary" onClick={downloadLlama}
                disabled={llamaDownloading}>
                {localStatus.has_model
                  ? 'âś“ Llama 3.2 3B pobrana'
                  : llamaDownloading
                    ? `Pobieranieâ€¦ ${llamaDownload?.progress || 0}%`
                    : <>{Ic.download} Pobierz Llama 3.2 3B (~2 GB)</>}
              </button>
              {!localStatus.ollama_installed && (
                <span style={{fontSize:'.76rem',color:'var(--amber)'}}>Najpierw zainstaluj aplikacjÄ™ Ollama.</span>
              )}
            </div>
            {llamaDownloading && (
              <div style={{marginTop:10}}>
                <div className="progress-track"><div style={{width:`${llamaDownload?.progress || 0}%`}}></div></div>
                <div style={{fontSize:'.74rem',color:'var(--t3)',marginTop:6}}>{llamaDownload?.status || 'Pobieranie modeluâ€¦'}</div>
              </div>
            )}
            {localStatus.available && localStatus.models.length > 0 && (
              <div className="settings-row" style={{marginTop:10}}>
                <div>
                  <div className="settings-label">Model lokalny Ollama</div>
                  <div className="settings-desc">Lista zawiera tylko modele zainstalowane na tym komputerze.</div>
                </div>
                <select
                  className="size-input"
                  value={localStatus.selected_model || localStatus.models[0]}
                  onChange={e => changeOllamaModel(e.target.value)}
                  style={{minWidth:190}}
                >
                  {localStatus.models.map(model => <option key={model} value={model}>{model}</option>)}
                </select>
              </div>
            )}
            </>}
            {aiProvider === 'local' && (
            <div style={{display:'flex',alignItems:'center',gap:10,marginTop:10,flexWrap:'wrap'}}>
              <button className="btn btn-ghost" disabled={testingAI} onClick={testSelectedAI}>
                {testingAI ? 'Sprawdzanieâ€¦' : 'SprawdĹş wybrany tryb AI'}
              </button>
              {aiTestResult && (
                <span className={`status-badge ${aiTestResult.success ? 'status-ok' : 'status-error'}`}>
                  {aiTestResult.success ? 'âś“ ' : 'âś— '}{aiTestResult.message}
                </span>
              )}
            </div>
            )}
          </div>

          {/* OpenAI Settings */}
          {aiProvider === 'openai' && (
          <div className="settings-section">
            <div className="settings-section-title">OpenAI â€” wybĂłr jakoĹ›ci</div>
            <div className="settings-desc" style={{marginBottom:10}}>
              DziaĹ‚a przez internet i wymaga wĹ‚asnego klucza API. Luna jest najtaĹ„sza, Terra zbalansowana, a Sol najmocniejsza.
            </div>
            <div className="settings-row">
              <div>
                <div className="settings-label">Model OpenAI</div>
                <div className="settings-desc">WybĂłr zostanie zapamiÄ™tany.</div>
              </div>
              <select className="size-input" value={openaiModel} onChange={e => changeOpenaiModel(e.target.value)} style={{minWidth:220}}>
                <option value="gpt-5.6-luna">GPT-5.6 Luna â€” ekonomiczny</option>
                <option value="gpt-5.6-terra">GPT-5.6 Terra â€” zbalansowany</option>
                <option value="gpt-5.6-sol">GPT-5.6 Sol â€” najlepsza jakoĹ›Ä‡</option>
              </select>
            </div>
            <div className="settings-row">
              <div>
                <div className="settings-label">Status OpenAI</div>
                <div className="settings-desc">Klucz jest przechowywany lokalnie.</div>
              </div>
              <div>
                {openaiStatus === 'checking' && <span className="status-badge status-warning">Sprawdzam...</span>}
                {openaiStatus === 'ok' && <span className="status-badge status-ok">âś“ Klucz zapisany</span>}
                {openaiStatus === 'no_key' && <span className="status-badge status-error">âś• Brak klucza</span>}
                {openaiStatus === 'invalid' && <span className="status-badge status-error">âś• Klucz nieprawidĹ‚owy</span>}
                {openaiStatus === 'error' && <span className="status-badge status-error">âś• BĹ‚Ä…d</span>}
              </div>
            </div>
            {hasOpenaiKey ? (
              <div className="settings-row">
                <div>
                  <div className="settings-label">TwĂłj klucz API</div>
                  <div className="settings-desc">{openaiPreview}</div>
                </div>
                <button className="btn btn-ghost" onClick={() => setHasOpenaiKey(false)}>ZmieĹ„</button>
              </div>
            ) : (
              <div className="settings-row" style={{flexDirection:'column',alignItems:'stretch',gap:12}}>
                <div>
                  <div className="settings-label">Ustaw OpenAI API Key</div>
                  <div className="settings-desc" style={{marginBottom:8}}>
                    <a href="https://platform.openai.com/api-keys" target="_blank" style={{color:'var(--cyan)'}}>platform.openai.com/api-keys</a>
                  </div>
                  <input type="password" placeholder="sk-..." className="size-input" style={{width:'100%'}} value={openaiInput} onChange={e => setOpenaiInput(e.target.value)} />
                </div>
                <button className="btn btn-ghost" style={{background:'linear-gradient(135deg,var(--primary),var(--emerald))',color:'#fff'}} onClick={saveOpenaiKey}>
                  Zapisz klucz OpenAI
                </button>
              </div>
            )}
          </div>
          )}

          {/* Google Gemini Settings */}
          {aiProvider === 'gemini' && (
          <div className="settings-section">
            <div className="settings-section-title">Google Gemini â€” darmowy i szybki</div>
            <div className="settings-desc" style={{marginBottom:10}}>
              Gemini dziaĹ‚a przez internet i wymaga wĹ‚asnego klucza API. Limity zaleĹĽÄ… od konta Google AI Studio.
            </div>
            <div className="settings-row">
              <div>
                <div className="settings-label">Model Gemini</div>
                <div className="settings-desc">WybĂłr zostanie zapamiÄ™tany.</div>
              </div>
              <select className="size-input" value={geminiModel} onChange={e => changeGeminiModel(e.target.value)} style={{minWidth:220}}>
                <option value="gemini-3.6-flash">Gemini 3.6 Flash â€” polecany</option>
                <option value="gemini-3.5-flash">Gemini 3.5 Flash â€” inteligentny</option>
                <option value="gemini-3.5-flash-lite">Gemini 3.5 Flash-Lite â€” ekonomiczny</option>
                <option value="gemini-2.5-pro">Gemini 2.5 Pro â€” zĹ‚oĹĽone zadania</option>
              </select>
            </div>
            <div className="settings-row">
              <div>
                <div className="settings-label">Status Gemini</div>
                <div className="settings-desc">Klucz jest przechowywany lokalnie.</div>
              </div>
              <div>
                {geminiStatus === 'checking' && <span className="status-badge status-warning">Sprawdzam...</span>}
                {geminiStatus === 'ok' && <span className="status-badge status-ok">âś“ Klucz zapisany</span>}
                {geminiStatus === 'no_key' && <span className="status-badge status-error">âś• Brak klucza</span>}
                {geminiStatus === 'invalid' && <span className="status-badge status-error">âś• Klucz nieprawidĹ‚owy</span>}
                {geminiStatus === 'error' && <span className="status-badge status-error">âś• BĹ‚Ä…d</span>}
              </div>
            </div>
            {hasGeminiKey ? (
              <div className="settings-row">
                <div>
                  <div className="settings-label">TwĂłj klucz API</div>
                  <div className="settings-desc">{geminiPreview}</div>
                </div>
                <button className="btn btn-ghost" onClick={() => setHasGeminiKey(false)}>ZmieĹ„</button>
              </div>
            ) : (
              <div className="settings-row" style={{flexDirection:'column',alignItems:'stretch',gap:12}}>
                <div>
                  <div className="settings-label">Ustaw Google Gemini API Key</div>
                  <div className="settings-desc" style={{marginBottom:8}}>
                    <a href="https://aistudio.google.com/app/apikey" target="_blank" style={{color:'#4285f4'}}>aistudio.google.com/app/apikey</a> â†’ Zaloguj siÄ™ â†’ Create API Key
                  </div>
                  <input type="text" placeholder="AIza..." className="size-input" style={{width:'100%'}} value={geminiInput} onChange={e => setGeminiInput(e.target.value)} />
                </div>
                <button className="btn btn-ghost" style={{background:'linear-gradient(135deg,#4285f4,#34a853)',color:'#fff'}} onClick={saveGeminiKey}>
                  Zapisz klucz Gemini
                </button>
              </div>
            )}
          </div>
          )}

          {/* DeepSeek Settings */}
          {aiProvider === 'deepseek' && (
          <div className="settings-section">
            <div className="settings-section-title">
              DeepSeek AI â€” tryb internetowy
            </div>

            <div className="settings-desc" style={{marginBottom:10}}>Wymaga wĹ‚asnego klucza API i poĹ‚Ä…czenia z internetem.</div>
            <div className="settings-desc" style={{marginBottom:10}}>UĹĽywany model: DeepSeek V4 Flash.</div>

            <div className="settings-row">
              <div>
                <div className="settings-label">Status DeepSeek</div>
                <div className="settings-desc">Czy masz ustawiony klucz API</div>
              </div>
              <div>
                {deepseekStatus === 'checking' && <span className="status-badge status-warning">âŹł Sprawdzam...</span>}
                {deepseekStatus === 'ok' && <span className="status-badge status-ok">âś“ Klucz zapisany</span>}
                {deepseekStatus === 'no_key' && <span className="status-badge status-error">âś— Brak klucza</span>}
                {deepseekStatus === 'invalid' && <span className="status-badge status-error">âś— Klucz nieprawidĹ‚owy</span>}
                {deepseekStatus === 'error' && <span className="status-badge status-error">âś— BĹ‚Ä…d</span>}
              </div>
            </div>

            {hasDeepseekKey && (
              <div className="settings-row">
                <div>
                  <div className="settings-label">TwĂłj klucz API</div>
                  <div className="settings-desc">{deepseekPreview}</div>
                </div>
                <button className="btn btn-ghost" onClick={() => setHasDeepseekKey(false)}>
                  ZmieĹ„
                </button>
              </div>
            )}

            {!hasDeepseekKey && (
              <div className="settings-row" style={{flexDirection:'column',alignItems:'stretch',gap:12}}>
                <div>
                  <div className="settings-label">Ustaw DeepSeek API Key (2 minuty!)</div>
                  <div className="settings-desc" style={{marginBottom:8}}>
                    <a href="https://platform.deepseek.com" target="_blank" style={{color:'var(--emerald)',fontWeight:600}}>platform.deepseek.com</a> â†’ Sign up przez Google â†’ API Keys â†’ Create â†’ Skopiuj
                  </div>
                  <input 
                    type="text" 
                    placeholder="sk-..." 
                    className="size-input" 
                    style={{width:'100%',marginBottom:8}}
                    value={deepseekInput}
                    onChange={e => setDeepseekInput(e.target.value)}
                  />
                </div>
                <button 
                  className="btn btn-ghost"
                  style={{background:'linear-gradient(135deg,var(--emerald),var(--cyan))',color:'#fff',fontWeight:600}}
                  onClick={saveDeepseekKey}
                >
                  đź’ľ Zapisz DeepSeek Key
                </button>
              </div>
            )}
          </div>
          )}

          {/* Groq Settings */}
          {aiProvider === 'groq' && (
          <div className="settings-section">
            <div className="settings-section-title">
              âšˇ Groq AI
            </div>
            <div className="settings-desc" style={{marginBottom:10}}>Szybki model produkcyjny GPTâ€‘OSS 20B.</div>
            
            <div className="settings-row">
              <div>
                <div className="settings-label">Status Groq API</div>
                <div className="settings-desc">Czy masz ustawiony klucz API</div>
              </div>
              <div>
                {groqStatus === 'checking' && <span className="status-badge status-warning">âŹł Sprawdzam...</span>}
                {groqStatus === 'ok' && <span className="status-badge status-ok">âś“ Klucz zapisany</span>}
                {groqStatus === 'no_key' && <span className="status-badge status-error">âś— Brak klucza</span>}
                {groqStatus === 'invalid' && <span className="status-badge status-error">âś— Klucz nieprawidĹ‚owy</span>}
                {groqStatus === 'error' && <span className="status-badge status-error">âś— BĹ‚Ä…d</span>}
              </div>
            </div>

            {hasGroqKey && (
              <div className="settings-row">
                <div>
                  <div className="settings-label">TwĂłj klucz API</div>
                  <div className="settings-desc">{groqPreview}</div>
                </div>
                <button className="btn btn-ghost" onClick={() => setHasGroqKey(false)}>
                  ZmieĹ„
                </button>
              </div>
            )}

            {!hasGroqKey && (
              <div className="settings-row" style={{flexDirection:'column',alignItems:'stretch',gap:12}}>
                <div>
                  <div className="settings-label">Ustaw Groq API Key</div>
                  <div className="settings-desc" style={{marginBottom:8}}>
                    <a href="https://console.groq.com" target="_blank" style={{color:'var(--cyan)'}}>console.groq.com</a> â†’ Sign up â†’ API Keys â†’ Create â†’ Skopiuj
                  </div>
                  <input 
                    type="text" 
                    placeholder="gsk_..." 
                    className="size-input" 
                    style={{width:'100%',marginBottom:8}}
                    value={groqInput}
                    onChange={e => setGroqInput(e.target.value)}
                  />
                </div>
                <button 
                  className="btn btn-ghost"
                  style={{background:'linear-gradient(135deg,var(--primary),var(--cyan))',color:'#fff'}}
                  onClick={saveGroqKey}
                >
                  đź’ľ Zapisz klucz Groq
                </button>
              </div>
            )}
          </div>
          )}

          {aiProvider !== 'local' && (
          <div className="settings-section">
            <div style={{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap'}}>
              <button className="btn btn-ghost" disabled={testingAI} onClick={testSelectedAI}>
                {testingAI ? 'Sprawdzanieâ€¦' : 'SprawdĹş wybrany tryb AI'}
              </button>
              {aiTestResult && (
                <span className={`status-badge ${aiTestResult.success ? 'status-ok' : 'status-error'}`}>
                  {aiTestResult.success ? 'âś“ ' : 'âś• '}{aiTestResult.message}
                </span>
              )}
            </div>
          </div>
          )}

          {/* Autostart */}
          <div className="settings-section">
            <div className="settings-section-title">{Ic.shield} Poziom bezpieczeĹ„stwa</div>
            <div className="safety-mode-picker">
              <button className={safetyMode === 'safe' ? 'active safe' : ''} onClick={() => onSafetyModeChange?.('safe')}>
                <span>{Ic.shield}</span><div><strong>Tryb bezpieczny</strong><small>Ukrywa trwaĹ‚e usuwanie, gĹ‚Ä™bokie czyszczenie i ryzykowne zmiany.</small></div>
              </button>
              <button className={safetyMode === 'advanced' ? 'active advanced' : ''} onClick={() => onSafetyModeChange?.('advanced')}>
                <span>{Ic.settings}</span><div><strong>Tryb zaawansowany</strong><small>Pokazuje wszystkie funkcje po zaakceptowaniu ostrzeĹĽenia.</small></div>
              </button>
            </div>
          </div>

          {/* Autostart */}
          <div className="settings-section">
            <div className="settings-section-title">
              {Ic.power} Autostart Windows
            </div>
            
            <div className="settings-row">
              <div>
                <div className="settings-label">Uruchamiaj przy starcie systemu</div>
                <div className="settings-desc">Aplikacja otworzy siÄ™ automatycznie po zalogowaniu</div>
              </div>
              <div 
                className={`switch ${autostart ? 'on' : ''}`}
                onClick={toggleAutostart}
                style={{opacity: autostartLoading ? 0.5 : 1, cursor: autostartLoading ? 'not-allowed' : 'pointer'}}
              >
                <div className="switch-thumb"></div>
              </div>
            </div>
          </div>

          {/* Version */}
          <div className="settings-section update-settings-section">
            <div className="settings-section-title">{Ic.download} Aktualizacje aplikacji</div>
            <div className="settings-row update-settings-row">
              <div><div className="settings-label">Zainstalowana wersja {APP_VERSION}</div>
                <div className="settings-desc">Aktualizacje internetowe sÄ… teraz sprawdzane automatycznie przy uruchomieniu. Pobranie i instalacja wymagajÄ… potwierdzenia.</div></div>
              <button className="btn btn-ghost" onClick={checkAppUpdate} disabled={updateChecking || !RELEASE_UPDATES_ENABLED}>
                {RELEASE_UPDATES_ENABLED ? (updateChecking ? 'Sprawdzanieâ€¦' : 'SprawdĹş aktualizacje') : 'WkrĂłtce'}
              </button>
            </div>
            {updateCheck?.update_available && <div className="toast toast-success">{Ic.download}<span>DostÄ™pna wersja {updateCheck.latest_version}. Zamknij Ustawienia, aby zobaczyÄ‡ szczegĂłĹ‚y.</span></div>}
            {updateCheck && !updateCheck.update_available && !updateCheck.error && <div className="toast toast-success">{Ic.check}<span>Masz najnowszÄ… wersjÄ™.</span></div>}
            {updateCheck?.error && <div className="toast toast-warning">{Ic.warn}<span>{updateCheck.error}</span></div>}
          </div>

          <div style={{marginTop:24,padding:16,background:'rgba(99,102,241,.08)',border:'1px solid rgba(99,102,241,.2)',borderRadius:'var(--r-md)',textAlign:'center'}}>
            <div style={{fontSize:'.9rem',color:'var(--t2)'}}>Smart Assistant Maciek</div>
            <div style={{fontSize:'1.3rem',fontWeight:700,color:'var(--cyan)',marginTop:4}}>v{APP_VERSION} â€˘ Maciek Edition</div>
            <div style={{fontSize:'.75rem',color:'var(--t3)',marginTop:6}}>Lokalne AI â€˘ OpenAI â€˘ DeepSeek â€˘ Groq</div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   AIChatPanel
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const AIChatPanel = React.forwardRef(({ folders, showToast, activeTab }, ref) => {
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'system', text: 'đź¤– CzeĹ›Ä‡! Pytaj o dyski, foldery, bezpieczeĹ„stwo i funkcje Smart Assistant Maciek.' },
    { role: 'system', text: 'Odpowiedzi rozdzielajÄ… fakty z aplikacji od zaleceĹ„. JeĹ›li brakuje wyniku skanu, AI powinno powiedzieÄ‡ to wprost.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [aiProvider, setAiProvider] = useState('local');
  const [providerStatus, setProviderStatus] = useState({local:false,openai:false,deepseek:false,groq:false});
  const [providerLoading, setProviderLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      api('get_ai_provider'),
      api('get_local_ai_status'),
      api('get_openai_api_key'),
      api('get_deepseek_api_key'),
      api('get_groq_api_key'),
      api('get_gemini_api_key'),
    ]).then(([selected, local, openai, deepseek, groq, gemini]) => {
      if (!active) return;
      const selectedProvider = selected?.provider || 'local';
      const configured = {
        local: Boolean(local?.available && local?.has_model),
        openai: Boolean(openai?.has_key),
        deepseek: Boolean(deepseek?.has_key),
        groq: Boolean(groq?.has_key),
        gemini: Boolean(gemini?.has_key),
      };
      setAiProvider(selectedProvider);
      setProviderStatus(configured);
      if (configured[selectedProvider] && selectedProvider !== 'local') {
        api('test_ai_connection', selectedProvider).then(result => {
          if (!active) return;
          setProviderStatus(current => ({...current, [selectedProvider]:Boolean(result?.success)}));
        }).catch(() => {
          if (active) setProviderStatus(current => ({...current, [selectedProvider]:false}));
        });
      }
    }).catch(() => {
      showToast('Nie udaĹ‚o siÄ™ sprawdziÄ‡ dostÄ™pnych modeli AI.', 'warning');
    }).finally(() => {
      if (active) setProviderLoading(false);
    });
    return () => { active = false; };
  }, []);

  const changeProvider = async (provider) => {
    setProviderLoading(true);
    try {
      const test = await api('test_ai_connection', provider);
      if (!test?.success) {
        setProviderStatus(current => ({...current, [provider]:false}));
        throw new Error(test?.message || 'Wybrany tryb AI nie jest teraz gotowy.');
      }
      const result = await api('set_ai_provider', provider);
      if (!result?.success) throw new Error(result?.message || 'Nie udaĹ‚o siÄ™ zapisaÄ‡ wyboru.');
      setAiProvider(provider);
      setProviderStatus(current => ({...current, [provider]:true}));
      const names = {local:'Lokalne AI (Llama)',openai:'OpenAI',deepseek:'DeepSeek',groq:'Groq',gemini:'Google Gemini'};
      showToast(`Wybrano: ${names[provider]}`, 'success');
    } catch (error) {
      showToast(error?.message || 'Nie udaĹ‚o siÄ™ zmieniÄ‡ AI.', 'warning');
    } finally {
      setProviderLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  // Expose addScanResult to parent via ref
  React.useImperativeHandle(ref, () => ({
    addScanResult: (result) => {
      let scanMessage;
      
      if (typeof result === 'string') {
        // Nowy format - zwykĹ‚y string
        scanMessage = {
          role: 'assistant',
          text: `đź¤– **AI AUTO-SCAN**

${result}`
        };
      } else {
        // Stary format - obiekt z analysis
        scanMessage = {
          role: 'assistant',
          text: `đź”Ť **AI AUTO-SCAN ZAKOĹCZONY!**

Przeanalizowano:\nâ€˘ ${result.folders_count} duĹĽych folderĂłw\nâ€˘ ${result.drives_count} dyskĂłw

${result.analysis}`
        };
      }
      
      setMessages(m => [...m, scanMessage]);
    }
  }));

  const askAI = async (question, folderPath = null) => {
    if (!question.trim() && !folderPath) return;
    
    const userMsg = question || `Czy mogÄ™ bezpiecznie usunÄ…Ä‡ folder: ${folderPath}?`;
    setMessages(m => [...m, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      let response;
      
      // Przygotuj peĹ‚ny kontekst aplikacji
      const fullContext = {
        activeTab,
        folders: folders.slice(0, 20).map(f => ({
          name: f.name,
          size_gb: f.size_gb,
          type: f.type,
          path: f.path
        })),
        question: userMsg
      };
      
      if (folderPath) {
        // Pytanie o konkretny folder
        response = await api('ask_ai_with_context', JSON.stringify(fullContext), folderPath);
      } else {
        // OgĂłlne pytanie z kontekstem
        response = await api('ask_ai_with_context', JSON.stringify(fullContext));
      }
      
      setMessages(m => [...m, { role: 'assistant', text: response }]);
    } catch (err) {
      setMessages(m => [...m, { role: 'assistant', text: 'âťŚ BĹ‚Ä…d poĹ‚Ä…czenia z AI: ' + (err.message || 'nieznany bĹ‚Ä…d') }]);
    } finally {
      setLoading(false);
    }
  };

  // Smart pytania dopasowane do aktualnej zakĹ‚adki
  const getSmartQuestions = () => {
    switch(activeTab) {
      case 'drives':
        return [
          'Co mogÄ™ bezpiecznie usunÄ…Ä‡?',
          'KtĂłre foldery zajmujÄ… najwiÄ™cej?',
          'Jak zwolniÄ‡ miejsce na dysku?'
        ];
      case 'cleaner':
        return [
          'Co czyĹ›ci kaĹĽda kategoria?',
          'KtĂłre opcje sÄ… bezpieczne?',
          'Co robiÄ… "niebezpieczne" kategorie?'
        ];
      case 'autostart':
        return [
          'KtĂłre programy mogÄ™ wyĹ‚Ä…czyÄ‡?',
          'Co spowalnia mĂłj komputer?',
          'Jak przyspieszyÄ‡ uruchamianie?'
        ];
      case 'security':
        return [
          'Jakie zagroĹĽenia znaleziono?',
          'Jak siÄ™ zabezpieczyÄ‡?',
          'Co zrobiÄ‡ z wykrytymi problemami?'
        ];
      default:
        return [
          'Co mogÄ™ ulepszyÄ‡ w systemie?',
          'Jak przyspieszyÄ‡ Windows?',
          'Jakie problemy wykryto?'
        ];
    }
  };

  const quickQuestions = getSmartQuestions();

  return (
    <div className={`ai-chat-panel ${minimized ? 'minimized' : ''}`}>
      <div className="ai-chat-header" onClick={() => setMinimized(!minimized)}>
        <div className="ai-title">
          {Ic.robot}
          <span>AI Asystent</span>
          <span className="ai-badge">BETA</span>
        </div>
        <div style={{color:'var(--t3)',fontSize:'1.2rem'}}>
          {minimized ? Ic.plus : Ic.minus}
        </div>
      </div>

      {!minimized && (
        <>
          <div className="ai-provider-bar">
            <label htmlFor="chat-ai-provider">UĹĽywane AI</label>
            <select
              id="chat-ai-provider"
              className="sel ai-provider-select"
              value={aiProvider}
              disabled={providerLoading || loading}
              onChange={event => changeProvider(event.target.value)}
            >
              <option value="local" disabled={!providerStatus.local}>
                Llama lokalnie{providerStatus.local ? '' : ' â€” niedostÄ™pna'}
              </option>
              <option value="openai" disabled={!providerStatus.openai}>
                OpenAI{providerStatus.openai ? '' : ' â€” brak klucza'}
              </option>
              <option value="gemini" disabled={!providerStatus.gemini}>
                Google Gemini{providerStatus.gemini ? '' : ' â€” brak klucza'}
              </option>
              <option value="deepseek" disabled={!providerStatus.deepseek}>
                DeepSeek{providerStatus.deepseek ? '' : ' â€” brak klucza'}
              </option>
              <option value="groq" disabled={!providerStatus.groq}>
                Groq{providerStatus.groq ? '' : ' â€” brak klucza'}
              </option>
            </select>
            {providerStatus[aiProvider] ? (
              <span className="status-badge status-ok">âś“ Gotowy</span>
            ) : (
              <span className="status-badge status-error">âś— Nie gotowy</span>
            )}
          </div>
          <div className="ai-context-note">
            {Ic.shield}<span>AI otrzymuje ograniczony kontekst. ĹšcieĹĽki folderĂłw sÄ… najpierw klasyfikowane lokalnie, a model dostaje reguĹ‚Ä™ bezpieczeĹ„stwa zamiast surowej Ĺ›cieĹĽki.</span>
          </div>
          <div className="ai-chat-body">
            {messages.map((msg, i) => (
              <div key={i} className={`ai-message ${msg.role}`}>
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="ai-message assistant">
                <span className="spinner" style={{width:14,height:14,borderWidth:2,display:'inline-block',marginRight:6}}></span>
                MyĹ›lÄ™...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div style={{padding:'0 16px'}}>
            <div className="ai-quick-btns">
              {quickQuestions.map((q, i) => (
                <button 
                  key={i} 
                  className="quick-btn"
                  onClick={() => askAI(q)}
                  disabled={loading}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="ai-chat-input">
            <input 
              className="ai-input"
              placeholder="Zapytaj AI o cokolwiek..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && !loading && askAI(input)}
              disabled={loading}
            />
            <button 
              className="btn-ai"
              onClick={() => askAI(input)}
              disabled={loading || !input.trim()}
            >
              {Ic.send}
            </button>
          </div>
        </>
      )}
    </div>
  );
});

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   ScanProgressModal - ClamAV Antivirus Scan Progress
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function ScanProgressModal({ scanId, pathName, onClose, onMinimize, onQuarantine }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Inicjalizacja...');
  const [scanned, setScanned] = useState(0);
  const [infected, setInfected] = useState(0);
  const [currentFile, setCurrentFile] = useState('');
  const [active, setActive] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [threats, setThreats] = useState([]);
  const [quarantinedPaths, setQuarantinedPaths] = useState(new Set());
  const [aborted, setAborted] = useState(false);
  const [error, setError] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [etaSeconds, setEtaSeconds] = useState(null);
  const [engineStates, setEngineStates] = useState([]);
  const [partialSuccess, setPartialSuccess] = useState(false);

  useEffect(() => {
    if (!scanId) return;

    const interval = setInterval(async () => {
      try {
        const result = await api('clamav_scan_progress', scanId);
        
        setProgress(result.progress || 0);
        setStatus(result.status || 'Skanowanie...');
        setScanned(result.scanned || 0);
        setInfected(result.infected || 0);
        setCurrentFile(result.current_file || '');
        setThreats(result.threats || []);
        setError(result.error || null);
        setElapsedSeconds(result.elapsed_seconds || 0);
        setEtaSeconds(result.eta_seconds ?? null);
        setEngineStates(result.engine_states || []);
        setPartialSuccess(Boolean(result.partial_success));
        if (!result.active) {
          setActive(false);
          setCompleted(true);
          clearInterval(interval);
        }
      } catch (err) {
        console.error('Progress poll error:', err);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [scanId]);

  const icon = active ? 'đź”Ť' : (aborted ? 'âŹąď¸Ź' : partialSuccess ? 'âš ď¸Ź' : error ? 'âťŚ' : infected > 0 ? 'âš ď¸Ź' : 'âś…');
  const title = active ? 'Skanowanie antywirusowe w toku...' : 
                (aborted ? 'Skanowanie przerwane' :
                 partialSuccess ? 'Skanowanie zakoĹ„czone czÄ™Ĺ›ciowo' :
                 error ? 'Skanowanie nie powiodĹ‚o siÄ™' : 
                 infected > 0 ? `Wykryto ${infected} zagroĹĽeĹ„!` : 
                 'Nie wykryto zagroĹĽeĹ„');
  const formatDuration = seconds => {
    if (seconds === null || seconds === undefined) return 'obliczanieâ€¦';
    if (seconds < 60) return `${seconds} s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins < 60) return `${mins} min ${secs} s`;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return `${hours} h ${remainingMins} min`;
  };

  const handleQuarantine = async (threat) => {
    await onQuarantine(threat);
    setQuarantinedPaths(prev => new Set([...prev, threat.file]));
  };

  const handleAbort = async () => {
    if (!window.confirm('PrzerwaÄ‡ skanowanie?\\n\\nWykryte zagroĹĽenia do tej pory bÄ™dÄ… dostÄ™pne.')) return;
    try {
      await api('clamav_scan_abort', scanId);
      setAborted(true);
      setActive(false);
      setCompleted(true);
      setStatus('Przerwano przez uĹĽytkownika');
    } catch (err) {
      console.error('Abort error:', err);
    }
  };

  const visibleThreats = threats.filter(t => !quarantinedPaths.has(t.file));

  return (
    <div className="scan-modal" onClick={completed ? onClose : undefined}>
      <div className="scan-panel" onClick={e => e.stopPropagation()}>
        <div className="scan-icon-big">{icon}</div>

        <h2 style={{fontFamily:'var(--fh)',fontSize:'1.6rem',fontWeight:800,textAlign:'center',marginBottom:8}}>
          {title}
        </h2>

        <p style={{fontSize:'.9rem',color:'var(--t2)',textAlign:'center'}}>
          {pathName}
        </p>

        <div className="progress-container">
          <div className="progress-fill" style={{width: `${progress}%`}}></div>
        </div>

        <div className="progress-percent">{progress}%</div>
        <div className="scan-status-text">{status}</div>
        <div style={{textAlign:'center',fontSize:'.8rem',color:'var(--t2)',marginTop:4}}>
          Czas: <strong style={{color:'var(--t1)'}}>{formatDuration(elapsedSeconds)}</strong>
          {' â€˘ '}PozostaĹ‚o okoĹ‚o: <strong style={{color:'var(--cyan)'}}>{active ? formatDuration(etaSeconds) : '0 s'}</strong>
        </div>

        {error && <div className="toast toast-warning" style={{marginTop:14}}>{Ic.warn}<span>{error}</span></div>}

        {engineStates.length > 0 && (
          <div style={{display:'flex',flexDirection:'column',gap:10,marginTop:16}}>
            {engineStates.map(engine => (
              <div key={engine.id} style={{background:'rgba(10,18,35,.7)',border:'1px solid var(--border)',borderRadius:'var(--r-md)',padding:'12px'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <strong style={{fontSize:'.88rem'}}>{engine.name}</strong>
                    {engine.id === 'clamav' && <span style={{fontSize:'.65rem',color:'#fbbf24',background:'rgba(245,158,11,.15)',padding:'2px 6px',borderRadius:'6px'}}>wolny</span>}
                  </div>
                  <span style={{fontSize:'.8rem',fontWeight:600,color:engine.error?'var(--rose)':engine.active?'var(--cyan)':'var(--emerald)'}}>
                    {engine.error ? 'âťŚ bĹ‚Ä…d' : engine.active ? `${engine.progress || 0}%` : `âś… ${engine.infected || 0} zagroĹĽeĹ„`}
                  </span>
                </div>
                {engine.active && (
                  <div style={{height:'6px',background:'rgba(255,255,255,.08)',borderRadius:'4px',overflow:'hidden'}}>
                    <div style={{
                      height:'100%',
                      width:`${engine.progress || 0}%`,
                      background:`linear-gradient(90deg,${engine.id==='clamav'?'#f59e0b,#fbbf24':'var(--emerald),var(--cyan)'})`,
                      borderRadius:'4px',
                      transition:'width .5s cubic-bezier(.4,0,.2,1)'
                    }}></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {currentFile && active && (
          <div className="scan-current-file">đź“„ {currentFile}</div>
        )}

        <div className="scan-stats-container">
          <div className="scan-stat-item">
            <div className="scan-stat-number" style={{color:'var(--cyan)'}}>
              {scanned.toLocaleString()}
            </div>
            <div className="scan-stat-name">Pliki</div>
          </div>
          <div className="scan-stat-item">
            <div className="scan-stat-number" style={{color: infected > 0 ? 'var(--rose)' : 'var(--emerald)'}}>
              {infected}
            </div>
            <div className="scan-stat-name">ZagroĹĽenia</div>
          </div>
          <div className="scan-stat-item">
            <div className="scan-stat-number" style={{color:'var(--amber)',fontSize:'2rem'}}>
              {active ? 'âŹ±ď¸Ź' : 'âś…'}
            </div>
            <div className="scan-stat-name">Status</div>
          </div>
        </div>

        {completed && visibleThreats.length > 0 && (
          <div className="threat-list">
            {visibleThreats.map((threat, index) => (
              <div className="threat-row" key={`${threat.file}-${index}`}>
                <div className="threat-info">
                  <div className="threat-name">{threat.virus}</div>
                  <div className="threat-path">{threat.engine ? `${threat.engine} Â· ` : ''}{threat.file}</div>
                </div>
                <button className="btn btn-uninstall" onClick={() => handleQuarantine(threat)}>
                  Do kwarantanny
                </button>
              </div>
            ))}
          </div>
        )}

        {completed && threats.length > 0 && visibleThreats.length === 0 && (
          <div className="toast toast-success" style={{marginTop:16}}>
            {Ic.check}
            <span>Wszystkie zagroĹĽenia zostaĹ‚y przeniesione do kwarantanny.</span>
          </div>
        )}

        <div style={{display:'flex',gap:12,marginTop:32,justifyContent:'center',flexWrap:'wrap'}}>
          {completed ? (
            <button className="btn btn-scan-action" onClick={onClose}>
              {Ic.check} Zamknij
            </button>
          ) : (
            <>
              <button className="btn btn-ghost" onClick={onMinimize} style={{opacity:0.7}}>
                {Ic.minus} ZwiĹ„ (skanowanie w tle)
              </button>
              <button className="btn btn-uninstall" onClick={handleAbort}>
                {Ic.x} Przerwij skanowanie
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function BackgroundScanBar({ scan, onOpen, onDismiss }) {
  const [state, setState] = useState({
    active:true, progress:0, status:'Skanowanieâ€¦', scanned:0, infected:0,
    elapsed_seconds:0, eta_seconds:null, error:null
  });

  useEffect(() => {
    let stopped = false;
    const poll = async () => {
      try {
        const result = await api('clamav_scan_progress', scan.id);
        if (!stopped) setState(result);
        if (!stopped && result.active) setTimeout(poll, 700);
      } catch {
        if (!stopped) setTimeout(poll, 1200);
      }
    };
    poll();
    return () => { stopped = true; };
  }, [scan.id]);

  const formatDuration = seconds => {
    if (seconds === null || seconds === undefined) return 'obliczanieâ€¦';
    if (seconds < 60) return `${seconds} s`;
    return `${Math.floor(seconds / 60)} min ${seconds % 60} s`;
  };

  return (
    <div className={`background-scan ${state.error ? 'error' : state.active ? 'active' : 'done'}`}>
      <button className="background-scan-main" onClick={onOpen}>
        <div className="background-scan-icon">{state.active ? 'đź”Ť' : state.error ? 'âťŚ' : state.infected > 0 ? 'âš ď¸Ź' : 'âś…'}</div>
        <div className="background-scan-content">
          <div className="background-scan-head">
            <strong>{state.active ? 'Skanowanie w tle' : state.error ? 'BĹ‚Ä…d skanowania' : 'Skanowanie zakoĹ„czone'}</strong>
            <span>{state.progress || 0}%</span>
          </div>
          <div className="background-scan-track">
            <div style={{width:`${state.progress || 0}%`}}></div>
          </div>
          <div className="background-scan-meta">
            {state.scanned || 0} plikĂłw â€˘ {state.infected || 0} zagroĹĽeĹ„ â€˘ Czas {formatDuration(state.elapsed_seconds || 0)}
            {state.active && <> â€˘ PozostaĹ‚o okoĹ‚o {formatDuration(state.eta_seconds)}</>}
          </div>
          <div className="background-scan-path">{scan.path}</div>
        </div>
      </button>
      {!state.active && <button className="close-btn" onClick={onDismiss} title="UsuĹ„ zakoĹ„czony skan">{Ic.x}</button>}
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   SecurityScanner
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function SecurityScanner({ showToast, isActive, onNavigate }) {
  const [clamav, setClamav] = useState(null);
  const [engines, setEngines] = useState([]);
  const [selectedEngines, setSelectedEngines] = useState([]);
  const [drives, setDrives] = useState([]);
  const [selectedDrive, setSelectedDrive] = useState('C');
  const [scanMode, setScanMode] = useState('quick');
  const [scan, setScan] = useState(null);
  const [scanModalOpen, setScanModalOpen] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadState, setDownloadState] = useState(null);
  const [quarantine, setQuarantine] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [quarantineDragActive, setQuarantineDragActive] = useState(false);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [installPromptOpen, setInstallPromptOpen] = useState(false);
  const [installPromptChecked, setInstallPromptChecked] = useState(false);

  const refresh = useCallback(async () => {
    const [statusResult, enginesResult, drivesResult, quarantineResult] = await Promise.allSettled([
      api('clamav_check'), api('antivirus_engines'), api('get_drives'), api('clamav_quarantine_list')
    ]);
    const status = statusResult.status === 'fulfilled' ? statusResult.value : null;
    const engineList = enginesResult.status === 'fulfilled' ? (enginesResult.value || []) : [];
    let driveList = drivesResult.status === 'fulfilled' ? (drivesResult.value || []) : [];
    const quarantineList = quarantineResult.status === 'fulfilled' ? (quarantineResult.value || []) : [];
    for (let attempt = 0; !driveList.length && attempt < 3; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 300 * (attempt + 1)));
      try { driveList = await api('get_drives') || []; } catch {}
    }
    if (status) setClamav(status);
    // Pokazuj tylko wykryte silniki (zainstalowane)
    const detectedEngines = (engineList || []).filter(engine => engine.installed);
    setEngines(detectedEngines);
    setSelectedEngines(current => {
      const available = (engineList || []).filter(engine => engine.supported && engine.installed && engine.ready);
      const validCurrent = current.filter(id => available.some(engine => engine.id === id));
      if (validCurrent.length) return validCurrent;
      const preferred = available.find(engine => engine.id === 'clamav') || available[0];
      return preferred ? [preferred.id] : [];
    });
    setDrives(driveList);
    setQuarantine(quarantineList);
    if (driveList?.length && selectedDrive !== 'ALL' && !driveList.some(d => d.letter === selectedDrive)) {
      setSelectedDrive(driveList[0].letter);
    }
  }, [selectedDrive]);

  useEffect(() => { refresh(); }, []);

  useEffect(() => {
    api('get_ui_preferences').then(preferences => {
      if (preferences?.security_selected_drive) {
        setSelectedDrive(preferences.security_selected_drive);
      }
      if (Array.isArray(preferences?.security_engines)) {
        setSelectedEngines(preferences.security_engines);
      }
      if (preferences?.security_scan_mode === 'quick' || preferences?.security_scan_mode === 'full') {
        setScanMode(preferences.security_scan_mode);
      }
      setPreferencesLoaded(true);
    }).catch(() => setPreferencesLoaded(true));
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;
    api('save_ui_preferences', {
      security_selected_drive: selectedDrive,
      security_engines: selectedEngines,
      security_scan_mode: scanMode
    }).catch(() => {});
  }, [selectedDrive, selectedEngines, scanMode, preferencesLoaded]);

  useEffect(() => {
    if (preferencesLoaded && drives.length && selectedDrive !== 'ALL' &&
        !drives.some(drive => drive.letter === selectedDrive)) {
      setSelectedDrive(drives[0].letter);
    }
  }, [drives, selectedDrive, preferencesLoaded]);

  useEffect(() => {
    if (!preferencesLoaded || !engines.length) return;
    setSelectedEngines(current => {
      const available = engines.filter(engine => engine.supported && engine.installed && engine.ready);
      const valid = current.filter(id => available.some(engine => engine.id === id));
      if (valid.length) return valid;
      const preferred = available.find(engine => engine.id === 'clamav') || available[0];
      return preferred ? [preferred.id] : [];
    });
  }, [engines, preferencesLoaded]);

  useEffect(() => {
    if (!isActive || !clamav || clamav.installed || installPromptChecked) return;
    api('get_ui_preferences').then(preferences => {
      if (!preferences?.clamav_install_prompt) setInstallPromptOpen(true);
      setInstallPromptChecked(true);
    }).catch(() => setInstallPromptChecked(true));
  }, [isActive, clamav, installPromptChecked]);

  const answerInstallPrompt = async accepted => {
    await api('save_ui_preferences', {
      clamav_install_prompt: accepted ? 'accepted' : 'declined'
    }).catch(() => {});
    setInstallPromptOpen(false);
    showToast(accepted
      ? 'ZapamiÄ™tano. Instalacja rozpocznie siÄ™ dopiero po klikniÄ™ciu â€žZainstaluj ClamAVâ€ť.'
      : 'ZapamiÄ™tano. ClamAV nie zostanie pobrany ani zainstalowany automatycznie.',
      'info', 10000);
  };

  const beginScan = async (path, driveLetter=null) => {
    if (!selectedEngines.length) {
      showToast('Wybierz przynajmniej jeden dostÄ™pny silnik antywirusowy.', 'warning');
      return;
    }
    const result = driveLetter
      ? driveLetter === 'ALL'
        ? await api('antivirus_scan_computer', selectedEngines, scanMode === 'quick', null)
        : await api('antivirus_scan_drive', driveLetter, selectedEngines, scanMode === 'quick', null)
      : await api('antivirus_scan_path', path, selectedEngines, false, null);
    if (result.success) {
      setScan({id: result.scan_id, path: driveLetter === 'ALL' ? 'CaĹ‚y komputer' : driveLetter ? `${driveLetter}:\\` : path});
      setScanModalOpen(true);
    }
    else showToast(result.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ skanowania.', 'warning');
  };

  const beginDroppedScan = async paths => {
    console.log('beginDroppedScan called with:', paths);
    if (!selectedEngines.length) {
      showToast('Wybierz przynajmniej jeden dostÄ™pny silnik antywirusowy.', 'warning');
      return;
    }
    console.log('Calling antivirus_scan_paths with engines:', selectedEngines);
    const result = await api('antivirus_scan_paths', paths, selectedEngines, false, null);
    console.log('Scan API result:', result);
    if (result.success) {
      setScan({id: result.scan_id, path: paths.length === 1 ? paths[0] : `${paths.length} przeciÄ…gniÄ™tych plikĂłw`});
      setScanModalOpen(true);
      showToast('Skanowanie rozpoczÄ™te', 'success');
    } else {
      showToast(result.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ skanowania.', 'warning');
    }
  };

  useEffect(() => {
    window.handleDroppedFiles = paths => {
      console.log('handleDroppedFiles called with:', paths);
      setDragActive(false);
      if (Array.isArray(paths) && paths.length) beginDroppedScan(paths);
    };
    window.handleQuarantineDroppedFiles = async paths => {
      setQuarantineDragActive(false);
      if (!Array.isArray(paths) || !paths.length) return;
      const filePath = paths[0];
      if (!window.confirm(`PrzenieĹ›Ä‡ plik do kwarantanny?

${filePath}

Plik bÄ™dzie moĹĽna przywrĂłciÄ‡ pĂłĹşniej.`)) return;
      const result = await api('clamav_quarantine', filePath, 'RÄ™czne przeniesienie');
      showToast(result.success ? 'âś… Plik przeniesiony do kwarantanny' : `âťŚ ${result.error}`, result.success ? 'success' : 'warning');
      if (result.success) setQuarantine(await api('clamav_quarantine_list'));
    };
    return () => { 
      delete window.handleDroppedFiles; 
      delete window.handleQuarantineDroppedFiles;
    };
  }, [selectedEngines]);

  const toggleEngine = engineId => {
    setSelectedEngines(current => current.includes(engineId)
      ? current.filter(id => id !== engineId)
      : [...current, engineId]);
  };

  const chooseAndScan = async kind => {
    const selected = await api('clamav_choose_path', kind);
    if (selected.success && selected.path) beginScan(selected.path);
    else if (selected.error) showToast(selected.error, 'warning');
  };

  const install = async () => {
    if (!window.confirm('UruchomiÄ‡ doĹ‚Ä…czony instalator ClamAV?\\n\\nInstalacja nie rozpocznie siÄ™ bez tego potwierdzenia.')) return;
    setInstalling(true);
    const result = await api('clamav_install', true);
    setInstalling(false);
    showToast(result.success ? 'Instalator ClamAV zostaĹ‚ uruchomiony.' : result.error, result.success ? 'info' : 'warning');
  };

  const downloadInstaller = async () => {
    if (!window.confirm('PobraÄ‡ lokalny model Llama 3.2 3B?\\n\\nModel zajmuje okoĹ‚o 2 GB. Pobieranie rozpocznie siÄ™ dopiero po potwierdzeniu.')) return;
    const started = await api('clamav_download_start', true);
    if (!started.success) {
      showToast(started.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ pobierania.', 'warning', 12000);
      return;
    }
    if (started.ready) {
      await refresh();
      showToast('Instalator ClamAV jest juĹĽ pobrany.', 'success');
      return;
    }
    setDownloading(true);
    setDownloadState({progress:0,downloaded_bytes:0,total_bytes:0});
    while (true) {
      await new Promise(resolve => setTimeout(resolve, 500));
      const state = await api('clamav_download_progress');
      setDownloadState(state);
      if (!state.active) {
        setDownloading(false);
        if (state.ready) {
          await refresh();
          showToast('ClamAV zostaĹ‚ pobrany i sprawdzony. MoĹĽesz teraz uruchomiÄ‡ instalator.', 'success', 12000);
        } else {
          showToast(state.error || 'Pobieranie ClamAV nie powiodĹ‚o siÄ™.', 'warning', 12000);
        }
        break;
      }
    }
  };

  const updateDatabase = async () => {
    setUpdating(true);
    showToast('AktualizujÄ™ bazÄ™ zagroĹĽeĹ„â€¦', 'info', 300000);
    const result = await api('clamav_update_database');
    setUpdating(false);
    showToast(result.success ? result.message : result.error, result.success ? 'success' : 'warning', 12000);
    refresh();
  };

  const quarantineThreat = async threat => {
    if (!window.confirm(`PrzenieĹ›Ä‡ ten plik do kwarantanny?

${threat.file}

Plik nie zostanie usuniÄ™ty i bÄ™dzie moĹĽna go przywrĂłciÄ‡.`)) return;
    const result = await api('clamav_quarantine', threat.file, threat.virus);
    showToast(result.success ? 'Plik zostaĹ‚ bezpiecznie odizolowany.' : result.error,
      result.success ? 'success' : 'warning');
    if (result.success) {
      setQuarantine(await api('clamav_quarantine_list'));
    }
  };

  const restoreItem = async item => {
    if (!window.confirm(`PrzywrĂłciÄ‡ plik mimo wykrycia â€ž${item.virus}â€ť?

${item.original_path}`)) return;
    const result = await api('clamav_quarantine_restore', item.id);
    showToast(result.success ? `PrzywrĂłcono: ${result.path}` : result.error,
      result.success ? 'success' : 'warning', 10000);
    setQuarantine(await api('clamav_quarantine_list'));
  };

  const usableEngines = engines.filter(engine => engine.supported && engine.installed && engine.ready);
  const selectedEngineNames = engines
    .filter(engine => selectedEngines.includes(engine.id))
    .map(engine => engine.name);

  return (
    <>
    {installPromptOpen && (
      <AntivirusConsentModal
        hasInstaller={Boolean(clamav?.has_installer)}
        onConfirm={() => answerInstallPrompt(true)}
        onCancel={() => answerInstallPrompt(false)}
      />
    )}
    <div className="security-section">
      <div className="security-head">
        <div>
          <h2 style={{fontFamily:'var(--fh)',fontSize:'1.35rem'}}>đź›ˇď¸Ź Skaner bezpieczeĹ„stwa</h2>
          <p style={{fontSize:'.84rem',color:'var(--t2)',marginTop:5}}>Skanowanie plikĂłw, folderĂłw i dyskĂłw jednym lub kilkoma silnikami naraz.</p>
        </div>
      </div>

      {!clamav?.installed && (
        <div className="security-card">
          <h3>Silnik skanera wymaga instalacji</h3>
          <p>{clamav?.has_installer
            ? 'Instalator zostaĹ‚ pobrany. Uruchomienie nadal wymaga osobnego potwierdzenia.'
            : 'ClamAV nie jest czÄ™Ĺ›ciÄ… aplikacji. MoĹĽesz opcjonalnie pobraÄ‡ oficjalny instalator x64 (okoĹ‚o 218 MB).'}</p>
          {clamav?.error && <div className="toast toast-warning" style={{marginBottom:14}}>{Ic.warn}<span>{clamav.error}</span></div>}
          <div className="security-actions">
            {clamav?.has_installer ? (
              <button className="btn btn-scan-action" disabled={installing} onClick={install}>
                {installing ? 'Uruchamianieâ€¦' : 'Zainstaluj ClamAV'}
              </button>
            ) : (
              <button className="btn btn-scan-action" disabled={downloading} onClick={downloadInstaller}>
                {downloading ? `Pobieranieâ€¦ ${downloadState?.progress || 0}%` : 'Pobierz ClamAV (okoĹ‚o 218 MB)'}
              </button>
            )}
            <button className="btn btn-ghost" onClick={refresh}>SprawdĹş ponownie</button>
          </div>
          {downloading && (
            <div style={{marginTop:14}}>
              <div className="progress-track"><div style={{width:`${downloadState?.progress || 0}%`}}></div></div>
              <div style={{fontSize:'.75rem',color:'var(--t2)',marginTop:7}}>
                {Math.round((downloadState?.downloaded_bytes || 0) / 1048576)} MB
                {downloadState?.total_bytes ? ` z ${Math.round(downloadState.total_bytes / 1048576)} MB` : ''}
              </div>
            </div>
          )}
        </div>
      )}

      {usableEngines.length > 0 && (
        <>
          {clamav?.installed && !clamav.database_ready && (
            <div className="toast toast-warning">
              {Ic.warn}
              <span>Baza zagroĹĽeĹ„ nie jest jeszcze gotowa. Kliknij â€žNapraw i aktualizuj bazÄ™â€ť przed pierwszym skanem.</span>
            </div>
          )}

          <div id="scan-drop-zone" className={`scan-drop-zone ${dragActive ? 'active' : ''}`}
            onDragEnter={e => { e.preventDefault(); setDragActive(true); }}
            onDragOver={e => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDragActive(false); }}
            onDrop={e => { 
              e.preventDefault(); 
              window._lastDropEvent = e.nativeEvent;
              setDragActive(false); 
            }}>
            <div className="drop-icon">{Ic.file}</div>
            <div>
              <strong>PrzeciÄ…gnij tutaj pliki do skanowania</strong>
              <span>MoĹĽesz upuĹ›ciÄ‡ kilka plikĂłw jednoczeĹ›nie. Nic nie zostanie automatycznie usuniÄ™te.</span>
            </div>
          </div>

          <div className="security-card" style={{marginBottom:16}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
              <div>
                <h3 style={{marginBottom:4}}>Wybierz silniki skanujÄ…ce</h3>
                <p style={{margin:0}}>MoĹĽesz zaznaczyÄ‡ jeden silnik albo uruchomiÄ‡ kilka rĂłwnoczeĹ›nie.</p>
              </div>
              <div className="security-status">
                <span className={`status-dot ${usableEngines.length ? 'ok' : 'bad'}`}></span>
                {engines.length ? `${usableEngines.length} dostÄ™pne Â· ${engines.length} wykryte` : 'Sprawdzanieâ€¦'}
              </div>
            </div>
            <div className="security-engine-grid">
              {engines.map(engine => {
                const usable = engine.supported && engine.installed && engine.ready;
                const selected = selectedEngines.includes(engine.id);
                return (
                  <button key={engine.id}
                    className={`security-engine-card ${selected ? 'selected' : ''} ${usable ? '' : 'unavailable'}`}
                    disabled={!usable} onClick={() => toggleEngine(engine.id)}>
                    <div className="security-engine-head">
                      <span className="security-engine-icon">{Ic.shield}</span>
                      <strong className="security-engine-name">
                        {engine.name}
                        {engine.id === 'clamav' && <span style={{fontSize:'.65rem',color:'#fbbf24',marginLeft:'6px',background:'rgba(245,158,11,.15)',padding:'2px 7px',borderRadius:'8px',fontWeight:600}}>wolny</span>}
                      </strong>
                      <span className={`security-engine-state ${selected ? 'selected' : usable ? 'ready' : 'missing'}`}>
                        {selected ? 'âś“ wybrany' : usable ? 'dostÄ™pny' : engine.installed ? 'tylko wykryty' : 'brak'}
                      </span>
                    </div>
                    <div className="security-engine-description">
                      {engine.message || engine.version || (engine.id === 'defender' ? 'Wbudowany w Windows' : 'Gotowy do skanowania')}
                    </div>
                  </button>
                );
              })}
            </div>
            {!selectedEngines.length && usableEngines.length > 0 && (
              <div className="toast toast-warning" style={{marginTop:12}}>{Ic.warn}<span>Wybierz silnik przed rozpoczÄ™ciem skanowania.</span></div>
            )}
            {selectedEngines.length > 1 && (
              <div className="toast toast-info" style={{marginTop:12}}>{Ic.info}<span>
                Kilka silnikĂłw naraz dokĹ‚adniej sprawdza pliki, ale moĹĽe mocno obciÄ…ĹĽyÄ‡ i spowolniÄ‡ dysk.
              </span></div>
            )}
          </div>

          {scan && !scanModalOpen && (
            <BackgroundScanBar scan={scan} onOpen={() => setScanModalOpen(true)}
              onDismiss={() => { setScan(null); refresh(); }}/>
          )}

          <div className="security-actions">
            <button className="btn btn-ghost" disabled={!selectedEngines.length} onClick={() => chooseAndScan('file')}>{Ic.file} Skanuj plik</button>
            <button className="btn btn-ghost" disabled={!selectedEngines.length} onClick={() => chooseAndScan('folder')}>{Ic.folder} Skanuj folder</button>
            <select className="sel" value={scanMode} onChange={e => setScanMode(e.target.value)}>
              <option value="quick">Szybki skan â€” zalecany</option>
              <option value="full">PeĹ‚ny skan â€” wszystkie pliki</option>
            </select>
            <select className="sel" value={selectedDrive} onChange={e => setSelectedDrive(e.target.value)}>
              <option value="ALL">CaĹ‚y komputer â€” wszystkie dyski</option>
              {drives.map(d => <option value={d.letter} key={d.letter}>Dysk {d.letter}: ({d.free_gb} GB wolne)</option>)}
            </select>
            <button className="btn btn-scan-action" disabled={!selectedDrive || !selectedEngines.length} onClick={() => beginScan(null, selectedDrive)}>
              {Ic.shield} {scanMode === 'quick'
                ? (selectedDrive === 'ALL' ? 'Szybko skanuj komputer' : 'Szybko skanuj dysk')
                : (selectedDrive === 'ALL' ? 'PeĹ‚ny skan komputera' : 'PeĹ‚ny skan dysku')}
            </button>
            {clamav?.installed && (
              <button className="btn btn-ghost" disabled={updating} onClick={updateDatabase}>
                {updating ? <><span className="spinner" style={{width:14,height:14,borderWidth:2}}></span> Aktualizacjaâ€¦</> : <>{Ic.download} Napraw i aktualizuj bazÄ™ ClamAV</>}
              </button>
            )}
          </div>

          <div className="security-grid">
            <div className="security-card">
              <h3>Jak dziaĹ‚a skanowanie?</h3>
              <p>Program jedynie sprawdza dane. Wykryte pliki nie sÄ… kasowane automatycznie â€” sam decydujesz, czy przenieĹ›Ä‡ je do kwarantanny.</p>
              <div className="path-box">Wybrane: {selectedEngineNames.join(' + ') || 'brak'}</div>
              {clamav?.installed && <div className="path-box" style={{marginTop:8}}>Baza ClamAV: {clamav.database_path || 'oczekuje na konfiguracjÄ™'}</div>}
            </div>
            <div id="quarantine-drop-zone" className="security-card" 
              onDragEnter={e => { e.preventDefault(); setQuarantineDragActive(true); }}
              onDragOver={e => { e.preventDefault(); setQuarantineDragActive(true); }}
              onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget)) setQuarantineDragActive(false); }}
              onDrop={e => { 
                e.preventDefault(); 
                window._lastDropEvent = e.nativeEvent;
                setQuarantineDragActive(false); 
              }}
              style={{
                border: quarantineDragActive ? '2px dashed var(--cyan)' : undefined,
                background: quarantineDragActive ? 'rgba(6,182,212,.12)' : undefined,
                transition: 'all .2s'
              }}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:10,flexWrap:'wrap'}}>
                <h3>Kwarantanna ({quarantine.length})</h3>
                <button className="btn btn-ghost" onClick={() => onNavigate?.('quarantine')} style={{padding:'6px 10px',fontSize:'.74rem'}}>OtwĂłrz menedĹĽer</button>
              </div>
              <p>Odizolowane pliki sÄ… przechowywane lokalnie w folderze programu.</p>
              
              {quarantine.length > 0 && !quarantineDragActive && (
                <div className="quarantine-list">
                  {quarantine.map(item => (
                    <div className="quarantine-row" key={item.id}>
                      <div className="threat-info">
                        <div className="threat-name">{item.virus}</div>
                        <div className="threat-path">{item.original_path}</div>
                      </div>
                      <button className="btn btn-ghost" disabled={!item.exists} onClick={() => restoreItem(item)}>PrzywrĂłÄ‡</button>
                    </div>
                  ))}
                </div>
              )}

              <div style={{
                marginTop:'16px',
                padding:'14px',
                display:'flex',
                alignItems:'center',
                justifyContent:'center',
                gap:'12px',
                background: quarantineDragActive ? 'rgba(6,182,212,.15)' : 'rgba(99,102,241,.08)',
                border: quarantineDragActive ? '2px dashed var(--cyan)' : '1px dashed rgba(99,102,241,.3)',
                borderRadius:'var(--r-md)',
                color: quarantineDragActive ? 'var(--cyan)' : 'var(--t2)',
                fontSize:'.85rem',
                transition:'all .2s'
              }}>
                <div style={{
                  width:'36px',
                  height:'36px',
                  borderRadius:'10px',
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'center',
                  background: quarantineDragActive ? 'rgba(6,182,212,.2)' : 'rgba(99,102,241,.15)',
                  color: quarantineDragActive ? 'var(--cyan)' : '#a78bfa',
                  flexShrink:0
                }}>
                  {Ic.file}
                </div>
                <div style={{textAlign:'left',flex:1}}>
                  {quarantineDragActive ? (
                    <strong style={{color:'var(--cyan)'}}>UpuĹ›Ä‡ tutaj aby przenieĹ›Ä‡ do kwarantanny</strong>
                  ) : (
                    <>
                      <strong style={{display:'block',marginBottom:'2px'}}>PrzeciÄ…gnij plik tutaj</strong>
                      <span style={{fontSize:'.78rem',color:'var(--t3)'}}>Plik zostanie odizolowany i bÄ™dzie moĹĽna go przywrĂłciÄ‡.</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {scan && scanModalOpen && <ScanProgressModal scanId={scan.id} pathName={scan.path}
        onMinimize={() => setScanModalOpen(false)}
        onClose={() => { setScanModalOpen(false); setScan(null); refresh(); }}
        onQuarantine={quarantineThreat}/>} 
    </div>
    </>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   QuarantineSection
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function QuarantineSection({ showToast, isActive }) {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    try { setItems(await api('clamav_quarantine_list') || []); }
    catch { showToast('Nie udaĹ‚o siÄ™ odczytaÄ‡ kwarantanny.', 'warning'); }
    finally { setLoading(false); }
  }, [showToast]);

  useEffect(() => { if (isActive) loadItems(); }, [isActive]);

  const restore = async item => {
    if (!window.confirm(`PrzywrĂłciÄ‡ plik mimo wykrycia â€ž${item.virus}â€ť?

${item.original_path}

JeĹ›li plik juĹĽ istnieje, przywrĂłcona kopia otrzyma innÄ… nazwÄ™.`)) return;
    setBusyId(item.id);
    try {
      const result = await api('clamav_quarantine_restore', item.id);
      showToast(result?.success ? `PrzywrĂłcono: ${result.path}` : result?.error || 'Nie udaĹ‚o siÄ™ przywrĂłciÄ‡ pliku.', result?.success ? 'success' : 'warning', 12000);
      if (result?.success) setItems(current => current.filter(entry => entry.id !== item.id));
    } finally { setBusyId(null); }
  };

  const remove = async item => {
    if (!window.confirm(`Trwale usunÄ…Ä‡ plik z kwarantanny?

${item.original_name}\nWykrycie: ${item.virus}

Tej operacji nie moĹĽna cofnÄ…Ä‡.`)) return;
    setBusyId(item.id);
    try {
      const result = await api('clamav_quarantine_delete', item.id, true);
      showToast(result?.success ? 'Plik zostaĹ‚ trwale usuniÄ™ty z kwarantanny.' : result?.error || 'Nie udaĹ‚o siÄ™ usunÄ…Ä‡ pliku.', result?.success ? 'success' : 'warning');
      if (result?.success) setItems(current => current.filter(entry => entry.id !== item.id));
    } finally { setBusyId(null); }
  };

  const normalizedQuery = query.trim().toLocaleLowerCase('pl');
  const visibleItems = normalizedQuery ? items.filter(item =>
    [item.original_name, item.original_path, item.virus].join(' ').toLocaleLowerCase('pl').includes(normalizedQuery)
  ) : items;
  const totalSize = items.reduce((sum, item) => sum + Number(item.size || 0), 0);
  const formatSize = bytes => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toFixed(1)} MB`;
  const formatWhen = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 'Nieznana data' : new Intl.DateTimeFormat('pl-PL', {dateStyle:'medium',timeStyle:'short'}).format(date);
  };

  return (
    <div className="quarantine-section">
      <div className="quarantine-head">
        <div><h2>{Ic.shield} Kwarantanna</h2><p>Odizolowane pliki nie mogÄ… dziaĹ‚aÄ‡ w swojej pierwotnej lokalizacji.</p></div>
        <button className="btn btn-ghost" onClick={loadItems} disabled={loading}>{Ic.refresh} OdĹ›wieĹĽ</button>
      </div>
      <div className="quarantine-summary">
        <div><span>Pliki</span><strong>{items.length}</strong></div>
        <div><span>ZajÄ™te miejsce</span><strong>{items.length ? formatSize(totalSize) : '0 B'}</strong></div>
        <div><span>Stan</span><strong className={items.some(item => !item.exists) ? 'warning-text' : 'safe-text'}>{items.some(item => !item.exists) ? 'Wymaga uwagi' : 'SpĂłjna'}</strong></div>
      </div>
      <div className="toast toast-warning quarantine-warning">{Ic.warn}<span>Przywracaj plik tylko wtedy, gdy masz pewnoĹ›Ä‡, ĹĽe wykrycie byĹ‚o faĹ‚szywe.</span></div>
      {items.length > 0 && <div className="search-wrap quarantine-search">{Ic.search}<input className="search-input" value={query} onChange={event => setQuery(event.target.value)} placeholder="Szukaj nazwy, zagroĹĽenia lub pierwotnej lokalizacjiâ€¦" /></div>}
      {loading ? (
        <div className="state-center"><div className="spinner"></div><p>Wczytywanie kwarantannyâ€¦</p></div>
      ) : !items.length ? (
        <div className="state-center">{Ic.check}<h3>Kwarantanna jest pusta</h3><p>Nie ma obecnie ĹĽadnych odizolowanych plikĂłw.</p></div>
      ) : !visibleItems.length ? (
        <div className="state-center">{Ic.search}<h3>Brak pasujÄ…cych plikĂłw</h3><p>ZmieĹ„ wyszukiwanÄ… frazÄ™.</p></div>
      ) : (
        <div className="quarantine-manager-list">
          {visibleItems.map(item => (
            <article className={`quarantine-manager-row ${item.exists ? '' : 'missing'}`} key={item.id}>
              <span className="quarantine-file-icon">{Ic.file}</span>
              <div className="quarantine-file-main">
                <div className="quarantine-file-title"><strong>{item.original_name || 'Nieznany plik'}</strong><span>{item.exists ? 'Odizolowany' : 'Brak pliku'}</span></div>
                <div className="quarantine-detection">{item.virus || 'Nieznane wykrycie'}</div>
                <div className="quarantine-original-path">{item.original_path}</div>
                <div className="quarantine-file-meta">{formatWhen(item.quarantined_at)} Â· {item.exists ? formatSize(item.size || 0) : 'plik niedostÄ™pny'}</div>
              </div>
              <div className="quarantine-row-actions">
                <button className="btn btn-ghost" disabled={!item.exists || busyId === item.id} onClick={() => restore(item)}>PrzywrĂłÄ‡</button>
                <button className="btn btn-uninstall" disabled={busyId === item.id} onClick={() => remove(item)}>UsuĹ„ trwale</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   ScanHistorySection
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function ScanHistorySection({ showToast, isActive }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    try { setEntries(await api('scan_history_list') || []); }
    catch { showToast('Nie udaĹ‚o siÄ™ odczytaÄ‡ historii skanowania.', 'warning'); }
    finally { setLoading(false); }
  }, [showToast]);

  useEffect(() => { if (isActive) loadHistory(); }, [isActive]);

  const clearHistory = async () => {
    if (!entries.length || !window.confirm('UsunÄ…Ä‡ caĹ‚Ä… historiÄ™ skanowania?\\n\\nNie wpĹ‚ynie to na kwarantannÄ™ ani wyniki obecnego skanu.')) return;
    const result = await api('scan_history_clear', true);
    if (result?.success) {
      setEntries([]);
      showToast('Historia skanowania zostaĹ‚a usuniÄ™ta.', 'success');
    } else showToast(result?.error || 'Nie udaĹ‚o siÄ™ usunÄ…Ä‡ historii.', 'warning');
  };

  const formatWhen = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? 'Nieznana data' : new Intl.DateTimeFormat('pl-PL', {
      dateStyle:'medium', timeStyle:'short'
    }).format(date);
  };
  const formatDuration = seconds => {
    const total = Math.max(0, Number(seconds || 0));
    if (total < 60) return `${total} s`;
    return `${Math.floor(total / 60)} min ${total % 60} s`;
  };
  const resultText = entry => ({
    success:'ZakoĹ„czono', threats:'Wykryto zagroĹĽenia', partial:'CzÄ™Ĺ›ciowy wynik',
    error:'BĹ‚Ä…d', cancelled:'Anulowano'
  }[entry.result] || 'ZakoĹ„czono');

  return (
    <div className="history-section">
      <div className="history-head">
        <div><h2>{Ic.layers} Historia skanowania</h2><p>Lokalne podsumowania analiz dyskĂłw i skanĂłw bezpieczeĹ„stwa.</p></div>
        <div className="history-actions">
          <button className="btn btn-ghost" onClick={loadHistory} disabled={loading}>{Ic.refresh} OdĹ›wieĹĽ</button>
          <button className="btn btn-uninstall" onClick={clearHistory} disabled={!entries.length}>WyczyĹ›Ä‡ historiÄ™</button>
        </div>
      </div>
      <div className="toast toast-info history-privacy">{Ic.info}<span>Historia nie zawiera nazw ani peĹ‚nych Ĺ›cieĹĽek skanowanych plikĂłw.</span></div>
      {loading ? (
        <div className="state-center"><div className="spinner"></div><p>Wczytywanie historiiâ€¦</p></div>
      ) : !entries.length ? (
        <div className="state-center">{Ic.layers}<h3>Historia jest pusta</h3><p>Po zakoĹ„czeniu analizy dyskĂłw lub skanu bezpieczeĹ„stwa wynik pojawi siÄ™ tutaj.</p></div>
      ) : (
        <div className="history-list">
          {entries.map(entry => (
            <article className={`history-row result-${entry.result || 'success'}`} key={entry.id}>
              <span className="history-kind-icon">{entry.kind === 'disk' ? Ic.disc : Ic.shield}</span>
              <div className="history-main">
                <div className="history-title"><strong>{entry.kind === 'disk' ? 'Analiza dyskĂłw' : 'Skan bezpieczeĹ„stwa'}</strong>
                  <span className={`history-result result-${entry.result || 'success'}`}>{resultText(entry)}</span></div>
                <div className="history-target">{entry.target}</div>
                <div className="history-meta">
                  <span>{formatWhen(entry.finished_at)}</span><span>Czas: {formatDuration(entry.elapsed_seconds)}</span>
                  {entry.kind === 'disk' ? <span>Foldery: {entry.folders_found || 0}</span> : <>
                    <span>Pliki: {Number(entry.scanned || 0).toLocaleString('pl-PL')}</span>
                    <span>ZagroĹĽenia: {entry.infected || 0}</span>
                  </>}
                </div>
                {entry.engines?.length > 0 && <div className="history-engines">{entry.engines.join(' + ')} Â· {entry.mode === 'quick' ? 'szybki' : 'peĹ‚ny'}</div>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   HomeSection
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function HomeSection({ onNavigate }) {
  const [overview, setOverview] = useState({loading:true, drives:[], engines:[], cleaner:null, status:null});

  const loadOverview = useCallback(async () => {
    setOverview(current => ({...current, loading:true}));
    const [drivesResult, enginesResult, cleanerResult, statusResult] = await Promise.allSettled([
      api('get_drives'), api('antivirus_engines'), api('cleaner_status'), api('get_status')
    ]);
    setOverview({
      loading:false,
      drives:drivesResult.status === 'fulfilled' ? (drivesResult.value || []) : [],
      engines:enginesResult.status === 'fulfilled' ? (enginesResult.value || []) : [],
      cleaner:cleanerResult.status === 'fulfilled' ? cleanerResult.value : null,
      status:statusResult.status === 'fulfilled' ? statusResult.value : null
    });
  }, []);

  useEffect(() => { loadOverview(); }, []);

  const installedEngines = overview.engines.filter(engine => engine.installed);
  const readyEngines = installedEngines.filter(engine => engine.supported && engine.ready);
  const totalFreeGB = overview.drives.reduce((sum, drive) => sum + Number(drive.free_gb || 0), 0);
  const crowdedDrives = overview.drives.filter(drive => Number(drive.used_percent || 0) >= 90);

  return (
    <div className="home-section">
      <div className="home-hero">
        <div className="home-hero-icon">{Ic.shield}</div>
        <div>
          <span className="home-eyebrow">Smart Assistant Maciek</span>
          <h2>Co chcesz dziĹ› sprawdziÄ‡?</h2>
          <p>NajwaĹĽniejsze narzÄ™dzia i bieĹĽÄ…cy stan komputera w jednym miejscu.</p>
        </div>
      </div>

      <section className="system-overview" aria-label="Stan komputera">
        <div className="system-overview-head">
          <div><h3>Stan komputera</h3><p>Szybkie podsumowanie bez uruchamiania skanowania</p></div>
          <button className="btn btn-ghost" onClick={loadOverview} disabled={overview.loading}>
            {overview.loading ? 'Sprawdzanieâ€¦' : 'OdĹ›wieĹĽ stan'}
          </button>
        </div>
        <div className="system-overview-grid">
          <button className={`overview-card ${crowdedDrives.length ? 'warning' : 'ok'}`} onClick={() => onNavigate('drives')}>
            <span className="overview-icon">{Ic.hdd}</span>
            <div><span>Dyski</span><strong>{overview.loading ? 'Sprawdzanieâ€¦' : `${overview.drives.length} wykryte`}</strong>
              <small>{overview.drives.length ? `${totalFreeGB.toFixed(1)} GB wolnego${crowdedDrives.length ? ` Â· ${crowdedDrives.length} prawie peĹ‚ny` : ''}` : 'Brak danych'}</small></div>
          </button>
          <button className={`overview-card ${readyEngines.length ? 'ok' : 'warning'}`} onClick={() => onNavigate('security')}>
            <span className="overview-icon">{Ic.shield}</span>
            <div><span>Ochrona</span><strong>{overview.loading ? 'Sprawdzanieâ€¦' : `${readyEngines.length} gotowe`}</strong>
              <small>{installedEngines.length ? installedEngines.map(engine => engine.name).join(', ') : 'Nie wykryto aktywnego silnika'}</small></div>
          </button>
          <button className={`overview-card ${overview.cleaner?.available ? 'ok' : 'warning'}`} onClick={() => onNavigate('cleaner')}>
            <span className="overview-icon">{Ic.trash}</span>
            <div><span>Cleaner</span><strong>{overview.loading ? 'Sprawdzanieâ€¦' : overview.cleaner?.available ? 'Gotowy' : 'NarzÄ™dzia plikowe'}</strong>
              <small>{overview.cleaner?.engine || 'Silnik nie zostaĹ‚ znaleziony'}</small></div>
          </button>
          <div className="overview-card neutral">
            <span className="overview-icon">{Ic.info}</span>
            <div><span>Aplikacja</span><strong>{overview.status?.version ? `Wersja ${overview.status.version}` : 'Smart Assistant Maciek'}</strong>
              <small>{overview.status?.uptime ? `Uruchomiona od ${overview.status.uptime}` : 'Dane lokalne'}</small></div>
          </div>
        </div>
      </section>

      <div className="home-actions">
        <button className="home-action primary" onClick={() => onNavigate('drives')}><span>{Ic.disc}</span><div><strong>Analiza dyskĂłw</strong><small>ZnajdĹş duĹĽe foldery, gry i aplikacje</small></div></button>
        <button className="home-action" onClick={() => onNavigate('security')}><span>{Ic.shield}</span><div><strong>Skaner bezpieczeĹ„stwa</strong><small>Przeskanuj plik, folder, dysk lub komputer</small></div></button>
        <button className="home-action" onClick={() => onNavigate('cleaner')}><span>{Ic.trash}</span><div><strong>Cleaner</strong><small>Najpierw sprawdĹş, potem bezpiecznie wyczyĹ›Ä‡</small></div></button>
        <button className="home-action" onClick={() => onNavigate('history')}><span>{Ic.layers}</span><div><strong>Historia skanowania</strong><small>Zobacz wczeĹ›niejsze wyniki i czas skanĂłw</small></div></button>
        <button className="home-action" onClick={() => onNavigate('quarantine')}><span>{Ic.shield}</span><div><strong>Kwarantanna</strong><small>ZarzÄ…dzaj bezpiecznie odizolowanymi plikami</small></div></button>
      </div>
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   DrivesSection
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function DrivesSection({ showToast, onAskAI, onFoldersUpdate, safetyMode='safe' }) {
  const [drives, setDrives] = useState([]);
  const [selectedDrives, setSelectedDrives] = useState([]);
  const [scanning, setScanning] = useState(false);
  const diskScanIdRef = useRef(null);
  const [folders, setFolders] = useState([]);
  const [minSizeBytes, setMinSizeBytes] = useState(100 * 1024 * 1024);
  const [minSizeUnit, setMinSizeUnit] = useState('MB');
  const [loadingDrives, setLoadingDrives] = useState(true);
  const [driveLoadError, setDriveLoadError] = useState(false);
  const [folderQuery, setFolderQuery] = useState('');
  const [folderSort, setFolderSort] = useState('size_desc');
  const [folderIcons, setFolderIcons] = useState({});
  const [folderIconConfidence, setFolderIconConfidence] = useState({});
  const [folderLeftoverTarget, setFolderLeftoverTarget] = useState(null);
  const [folderLeftoverState, setFolderLeftoverState] = useState({});
  const [folderAI, setFolderAI] = useState({});
  const [scanInfo, setScanInfo] = useState({progress:0,status:'',current_path:'',folders_found:0,elapsed_seconds:0,eta_seconds:null});
  const [diskComparison, setDiskComparison] = useState(null);
  const [snapshotMeta, setSnapshotMeta] = useState(null);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const loadDrives = useCallback(async (showFeedback = false) => {
    setLoadingDrives(true);
    setDriveLoadError(false);
    let availableDrives = [];
    let lastError = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const result = await api('get_drives');
        if ((result || []).length >= availableDrives.length) availableDrives = result || [];
        if (availableDrives.length) break;
      } catch (error) {
        lastError = error;
      }
      await new Promise(resolve => setTimeout(resolve, 350 * (attempt + 1)));
    }
    setDrives(availableDrives);
    setSelectedDrives(current => current.filter(letter => availableDrives.some(drive => drive.letter === letter)));
    setDriveLoadError(!availableDrives.length);
    setLoadingDrives(false);
    if (showFeedback) {
      showToast(
        availableDrives.length
          ? `Wykryto dyski: ${availableDrives.map(drive => drive.letter + ':').join(', ')}`
          : (lastError ? 'Windows nie odpowiedziaĹ‚ podczas wykrywania dyskĂłw.' : 'Nie wykryto dostÄ™pnych dyskĂłw.'),
        availableDrives.length ? 'success' : 'warning'
      );
    }
  }, [showToast]);

  useEffect(() => {
    loadDrives(false);
    api('get_ui_preferences').then(preferences => {
      if (Number.isFinite(Number(preferences?.disk_min_size_bytes))) {
        setMinSizeBytes(Math.max(1, Number(preferences.disk_min_size_bytes)));
      } else if (Number.isFinite(Number(preferences?.disk_min_size))) {
        setMinSizeBytes(Math.max(1, Number(preferences.disk_min_size)) * 1024 * 1024);
      }
      if (['B','KB','MB','GB'].includes(preferences?.disk_min_size_unit)) {
        setMinSizeUnit(preferences.disk_min_size_unit);
      }
      if (['size_desc','size_asc','name_asc','name_desc','type_asc','drive_asc'].includes(preferences?.disk_folder_sort)) {
        setFolderSort(preferences.disk_folder_sort);
      }
      setPreferencesLoaded(true);
    }).catch(() => setPreferencesLoaded(true));
    api('disk_snapshot_latest').then(result => {
      const snapshot = result?.snapshot;
      if (snapshot?.folders?.length) {
        setFolders(snapshot.folders);
        setDiskComparison(snapshot.comparison || null);
        setSnapshotMeta({scope:snapshot.scope,created_at:snapshot.created_at,restored:true});
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;
    const timer = setTimeout(() => {
      api('save_ui_preferences', {
        disk_min_size: Math.max(1, Math.round(minSizeBytes / (1024 * 1024))),
        disk_min_size_bytes: Math.max(1, Math.round(minSizeBytes)),
        disk_min_size_unit: minSizeUnit,
        disk_folder_sort: folderSort
      }).catch(() => {});
    }, 250);
    return () => clearTimeout(timer);
  }, [minSizeBytes, minSizeUnit, folderSort, preferencesLoaded]);

  useEffect(() => {
    if (onFoldersUpdate) onFoldersUpdate(folders);
  }, [folders]);

  useEffect(() => {
    let cancelled = false;
    if (!folders.length) {
      setFolderIcons({});
      setFolderIconConfidence({});
      return () => { cancelled = true; };
    }
    setFolderIcons({});
    const loadInBatches = async () => {
      const batchSize = 24;
      for (let index = 0; index < folders.length && !cancelled; index += batchSize) {
        try {
          const payload = await api('get_folder_icons', folders.slice(index, index + batchSize));
          const icons = payload?.icons || payload || {};
          const confidence = payload?.confidence || {};
          if (!cancelled) {
            setFolderIcons(current => ({...current, ...icons}));
            setFolderIconConfidence(current => ({...current, ...confidence}));
          }
        } catch {}
      }
    };
    loadInBatches();
    return () => { cancelled = true; };
  }, [folders]);

  const toggleDrive = (letter) => {
    setSelectedDrives(s => 
      s.includes(letter) ? s.filter(l => l !== letter) : [...s, letter]
    );
  };

  const selectAll = () => {
    setSelectedDrives(drives.map(d => d.letter));
  };

  const deselectAll = () => {
    setSelectedDrives([]);
  };

  const analyzeFolderInline = folder => {
    setFolderAI(current => ({...current, [folder.path]: {loading:true}}));
    onAskAI(folder, result => {
      setFolderAI(current => ({
        ...current,
        [folder.path]: result?.success
          ? {...result, loading:false}
          : {loading:false, status:'caution', label:'Nie udaĹ‚o siÄ™ przeanalizowaÄ‡',
             comment:result?.comment || 'SprawdĹş wybrany tryb AI w ustawieniach.'}
      }));
    });
  };

  const checkFolderLeftovers = async folder => {
    setFolderLeftoverState(current => ({...current, [folder.path]: {status:'checking'}}));
    try {
      const result = await api('scan_leftovers', folder.name, '', folder.path);
      const items = Array.isArray(result) ? result : [];
      if (items.length === 0) {
        setFolderLeftoverState(current => ({...current, [folder.path]: {status:'empty', count:0}}));
        return;
      }
      const confidence = items.find(item => item.confidence === 'uncertain')?.confidence_label ||
        items.find(item => item.confidence === 'probable')?.confidence_label || items[0]?.confidence_label;
      setFolderLeftoverState(current => ({...current, [folder.path]: {status:'found', count:items.length, confidence}}));
      setFolderLeftoverTarget({folder, items});
    } catch {
      setFolderLeftoverState(current => ({...current, [folder.path]: {status:'error'}}));
    }
  };

  const handleScan = async (wholeComputer=false) => {
    if (!wholeComputer && selectedDrives.length === 0) {
      showToast('Wybierz przynajmniej jeden dysk do skanowania.', 'warning');
      return;
    }
    
    setScanning(true);
    setFolders([]);
    setDiskComparison(null);
    setSnapshotMeta(null);
    setFolderQuery('');
    
    setScanInfo({progress:0,status:'Przygotowanieâ€¦',current_path:'',folders_found:0,elapsed_seconds:0,eta_seconds:null});
    const drivesToScan = wholeComputer || selectedDrives.length === drives.length ? ['ALL'] : selectedDrives;

    try {
      const started = await api('disk_scan_start', drivesToScan, minSizeBytes / (1024 * 1024));
      if (!started.success) throw new Error(started.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ analizy.');
      diskScanIdRef.current = started.scan_id;
      while (true) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const state = await api('disk_scan_progress', started.scan_id);
        if (!state) throw new Error('Aplikacja nie zwrĂłciĹ‚a postÄ™pu skanowania.');
        setScanInfo(state);
        if (!state.active) {
          diskScanIdRef.current = null;
          if (state.cancelled) {
            setScanning(false);
            showToast('Analiza dyskĂłw zostaĹ‚a anulowana.', 'info');
            break;
          }
          const result = state.results || [];
          if (state.error && result.length === 0) throw new Error(state.error);
          setFolders(result);
          setDiskComparison(state.comparison || null);
          setSnapshotMeta(state.snapshot || null);
          setScanning(false);
          if (state.warnings?.length) {
            showToast(`Znaleziono ${result.length} folderĂłw. PominiÄ™to czÄ™Ĺ›Ä‡ niedostÄ™pnych miejsc.`, 'warning', 12000);
          } else {
            showToast(`âś“ Znaleziono ${result.length} folderĂłw powyĹĽej ${formatSizeThreshold(minSizeBytes)}`, 'success');
          }
          break;
        }
      }
    } catch (err) {
      diskScanIdRef.current = null;
      setScanning(false);
      showToast(`BĹ‚Ä…d podczas skanowania dyskĂłw: ${err.message || err}`, 'warning');
    }
  };

  const formatDuration = seconds => {
    if (seconds === null || seconds === undefined) return 'obliczanieâ€¦';
    if (seconds < 60) return `${seconds} s`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min ${seconds % 60} s`;
  };

  const formatDelta = bytes => {
    const value = Math.abs(Number(bytes || 0));
    if (value >= 1024 ** 3) return `${(value / (1024 ** 3)).toFixed(2)} GB`;
    if (value >= 1024 ** 2) return `${(value / (1024 ** 2)).toFixed(1)} MB`;
    return `${Math.round(value / 1024)} KB`;
  };

  const sizeUnitFactors = {B:1, KB:1024, MB:1024 ** 2, GB:1024 ** 3};
  const minSizeUnitFactor = sizeUnitFactors[minSizeUnit] || sizeUnitFactors.MB;
  const minSizeDisplayValue = Number((minSizeBytes / minSizeUnitFactor).toFixed(minSizeUnit === 'B' ? 0 : 2));
  const formatSizeThreshold = bytes => {
    const factor = sizeUnitFactors[minSizeUnit] || sizeUnitFactors.MB;
    const value = bytes / factor;
    const formatted = minSizeUnit === 'B' ? Math.round(value) : Number(value.toFixed(2));
    return `${formatted} ${minSizeUnit}`;
  };

  const replaceRemovedSoftware = (folder, status) => {
    setFolders(current => {
      const withoutOldResult = current.filter(item => item.path !== folder.path);
      if (!status?.stale_registration || !status.registration_path ||
          withoutOldResult.some(item => item.path === status.registration_path)) {
        return withoutOldResult;
      }
      return [...withoutOldResult, {
        path: status.registration_path,
        name: `${folder.name} â€” nieaktualny wpis Epic`,
        drive: String(status.registration_path).slice(0, 1).toUpperCase(),
        size_mb: 0.001,
        size_gb: 0,
        type: 'PozostaĹ‚oĹ›ci',
        level: 0,
        target_path: folder.path,
        leftover_reason: 'Epic Games nadal ma wpis instalacji, ale katalog gry nie istnieje.'
      }];
    });
  };

  const verifyUninstallResult = async folder => {
    // Deinstalator dziaĹ‚a poza aplikacjÄ…, wiÄ™c sprawdzamy realny folder.
    for (let attempt = 0; attempt < 150; attempt += 1) {
      await new Promise(resolve => setTimeout(resolve, 2000));
      try {
        const status = await api('software_install_status', folder.path);
        if (status?.removed) {
          replaceRemovedSoftware(folder, status);
          showToast(status.stale_registration
            ? `Folder ${folder.name} usuniÄ™to, ale wykryto pozostawiony wpis Epic Games.`
            : `Potwierdzono odinstalowanie: ${folder.name}.`,
            status.stale_registration ? 'warning' : 'success', 12000);
          return;
        }
      } catch {}
    }
  };

  const handleDeleteFolder = async folder => {
    const isSoftware = folder.type === 'Gry' || folder.type === 'Aplikacje';
    if (isSoftware) {
      if (!window.confirm(`UruchomiÄ‡ oficjalne odinstalowanie?

${folder.name}\n${folder.path}

Program nie skasuje folderu rÄ™cznie.`)) return;
      try {
        const result = await api('uninstall_folder_software', folder.path, folder.name);
        if (result?.removed) {
          replaceRemovedSoftware(folder, result);
          showToast(result.message, result.stale_registration ? 'warning' : 'success', 12000);
          return;
        }
        if (result.success && result.verification_required) verifyUninstallResult(folder);
        showToast(result.message || 'Nie udaĹ‚o siÄ™ uruchomiÄ‡ deinstalatora.', result.success ? 'success' : 'warning', 12000);
      } catch {
        showToast('Nie udaĹ‚o siÄ™ uruchomiÄ‡ deinstalatora.', 'warning');
      }
      return;
    }

    if (!window.confirm(`PrzenieĹ›Ä‡ folder do Kosza?

${folder.name}\n(${folder.size_gb} GB)

OperacjÄ™ bÄ™dzie moĹĽna cofnÄ…Ä‡.`)) return;
    try {
      const result = await api('trash_folder', folder.path);
      showToast(result.message, result.success ? 'success' : 'warning', 10000);
      if (result.success) setFolders(current => current.filter(item => item.path !== folder.path));
    } catch {
      showToast('Nie udaĹ‚o siÄ™ przenieĹ›Ä‡ folderu do Kosza.', 'warning');
    }
  };

  const handleDeleteFolderDeep = async (folder) => {
    if (!window.confirm(
      `đź’€ USUĹ DO ZERA:\n${folder.name}\n(${folder.size_gb} GB)

` +
      `âš ď¸Ź TrwaĹ‚e usuniÄ™cie BEZ KOSZA!\nTej operacji nie moĹĽna cofnÄ…Ä‡.

KontynuowaÄ‡?`
    )) return;

    showToast(`đź’€ TrwaĹ‚e usuwanie: ${folder.name}â€¦`, 'warning', 10000);
    try {
      const results = await api('delete_folder_permanently', folder.path, true);
      const result = Array.isArray(results) ? results[0] : null;
      if (result?.success) {
        showToast(`âś… Folder ${folder.name} caĹ‚kowicie usuniÄ™ty. Odzyskano ${folder.size_gb} GB.`, 'success');
        setFolders(current => current.filter(item => item.path !== folder.path));
        return;
      }
      if (result?.requires_admin) {
        const elevate = window.confirm(
          `${result.status}

UruchomiÄ‡ Smart Assistant ponownie jako administrator?\n` +
          `Windows pokaĹĽe wĹ‚asne okno zgody. Po ponownym uruchomieniu powtĂłrz usuwanie.`
        );
        if (elevate) {
          const elevated = await api('restart_as_admin', true);
          showToast(
            elevated?.message || 'Nie udaĹ‚o siÄ™ uruchomiÄ‡ jako administrator.',
            elevated?.success ? 'success' : 'warning',
            12000
          );
        } else {
          showToast(result.status, 'warning', 12000);
        }
        return;
      }
      showToast(`âťŚ ${result?.status || 'Nie udaĹ‚o siÄ™ usunÄ…Ä‡ folderu.'}`, 'warning', 12000);
    } catch {
      showToast('âťŚ Nie udaĹ‚o siÄ™ wykonaÄ‡ operacji usuwania.', 'warning', 12000);
    }
  };

  const typeColor = (type) => {
    if (type === 'System') return '#f59e0b';
    if (type === 'UĹĽytkownik') return '#06b6d4';
    if (type === 'Gry') return '#f43f5e';
    if (type === 'Aplikacje') return '#6366f1';
    if (type === 'PozostaĹ‚oĹ›ci') return '#f97316';
    return '#94a3b8';
  };

  const normalizeSearch = value => String(value || '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pl').trim();
  const normalizedFolderQuery = normalizeSearch(folderQuery);
  const searchTokens = normalizedFolderQuery.split(/\s+/).filter(Boolean);
  const visibleFolders = useMemo(() => {
    const filtered = normalizedFolderQuery
      ? folders.filter(folder => {
        const haystack = normalizeSearch([folder.name, folder.path, folder.type].join(' '));
        return searchTokens.every(token => haystack.includes(token));
      })
      : folders;
    const collator = new Intl.Collator('pl', {numeric:true, sensitivity:'base'});
    return [...filtered].sort((left, right) => {
      if (folderSort === 'size_asc') return Number(left.size_mb || 0) - Number(right.size_mb || 0);
      if (folderSort === 'name_asc') return collator.compare(left.name || '', right.name || '');
      if (folderSort === 'name_desc') return collator.compare(right.name || '', left.name || '');
      if (folderSort === 'type_asc') {
        return collator.compare(left.type || '', right.type || '') || Number(right.size_mb || 0) - Number(left.size_mb || 0);
      }
      if (folderSort === 'drive_asc') {
        return collator.compare(left.drive || '', right.drive || '') || Number(right.size_mb || 0) - Number(left.size_mb || 0);
      }
      return Number(right.size_mb || 0) - Number(left.size_mb || 0);
    });
  }, [folders, normalizedFolderQuery, folderSort]);
  const visibleSizeGB = useMemo(
    () => visibleFolders.reduce((sum, folder) => sum + folder.size_gb, 0),
    [visibleFolders]
  );
  return (
    <div className="drives-section">
      <div className="drives-header">
        <div>
          <h2 style={{display:'flex',alignItems:'center',gap:10}}>
            {Ic.disc} Analiza DyskĂłw
          </h2>
          <p style={{fontSize:'.85rem',color:'var(--t2)',marginTop:4}}>
            ZnajdĹş najwiÄ™ksze foldery
          </p>
          <p style={{fontSize:'.73rem',color:'var(--amber)',marginTop:4,display:'flex',alignItems:'center',gap:4}}>
            {Ic.warn} PeĹ‚ne skanowanie ~1-3 min
          </p>
        </div>
          <div className="scan-controls">
          <label style={{fontSize:'.82rem',color:'var(--t2)',display:'flex',alignItems:'center',gap:6}}>
            Min. rozmiar:
            <input 
              type="number" 
              className="size-input" 
              value={minSizeDisplayValue}
              onChange={e => {
                const value = Number(e.target.value);
                if (Number.isFinite(value) && value >= 1) setMinSizeBytes(value * minSizeUnitFactor);
              }}
              min="1"
              step={minSizeUnit === 'B' || minSizeUnit === 'KB' ? '1' : '0.01'}
            />
            <select className="size-input" value={minSizeUnit} onChange={e => setMinSizeUnit(e.target.value)}
              style={{width:76,paddingRight:8}} title="Jednostka minimalnego rozmiaru">
              <option value="B">B</option>
              <option value="KB">KB</option>
              <option value="MB">MB</option>
              <option value="GB">GB</option>
            </select>
          </label>
          <button className="btn btn-ghost" onClick={() => loadDrives(true)} disabled={loadingDrives || scanning}>
            {Ic.hdd} OdĹ›wieĹĽ dyski
          </button>
          <button className="btn btn-ghost" onClick={selectAll} disabled={loadingDrives}>
            Zaznacz wszystkie
          </button>
          <button className="btn btn-ghost" onClick={deselectAll} disabled={loadingDrives}>
            Odznacz
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => handleScan(true)}
            disabled={scanning || loadingDrives || drives.length === 0}
            title="Przeskanuj wszystkie dostÄ™pne dyski"
          >
            {Ic.hdd} CaĹ‚y komputer
          </button>
          <button 
            className="btn btn-ghost" 
            style={{background:'linear-gradient(135deg,var(--primary),var(--cyan))',color:'#fff',fontWeight:600}}
            onClick={() => handleScan(false)} 
            disabled={scanning || selectedDrives.length === 0}
          >
            {scanning ? (
              <><span className="spinner" style={{width:14,height:14,borderWidth:2}}></span> Skanowanieâ€¦</>
            ) : (
              <>{Ic.search} Skanuj dyski</>
            )}
          </button>
        </div>
      </div>

      {loadingDrives ? (
        <div className="state-center" style={{padding:'40px 0'}}>
          <div className="spinner"></div>
          <p>Ĺadowanie dostÄ™pnych dyskĂłwâ€¦</p>
        </div>
      ) : drives.length === 0 ? (
        <div className="state-center" style={{padding:'40px 0'}}>
          {Ic.warn}
          <h3>Brak dostÄ™pnych dyskĂłw</h3>
          <p>{driveLoadError ? 'Windows chwilowo nie zwrĂłciĹ‚ listy dyskĂłw.' : 'Nie znaleziono lokalnych dyskĂłw.'}</p>
          <button className="btn btn-primary" onClick={() => loadDrives(true)}>
            {Ic.hdd} Wykryj dyski ponownie
          </button>
        </div>
      ) : (
        <>
          <div className="drives-grid">
            {drives.map(drive => (
              <div 
                key={drive.letter} 
                className={`drive-card ${selectedDrives.includes(drive.letter) ? 'selected' : ''}`}
              >
                <div onClick={() => toggleDrive(drive.letter)} style={{cursor:'pointer'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                    <div className="drive-letter">{drive.letter}:</div>
                    {selectedDrives.includes(drive.letter) && (
                      <div style={{color:'var(--cyan)',fontSize:'1.2rem'}}>âś“</div>
                    )}
                  </div>
                  <div className="drive-usage">
                    <div style={{marginBottom:3}}>
                      {drive.used_gb} GB / {drive.total_gb} GB
                    </div>
                    <div style={{fontSize:'.75rem',color:'var(--t3)'}}>
                      {drive.free_gb} GB wolne ({drive.used_percent}%)
                    </div>
                  </div>
                  <div className="drive-bar">
                    <div 
                      className={`drive-bar-fill ${drive.used_percent > 80 ? 'warning' : ''}`}
                      style={{width: `${drive.used_percent}%`}}
                    ></div>
                  </div>
                </div>
                
                {/* Przycisk szybkiego czyszczenia jest dostÄ™pny tylko Ĺ›wiadomie w trybie zaawansowanym. */}
                {safetyMode === 'advanced' && <div style={{marginTop:12}} onClick={e => e.stopPropagation()}>
                  <button 
                    className="btn btn-primary" 
                    onClick={async () => {
                      if (!confirm(`Szybkie czyszczenie dysku ${drive.letter}:

âś“ Windows Disk Cleanup\nâś“ WyĹ‚Ä…czenie hibernacji (hiberfil.sys)\nâś“ Czyszczenie Windows Update

MoĹĽesz odzyskaÄ‡ kilka GB.

KontynuowaÄ‡?`)) return;
                      
                      showToast(`Szybkie czyszczenie ${drive.letter}: - trwa...`, 'info', 15000);
                      
                      // 1. Disk Cleanup
                      await api('run_disk_cleanup');
                      
                      // 2. Hibernacja
                      await api('disable_hibernation');
                      
                      // 3. Windows Update
                      const result = await api('cleanup_windows_update');
                      
                      if (result.success) {
                        showToast(`âś… Szybkie czyszczenie ${drive.letter}: zakoĹ„czone!`, 'success', 10000);
                        loadDrives(true);
                      } else {
                        showToast(`CzÄ™Ĺ›ciowo wykonano. ${result.error || ''}`, 'warning');
                      }
                    }}
                    style={{fontSize:'.85rem',padding:'6px 12px',width:'100%'}}
                    title="Disk Cleanup + Hibernacja + Windows Update"
                  >
                    âšˇ Szybkie czyszczenie
                  </button>
                </div>}
              </div>
            ))}
          </div>

          {scanning && (
            <div className="state-center" style={{padding:'50px 0'}}>
              <h3>{scanInfo.status || 'Skanowanie dyskĂłwâ€¦'}</h3>
              <div className="progress-container" style={{width:'min(620px,90%)',marginTop:6}}>
                <div className="progress-fill" style={{width:`${scanInfo.progress || 0}%`}}></div>
              </div>
              <div className="progress-percent">{scanInfo.progress || 0}%</div>
              <p>
                Czas: {formatDuration(scanInfo.elapsed_seconds || 0)} â€˘ PozostaĹ‚o okoĹ‚o: {formatDuration(scanInfo.eta_seconds)} â€˘ Znaleziono: {scanInfo.folders_found || 0}
              </p>
              {scanInfo.current_path && <div className="scan-current-file" style={{maxWidth:700}}>{scanInfo.current_path}</div>}
              <p style={{fontSize:'.72rem',color:'var(--t3)'}}>Szacunek moĹĽe siÄ™ zmieniaÄ‡, poniewaĹĽ foldery majÄ… rĂłĹĽnÄ… liczbÄ™ plikĂłw.</p>
              <button className="btn btn-uninstall" onClick={async () => {
                if (diskScanIdRef.current) await api('disk_scan_abort', diskScanIdRef.current);
              }}>{Ic.x} Anuluj analizÄ™</button>
            </div>
          )}

          {!scanning && folders.length > 0 && (
            <>
              <div className="disk-monitor-panel">
                <div className="disk-monitor-head">
                  <div><span>{Ic.layers}</span><div><strong>Monitor zajÄ™toĹ›ci dysku</strong><small>
                    {snapshotMeta?.created_at
                      ? `${snapshotMeta.restored ? 'PrzywrĂłcono lokalny wynik z ' : 'Ostatnia analiza: '}${new Date(snapshotMeta.created_at).toLocaleString('pl-PL')}`
                      : 'PorĂłwnanie z poprzedniÄ… analizÄ… tych samych dyskĂłw'}
                  </small></div></div>
                  {diskComparison?.has_previous && <span className="comparison-count">{diskComparison.changes?.length || 0} istotnych zmian</span>}
                </div>
                {!diskComparison?.has_previous ? (
                  <div className="disk-monitor-empty">Po nastÄ™pnej analizie tego samego zestawu dyskĂłw pokaĹĽemy, ktĂłre foldery urosĹ‚y lub zmalaĹ‚y.</div>
                ) : diskComparison.changes?.length ? (
                  <div className="disk-change-list">
                    {diskComparison.changes.slice(0,8).map((change,index) => (
                      <div key={`${change.path}-${index}`} className={`disk-change-row ${change.delta_bytes > 0 ? 'grown' : 'shrunk'}`}>
                        <span className="disk-change-icon">{change.delta_bytes > 0 ? 'â†‘' : 'â†“'}</span>
                        <div><strong>{change.name}</strong><small>{change.path}</small></div>
                        <b>{change.delta_bytes > 0 ? '+' : 'â’'}{formatDelta(change.delta_bytes)}</b>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="disk-monitor-empty ok">{Ic.check} Nie wykryto istotnych zmian od poprzedniej analizy.</div>
                )}
              </div>

              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:14,flexWrap:'wrap',paddingTop:8,borderTop:'1px solid var(--border)'}}>
                <div>
                  <h3 style={{fontFamily:'var(--fh)',fontSize:'1.15rem',fontWeight:700}}>
                    Znalezione foldery ({visibleFolders.length}{folderQuery ? ` z ${folders.length}` : ''})
                  </h3>
                  <span style={{fontSize:'.82rem',color:'var(--t2)'}}>
                    Widoczny rozmiar: <strong style={{color:'var(--cyan)'}}>{visibleSizeGB.toFixed(2)} GB</strong>
                  </span>
                </div>
                <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
                  <select className="sel" value={folderSort} onChange={e => setFolderSort(e.target.value)}
                    title="Sortowanie znalezionych folderĂłw">
                    <option value="size_desc">Rozmiar: najwiÄ™ksze</option>
                    <option value="size_asc">Rozmiar: najmniejsze</option>
                    <option value="name_asc">Nazwa: Aâ€“Z</option>
                    <option value="name_desc">Nazwa: Zâ€“A</option>
                    <option value="type_asc">Typ folderu</option>
                    <option value="drive_asc">Dysk</option>
                  </select>
                  <div className="search-wrap" style={{maxWidth:420,minWidth:260}}>
                    {Ic.search}
                    <input className="search-input" type="text"
                      style={{paddingRight:44}}
                      placeholder="Szukaj nazwy, Ĺ›cieĹĽki lub typu folderuâ€¦"
                      value={folderQuery} onChange={e => setFolderQuery(e.target.value)}/>
                    {folderQuery && (
                      <button type="button" className="close-btn" title="WyczyĹ›Ä‡ wyszukiwanie"
                        onClick={() => setFolderQuery('')}
                        style={{position:'absolute',right:9,top:'50%',transform:'translateY(-50%)',display:'flex'}}>
                        {Ic.x}
                      </button>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="folders-grid">
                {visibleFolders.map(folder => {
                  const advice = folderAI[folder.path];
                  const leftoverState = folderLeftoverState[folder.path];
                  return (
                  <div key={folder.path} className={`folder-card ${advice?.status ? `ai-${advice.status}` : ''}`}>
                    <div className="folder-header">
                      <div className={`folder-icon ${folderIcons[folder.path] ? '' : 'generic'}`}
                        title={folderIconConfidence[folder.path]?.label || (folderIcons[folder.path] ? 'Ikona aplikacji lub gry' : 'Folder')}>
                        {folderIcons[folder.path]
                          ? <img src={folderIcons[folder.path]} alt=""/>
                          : Ic.folder}
                      </div>
                      <div className="folder-info">
                        <div className="folder-name">{folder.name}</div>
                        <div className="folder-path">{folder.path}</div>
                      </div>
                    </div>
                    <div className="folder-size">{folder.size_gb} GB</div>
                    <div className="folder-meta">
                      <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                        <span className="badge" style={{background:`${typeColor(folder.type)}22`,color:typeColor(folder.type),border:`1px solid ${typeColor(folder.type)}44`}}>
                          {folder.type}
                        </span>
                        <span className={`confidence-badge ${folder.recognition_confidence || 'uncertain'}`}
                          title="Ocena pewnoĹ›ci rozpoznania programu lub rodzaju folderu">
                          {folder.recognition_reason || 'Niepewne â€” podobny folder'}
                        </span>
                        {folder.level > 1 && (
                          <span className="badge b-dim" title="Poziom zagnieĹĽdĹĽenia">
                            đź“‚ L{folder.level}
                          </span>
                        )}
                      </div>
                    </div>

                    {folder.leftover_reason && (
                      <div className="folder-leftover-status found" style={{display:'block'}}>
                        <div>{Ic.warn} <strong>PozostaĹ‚oĹ›Ä‡ po odinstalowaniu</strong></div>
                        <div style={{marginTop:5}}>{folder.leftover_reason}</div>
                        {folder.target_path && (
                          <div className="folder-path" style={{marginTop:5}}>Poprzednia lokalizacja: {folder.target_path}</div>
                        )}
                      </div>
                    )}

                    {advice && (
                      <div className={`folder-ai-advice ${advice.loading ? 'loading' : advice.status || 'caution'}`}>
                        <div className="folder-ai-title">
                          {Ic.robot}
                          <strong>{advice.loading ? 'AI analizuje ten folderâ€¦' : advice.label}</strong>
                        </div>
                        {!advice.loading && <div className="folder-ai-comment">{advice.comment}</div>}
                        {!advice.loading && advice.evidence && (
                          <div style={{marginTop:7,fontSize:'.68rem',opacity:.72}}>Podstawa oceny: {advice.evidence}</div>
                        )}
                      </div>
                    )}

                    {leftoverState && (
                      <div className={`folder-leftover-status ${leftoverState.status}`}>
                        {leftoverState.status === 'checking' && <><span className="spinner"></span> Sprawdzanie pozostaĹ‚oĹ›ciâ€¦</>}
                        {leftoverState.status === 'empty' && <>{Ic.check} Nie wykryto pozostaĹ‚oĹ›ci</>}
                        {leftoverState.status === 'found' && <>{Ic.search} Wykryto pozostaĹ‚oĹ›ci: {leftoverState.count}{leftoverState.confidence ? ` â€˘ ${leftoverState.confidence}` : ''}</>}
                        {leftoverState.status === 'error' && <>{Ic.warn} Nie udaĹ‚o siÄ™ sprawdziÄ‡ pozostaĹ‚oĹ›ci</>}
                      </div>
                    )}
                    
                    {/* Akcje folderu */}
                    <div className="card-actions" style={{marginTop:10,gridTemplateColumns:'1fr 1fr auto auto'}}>
                      <button 
                        className="btn btn-ghost" 
                        style={{fontSize:'.75rem',padding:'7px 11px'}}
                        onClick={() => analyzeFolderInline(folder)}
                        disabled={advice?.loading}
                        title="Zapytaj AI o ten folder"
                      >
                        {Ic.robot} {advice?.loading ? 'AnalizujÄ™â€¦' : advice ? 'SprawdĹş ponownie' : 'AI oceĹ„'}
                      </button>
                      <button
                        className="btn btn-ghost"
                        style={{fontSize:'.75rem',padding:'7px 11px'}}
                        onClick={() => checkFolderLeftovers(folder)}
                        disabled={leftoverState?.status === 'checking'}
                        title="ZnajdĹş powiÄ…zane pozostaĹ‚oĹ›ci w AppData i ProgramData"
                      >
                        {Ic.search} {leftoverState?.status === 'checking' ? 'Sprawdzamâ€¦' : 'PozostaĹ‚oĹ›ci'}
                      </button>
                      <button 
                        className="btn btn-uninstall" 
                        style={{padding:'7px 11px',fontSize:'.8rem'}}
                        title={folder.type === 'Gry' || folder.type === 'Aplikacje' ? 'Uruchom oficjalny deinstalator' : 'PrzenieĹ› folder do Kosza'}
                        onClick={() => handleDeleteFolder(folder)}
                      >
                        {Ic.trash}
                      </button>
                      {safetyMode === 'advanced' && (
                        <button 
                          className="btn btn-skull" 
                          style={{padding:'7px 11px'}}
                          title="UsuĹ„ do zera (trwale, BEZ kosza!)"
                          onClick={() => handleDeleteFolderDeep(folder)}
                        >
                          đź’€
                        </button>
                      )}
                    </div>
                  </div>
                )})}
              </div>

              {visibleFolders.length === 0 && (
                <div className="state-center" style={{padding:'35px 20px'}}>
                  {Ic.search}
                  <h3>Brak pasujÄ…cych folderĂłw</h3>
                  <p>ZmieĹ„ wyszukiwanÄ… frazÄ™ albo wyczyĹ›Ä‡ filtr.</p>
                </div>
              )}
            </>
          )}

          {!scanning && folders.length === 0 && selectedDrives.length > 0 && (
            <div className="toast toast-info" style={{margin:'20px 0'}}>
              {Ic.info}
              <span>Kliknij "Skanuj dyski" aby rozpoczÄ…Ä‡ analizÄ™ wybranych dyskĂłw.</span>
            </div>
          )}
        </>
      )}

      {folderLeftoverTarget && (
        <LeftoverModal
          app={{name:folderLeftoverTarget.folder.name, publisher:''}}
          initialLeftovers={folderLeftoverTarget.items}
          onClose={() => setFolderLeftoverTarget(null)}
        />
      )}
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Drivers Section
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

function DriversSection({ showToast }) {
  const [drivers, setDrivers] = useState([]);
  const [summary, setSummary] = useState({ total: 0, missing: 0, problem: 0, ok: 0 });
  const [scanning, setScanning] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [updaterAvailable, setUpdaterAvailable] = useState(true);

  const scanDrivers = async () => {
    setScanning(true);
    showToast('Skanowanie sterownikĂłw...', 'info', 5000);

    try {
      const result = await api('scan_drivers');
      if (result.success) {
        setDrivers(result.drivers || []);
        setSummary(result.summary || { total: result.drivers?.length || 0, missing: 0, problem: 0, ok: 0 });
        setUpdaterAvailable(result.updater_available !== false);
        showToast(`Znaleziono ${result.summary?.total ?? result.drivers?.length ?? 0} sterownikĂłw`, 'success');
      } else {
        showToast(result.error || 'BĹ‚Ä…d skanowania', 'warning');
      }
    } catch (err) {
      showToast('Nie udaĹ‚o siÄ™ zeskanowaÄ‡ sterownikĂłw', 'warning');
    } finally {
      setScanning(false);
    }
  };

  const updateAll = async () => {
    if (updating) return;
    if (!window.confirm('UruchomiÄ‡ pobieranie i instalacjÄ™ brakujÄ…cych lub nowszych sterownikĂłw przez SDIO?\\n\\nOperacja otworzy osobne okno i moĹĽe potrwaÄ‡ kilka minut.')) return;

    setUpdating(true);
    showToast('Uruchamiam SDIO...', 'info', 8000);

    try {
      const result = await api('update_driver', 'all');
      if (result.success) {
        showToast(result.message || 'SDIO zostaĹ‚o uruchomione', 'success', 8000);
      } else {
        showToast(result.error || 'Nie udaĹ‚o siÄ™ uruchomiÄ‡ aktualizacji sterownikĂłw', 'warning');
      }
    } catch (err) {
      showToast('Nie udaĹ‚o siÄ™ uruchomiÄ‡ aktualizacji sterownikĂłw', 'warning');
    } finally {
      setUpdating(false);
    }
  };

  const statusMeta = {
    ok: {
      label: 'Gotowy',
      color: 'var(--emerald)',
      background: 'rgba(16,185,129,.08)',
      border: 'rgba(16,185,129,.18)',
      icon: Ic.check,
    },
    problem: {
      label: 'Problem',
      color: 'var(--rose)',
      background: 'rgba(244,63,94,.08)',
      border: 'rgba(244,63,94,.18)',
      icon: Ic.warn,
    },
    missing: {
      label: 'Brak sterownika',
      color: 'var(--amber)',
      background: 'rgba(245,158,11,.10)',
      border: 'rgba(245,158,11,.20)',
      icon: Ic.download,
    },
  };

  const stats = [
    { label: 'Wykryte', value: summary.total || drivers.length || 0, color: 'var(--cyan)' },
    { label: 'Braki', value: summary.missing || 0, color: 'var(--amber)' },
    { label: 'Problemy', value: summary.problem || 0, color: 'var(--rose)' },
    { label: 'OK', value: summary.ok || 0, color: 'var(--emerald)' },
  ];

  return (
    <div className="card">
      <div className="card-head">
        <div style={{display:'flex',alignItems:'center',gap:14}}>
          <div style={{width:44,height:44,borderRadius:'16px',display:'grid',placeItems:'center',background:'linear-gradient(135deg, rgba(59,130,246,.20), rgba(34,197,94,.14))',color:'var(--cyan)'}}>
            {Ic.plug}
          </div>
          <div>
            <h2 style={{margin:0}}>MenedĹĽer sterownikĂłw</h2>
            <p style={{color:'var(--t2)',fontSize:'.88rem',marginTop:6}}>
              Skanuje zainstalowane sterowniki i uruchamia SDIO do pobierania brakujÄ…cych lub nowszych pakietĂłw
            </p>
          </div>
        </div>
      </div>

      <div style={{padding:'20px'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',gap:'10px',marginBottom:18}}>
          {stats.map(stat => (
            <div key={stat.label} style={{padding:'14px 16px',borderRadius:'var(--r-lg)',border:'1px solid var(--border)',background:'rgba(255,255,255,.03)'}}>
              <div style={{fontSize:'.76rem',color:'var(--t3)',marginBottom:8}}>{stat.label}</div>
              <div style={{fontSize:'1.5rem',fontWeight:800,color:stat.color}}>{stat.value.toLocaleString('pl-PL')}</div>
            </div>
          ))}
        </div>

        <div style={{display:'flex',gap:'10px',marginBottom:16,flexWrap:'wrap'}}>
          <button
            className="btn btn-primary"
            onClick={scanDrivers}
            disabled={scanning || updating}
            style={{padding:'10px 18px'}}
          >
            {scanning ? (
              <><span className="spinner" style={{width:14,height:14,borderWidth:2,marginRight:8}}></span> Skanowanie...</>
            ) : (
              <>{Ic.search} Skanuj sterowniki</>
            )}
          </button>
          <button
            className="btn btn-scan-action"
            onClick={updateAll}
            disabled={!updaterAvailable || scanning || updating}
            style={{padding:'10px 18px'}}
          >
            {updating ? (
              <><span className="spinner" style={{width:14,height:14,borderWidth:2,marginRight:8}}></span> Uruchamianie SDIO...</>
            ) : (
              <>{Ic.download} Pobierz i zainstaluj brakujÄ…ce / nowsze</>
            )}
          </button>
        </div>

        <div style={{
          marginBottom:18,
          padding:'14px 16px',
          background:'rgba(255,255,255,.03)',
          border:'1px solid var(--border)',
          borderRadius:'var(--r-lg)',
          color:'var(--t2)',
          lineHeight:1.6
        }}>
          <div style={{fontWeight:700,marginBottom:6,color:'var(--t1)'}}>Jak to dziaĹ‚a</div>
          <div>
            SDIO pobiera indeksy, dociÄ…ga brakujÄ…ce paczki i instaluje sterowniki oznaczone jako <strong>missing</strong>, <strong>newer</strong> lub <strong>better</strong>.
            JeĹ›li Windows blokuje dostÄ™p, uruchom aplikacjÄ™ jako administrator.
          </div>
        </div>

        {!scanning && drivers.length === 0 && (
          <div style={{
            textAlign:'center',
            padding:'60px 20px',
            color:'var(--t3)'
          }}>
            <div style={{width:76,height:76,margin:'0 auto 16px',borderRadius:'24px',display:'grid',placeItems:'center',background:'rgba(59,130,246,.10)',color:'var(--cyan)'}}>
              {Ic.plug}
            </div>
            <h3 style={{fontSize:'1.1rem',fontWeight:700,marginBottom:8,color:'var(--t2)'}}>
              Brak wynikĂłw skanowania
            </h3>
            <p style={{fontSize:'.9rem',marginBottom:0}}>
              Kliknij skanowanie albo uruchom pobieranie i instalacjÄ™ przez SDIO.
            </p>
          </div>
        )}

        {drivers.length > 0 && (
          <div>
            <div style={{fontSize:'.85rem',fontWeight:700,marginBottom:12,color:'var(--t2)'}}>
              Znaleziono {drivers.length} sterownikĂłw
            </div>
            <div style={{display:'grid',gap:'12px'}}>
              {drivers.map(driver => {
                const meta = statusMeta[driver.status] || statusMeta.ok;
                return (
                  <div key={driver.id} style={{
                    background: meta.background,
                    border: `1px solid ${meta.border}`,
                    borderRadius:'var(--r-lg)',
                    padding:'16px',
                    display:'flex',
                    alignItems:'flex-start',
                    gap:'14px'
                  }}>
                    <div style={{width:40,height:40,borderRadius:'14px',display:'grid',placeItems:'center',flex:'0 0 auto',color:meta.color,background:'rgba(255,255,255,.04)'}}>
                      {meta.icon}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:12,marginBottom:6}}>
                        <div style={{minWidth:0}}>
                          <div style={{fontWeight:800,fontSize:'.96rem',marginBottom:4,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>
                            {driver.name}
                          </div>
                          <div style={{fontSize:'.82rem',color:'var(--t2)',lineHeight:1.5}}>
                            {driver.manufacturer}
                            {driver.driver_provider && driver.driver_provider !== driver.manufacturer && (
                              <span style={{marginLeft:8,color:'var(--t3)'}}>? {driver.driver_provider}</span>
                            )}
                          </div>
                        </div>
                        <div style={{
                          padding:'6px 10px',
                          borderRadius:'999px',
                          fontSize:'.74rem',
                          fontWeight:700,
                          color:meta.color,
                          background:'rgba(255,255,255,.04)',
                          border:`1px solid ${meta.border}`
                        }}>
                          {meta.label}
                        </div>
                      </div>
                      <div style={{display:'flex',flexWrap:'wrap',gap:'10px',fontSize:'.78rem',color:'var(--t3)',lineHeight:1.5}}>
                        <span>Wersja: {driver.current_version}</span>
                        {driver.driver_date && <span>Data: {driver.driver_date.slice(0, 10)}</span>}
                        {driver.inf_name && <span>INF: {driver.inf_name}</span>}
                        {driver.driver_class && <span>Klasa: {driver.driver_class}</span>}
                      </div>
                      {driver.problem_code != null && driver.status !== 'ok' && (
                        <div style={{marginTop:8,fontSize:'.8rem',color:'var(--t2)'}}>
                          Kod problemu: <strong style={{color:meta.color}}>{driver.problem_code}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {!updaterAvailable && (
          <div style={{
            marginTop:20,
            fontSize:'.82rem',
            color:'var(--t3)',
            padding:'14px',
            background:'rgba(255,255,255,.02)',
            borderRadius:'var(--r-md)',
            borderLeft:'3px solid var(--amber)'
          }}>
            Do peĹ‚nej aktualizacji potrzebny jest doĹ‚Ä…czony folder SDIO w paczce aplikacji.
          </div>
        )}
      </div>
    </div>
  );
}

function OptimizationSection({ showToast, safetyMode='safe' }) {
  const [applying, setApplying] = useState(new Set());
  const [undoing, setUndoing] = useState(new Set());
  const [history, setHistory] = useState([]);

  const tweaks = [
    {
      id: 'telemetry',
      name: 'WyĹ‚Ä…cz telemetriÄ™ Windows',
      icon: 'đź”’',
      desc: 'WyĹ‚Ä…cza zbieranie danych przez Microsoft (telemetria, aktywnoĹ›Ä‡)',
      category: 'PrywatnoĹ›Ä‡',
      dangerous: false,
      reversible: true
    },
    {
      id: 'location',
      name: 'WyĹ‚Ä…cz Ĺ›ledzenie lokalizacji',
      icon: 'đź“Ť',
      desc: 'WyĹ‚Ä…cza lokalizacjÄ™ i historiÄ™ aktywnoĹ›ci Windows',
      category: 'PrywatnoĹ›Ä‡',
      dangerous: false,
      reversible: true
    },
    {
      id: 'widgets',
      name: 'Ukryj widgety',
      icon: 'đź—‘ď¸Ź',
      desc: 'Ukrywa widgety na pasku zadaĹ„ bez odinstalowywania skĹ‚adnika Windows',
      category: 'WyglÄ…d',
      dangerous: true,
      reversible: true
    },
    {
      id: 'services',
      name: 'Optymalizuj usĹ‚ugi',
      icon: 'âš™ď¸Ź',
      desc: 'Ustaw niepotrzebne usĹ‚ugi na Manual (szybszy start)',
      category: 'WydajnoĹ›Ä‡',
      dangerous: true,
      reversible: true
    },
    {
      id: 'hibernation',
      name: 'WyĹ‚Ä…cz hibernacjÄ™',
      icon: 'đź’¤',
      desc: 'Usuwa hiberfil.sys - odzyskujesz kilka GB',
      category: 'WydajnoĹ›Ä‡',
      dangerous: true,
      reversible: true
    },
    {
      id: 'temp_cleanup',
      name: 'WyczyĹ›Ä‡ pliki tymczasowe',
      icon: 'đź§ą',
      desc: 'Usuwa pliki z katalogĂłw TEMP uĹĽytkownika i Windows',
      category: 'Czyszczenie',
      dangerous: true,
      reversible: false
    },
    {
      id: 'restore_point',
      name: 'UtwĂłrz punkt przywracania',
      icon: 'đź’ľ',
      desc: 'Backup przed zmianami - bezpieczeĹ„stwo',
      category: 'BezpieczeĹ„stwo',
      dangerous: false,
      reversible: false
    },
    {
      id: 'disk_cleanup',
      name: 'Windows Disk Cleanup',
      icon: 'đź”§',
      desc: 'Zaawansowane czyszczenie Windows (cleanmgr)',
      category: 'Czyszczenie',
      dangerous: true,
      reversible: false
    }
  ];

  const [filter, setFilter] = useState('Wszystkie');
  const visibleTweaks = tweaks.filter(tweak => safetyMode === 'advanced' || !tweak.dangerous);
  const categories = ['Wszystkie', ...Array.from(new Set(visibleTweaks.map(tweak => tweak.category)))];
  const filteredTweaks = filter === 'Wszystkie' ? visibleTweaks : visibleTweaks.filter(t => t.category === filter);

  useEffect(() => {
    if (!categories.includes(filter)) setFilter('Wszystkie');
  }, [safetyMode, filter]);

  const loadHistory = useCallback(async () => {
    try { setHistory(await api('optimization_history') || []); } catch { setHistory([]); }
  }, []);

  useEffect(() => { loadHistory(); }, [loadHistory]);

  const latestChange = tweakId => history.find(item => item.tweak_id === tweakId && !item.undone);

  const applyTweak = async (tweak) => {
    if (applying.has(tweak.id)) return;
    
    if (!confirm(`ZastosowaÄ‡: ${tweak.name}?

${tweak.desc}

KontynuowaÄ‡?`)) return;
    
    setApplying(prev => new Set(prev).add(tweak.id));
    showToast(`Wykonywanie: ${tweak.name}...`, 'info', 5000);
    
    try {
      let result = await api('apply_optimization', tweak.id, false);
      if (result?.restore_point_failed && safetyMode === 'advanced' && window.confirm(
        `${result.error}

Tryb zaawansowany pozwala kontynuowaÄ‡ bez punktu przywracania. WykonaÄ‡ zmianÄ™ mimo to?`
      )) {
        result = await api('apply_optimization', tweak.id, true);
      }
      if (result.success) {
        showToast(`âś… ${tweak.name}: ${result.message || 'gotowe.'}`, 'success', 9000);
        await loadHistory();
      } else {
        showToast(`âťŚ ${result.error || 'BĹ‚Ä…d'}`, 'warning');
      }
    } catch (err) {
      showToast(`âťŚ Nie udaĹ‚o siÄ™ zastosowaÄ‡`, 'warning');
    } finally {
      setApplying(prev => {
        const newSet = new Set(prev);
        newSet.delete(tweak.id);
        return newSet;
      });
    }
  };

  const undoTweak = async (tweak, change) => {
    if (!change?.id || undoing.has(change.id)) return;
    if (!window.confirm(`CofnÄ…Ä‡ zmianÄ™ â€ž${tweak.name}â€ť i przywrĂłciÄ‡ poprzedniÄ… wartoĹ›Ä‡?`)) return;
    setUndoing(current => new Set(current).add(change.id));
    try {
      const result = await api('undo_optimization', change.id);
      if (result?.success) {
        showToast(`â†©ď¸Ź ${tweak.name}: przywrĂłcono poprzednie ustawienie.`, 'success');
        await loadHistory();
      } else showToast(result?.error || 'Nie udaĹ‚o siÄ™ cofnÄ…Ä‡ zmiany.', 'warning', 10000);
    } catch {
      showToast('Nie udaĹ‚o siÄ™ cofnÄ…Ä‡ zmiany.', 'warning');
    } finally {
      setUndoing(current => { const next = new Set(current); next.delete(change.id); return next; });
    }
  };

  return (
    <div className="card">
      <div className="card-head">
        <div>
          <h2>âšˇ Optymalizacja komputera</h2>
          <p style={{color:'var(--t2)',fontSize:'.88rem',marginTop:6}}>
            Jawnie wybierane ustawienia systemu Windows
          </p>
        </div>
      </div>

      <div style={{padding:'20px'}}>
        <div className={`optimization-safety-banner ${safetyMode}`}>
          {safetyMode === 'safe' ? Ic.shield : Ic.warn}
          <div><strong>{safetyMode === 'safe' ? 'Tryb bezpieczny' : 'Tryb zaawansowany'}</strong><span>
            {safetyMode === 'safe'
              ? 'Ryzykowne zmiany i nieodwracalne czyszczenie sÄ… ukryte.'
              : 'Widoczne sÄ… wszystkie zmiany. Przed odwracalnymi ustawieniami program tworzy punkt przywracania.'}
          </span></div>
        </div>

        {/* Filtry */}
        <div style={{marginBottom:20}}>
          <div style={{fontSize:'.85rem',fontWeight:600,marginBottom:10,color:'var(--t2)'}}>
            Kategoria:
          </div>
          <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
            {categories.map(cat => (
              <button
                key={cat}
                className="btn btn-ghost"
                onClick={() => setFilter(cat)}
                style={{
                  padding:'6px 14px',
                  fontSize:'.85rem',
                  background: filter === cat ? 'var(--primary)' : 'rgba(255,255,255,.05)',
                  color: filter === cat ? '#fff' : 'var(--t2)',
                  borderColor: filter === cat ? 'var(--primary)' : 'var(--border)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Lista tweakĂłw */}
        <div style={{display:'grid',gap:'12px'}}>
          {filteredTweaks.map(tweak => {
            const change = latestChange(tweak.id);
            return (
            <div key={tweak.id} className="optimization-tweak-card" style={{
              background:'rgba(255,255,255,.03)',
              border:'1px solid var(--border)',
              borderRadius:'var(--r-lg)',
              padding:'16px',
              display:'flex',
              alignItems:'center',
              gap:'14px'
            }}>
              <div style={{fontSize:'2rem'}}>{tweak.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:'.95rem',marginBottom:4}}>
                  {tweak.name}
                </div>
                <div style={{fontSize:'.82rem',color:'var(--t2)',marginBottom:4}}>
                  {tweak.desc}
                </div>
                <div style={{fontSize:'.75rem',color:'var(--t3)'}}>
                  Kategoria: {tweak.category} â€˘ {tweak.reversible ? 'ZmianÄ™ moĹĽna cofnÄ…Ä‡' : 'Operacja nieodwracalna'}
                </div>
                {change && <div className="optimization-applied">{Ic.check} Zastosowano {new Date(change.applied_at).toLocaleString('pl-PL')}</div>}
              </div>
              <div className="optimization-actions">
                <button className="btn btn-primary" onClick={() => applyTweak(tweak)}
                  disabled={applying.has(tweak.id)}>
                  {applying.has(tweak.id) ? 'Trwaâ€¦' : change ? 'Zastosuj ponownie' : 'Zastosuj'}
                </button>
                {change?.reversible && (
                  <button className="btn btn-ghost" onClick={() => undoTweak(tweak, change)} disabled={undoing.has(change.id)}>
                    {undoing.has(change.id) ? 'Cofanieâ€¦' : 'â†© Cofnij'}
                  </button>
                )}
              </div>
            </div>
          )})}
        </div>

        {/* Info */}
        <div style={{
          marginTop:20,
          fontSize:'.82rem',
          color:'var(--t3)',
          padding:'14px',
          background:'rgba(255,255,255,.02)',
          borderRadius:'var(--r-md)',
          borderLeft:'3px solid var(--primary)'
        }}>
          <div style={{fontWeight:600,marginBottom:6,color:'var(--t2)'}}>â„ąď¸Ź Informacje</div>
          <div style={{lineHeight:1.6}}>
            â€˘ KaĹĽdÄ… zmianÄ™ uruchamiasz osobno po potwierdzeniu<br/>
            â€˘ Program sprawdza wynik polecenia i nie zgĹ‚asza sukcesu po bĹ‚Ä™dzie<br/>
            â€˘ Przed odwracalnÄ… zmianÄ… program automatycznie tworzy lub wykorzystuje Ĺ›wieĹĽy punkt przywracania<br/>
            â€˘ Poprzednie wartoĹ›ci sÄ… zapisywane lokalnie i dostÄ™pne pod przyciskiem â€žCofnijâ€ť<br/>
            â€˘ Czyszczenia plikĂłw nie moĹĽna uczciwie cofnÄ…Ä‡ â€” jest widoczne tylko w trybie zaawansowanym
          </div>
        </div>
      </div>
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Recommended Apps
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const RECOMMENDED_APPS = [
  {id:'chrome',name:'Google Chrome',category:'Internet',icon:'đźŚ',desc:'Popularna przeglÄ…darka z synchronizacjÄ… konta Google.',winget:'Google.Chrome',link:'https://www.google.com/chrome/',featured:true},
  {id:'firefox',name:'Mozilla Firefox',category:'Internet',icon:'đź¦Š',desc:'Otwarta przeglÄ…darka z rozbudowanÄ… ochronÄ… prywatnoĹ›ci.',winget:'Mozilla.Firefox',link:'https://www.mozilla.org/firefox/',featured:true},
  {id:'brave',name:'Brave Browser',category:'Internet',icon:'đź¦',desc:'PrzeglÄ…darka z wbudowanym blokowaniem reklam i trackerĂłw.',winget:'Brave.Brave',link:'https://brave.com/'},
  {id:'thunderbird',name:'Mozilla Thunderbird',category:'Internet',icon:'đź“¨',desc:'Darmowa poczta, kalendarz i obsĹ‚uga wielu kont.',winget:'Mozilla.Thunderbird',link:'https://www.thunderbird.net/'},
  {id:'signal',name:'Signal',category:'Internet',icon:'đź’¬',desc:'Komunikator z szyfrowaniem rozmĂłw i poĹ‚Ä…czeĹ„.',winget:'OpenWhisperSystems.Signal',link:'https://signal.org/download/',featured:true},
  {id:'discord',name:'Discord',category:'Internet',icon:'đźŽ§',desc:'Rozmowy tekstowe i gĹ‚osowe dla znajomych oraz spoĹ‚ecznoĹ›ci.',winget:'Discord.Discord',link:'https://discord.com/download'},
  {id:'localsend',name:'LocalSend',category:'Internet',icon:'đź“˛',desc:'PrzesyĹ‚anie plikĂłw w sieci lokalnej bez chmury i konta.',winget:'LocalSend.LocalSend',link:'https://localsend.org/',featured:true},

  {id:'7zip',name:'7-Zip',category:'NarzÄ™dzia',icon:'đź“¦',desc:'Lekki archiwizer ZIP, 7z, TAR oraz odczyt wielu innych formatĂłw.',winget:'7zip.7zip',link:'https://www.7-zip.org/',featured:true},
  {id:'powertoys',name:'Microsoft PowerToys',category:'NarzÄ™dzia',icon:'âšˇ',desc:'Zestaw oficjalnych narzÄ™dzi rozszerzajÄ…cych moĹĽliwoĹ›ci Windows.',winget:'Microsoft.PowerToys',link:'https://learn.microsoft.com/windows/powertoys/',featured:true},
  {id:'everything',name:'Everything',category:'NarzÄ™dzia',icon:'đź”Ž',desc:'BĹ‚yskawiczne wyszukiwanie plikĂłw i folderĂłw po nazwie.',winget:'voidtools.Everything',link:'https://www.voidtools.com/',featured:true},
  {id:'sharex',name:'ShareX',category:'NarzÄ™dzia',icon:'đź“¸',desc:'Zrzuty ekranu, nagrywanie, OCR i prosta edycja obrazu.',winget:'ShareX.ShareX',link:'https://getsharex.com/',featured:true},
  {id:'rufus',name:'Rufus',category:'NarzÄ™dzia',icon:'đź’ľ',desc:'Tworzenie bootowalnych pendriveâ€™Ăłw z obrazĂłw ISO.',winget:'Rufus.Rufus',link:'https://rufus.ie/'},
  {id:'notepadpp',name:'Notepad++',category:'NarzÄ™dzia',icon:'đź“ť',desc:'Szybki edytor tekstu i plikĂłw konfiguracyjnych.',winget:'Notepad++.Notepad++',link:'https://notepad-plus-plus.org/'},
  {id:'eartrumpet',name:'EarTrumpet',category:'NarzÄ™dzia',icon:'đź”Š',desc:'Wygodniejsza regulacja gĹ‚oĹ›noĹ›ci osobno dla kaĹĽdej aplikacji.',winget:'File-New-Project.EarTrumpet',link:'https://eartrumpet.app/'},

  {id:'libreoffice',name:'LibreOffice',category:'Biuro',icon:'đź“„',desc:'Darmowy pakiet dokumentĂłw, arkuszy i prezentacji.',winget:'TheDocumentFoundation.LibreOffice',link:'https://www.libreoffice.org/',featured:true},
  {id:'sumatrapdf',name:'SumatraPDF',category:'Biuro',icon:'đź“•',desc:'Lekki i szybki czytnik PDF, EPUB, MOBI oraz komiksĂłw.',winget:'SumatraPDF.SumatraPDF',link:'https://www.sumatrapdfreader.org/free-pdf-reader',featured:true},

  {id:'vlc',name:'VLC Media Player',category:'Multimedia',icon:'đźŽ¬',desc:'Odtwarzacz filmĂłw, muzyki i transmisji sieciowych.',winget:'VideoLAN.VLC',link:'https://www.videolan.org/vlc/',featured:true},
  {id:'obs',name:'OBS Studio',category:'Multimedia',icon:'đźŽĄ',desc:'Nagrywanie ekranu i prowadzenie transmisji na ĹĽywo.',winget:'OBSProject.OBSStudio',link:'https://obsproject.com/'},
  {id:'handbrake',name:'HandBrake',category:'Multimedia',icon:'đźŽžď¸Ź',desc:'Konwersja i kompresja materiaĹ‚Ăłw wideo.',winget:'HandBrake.HandBrake',link:'https://handbrake.fr/'},
  {id:'audacity',name:'Audacity',category:'Multimedia',icon:'đźŽ™ď¸Ź',desc:'Nagrywanie i edycja dĹşwiÄ™ku na wielu Ĺ›cieĹĽkach.',winget:'Audacity.Audacity',link:'https://www.audacityteam.org/'},
  {id:'spotify',name:'Spotify',category:'Multimedia',icon:'đźŽµ',desc:'Aplikacja do sĹ‚uchania muzyki i podcastĂłw.',winget:'Spotify.Spotify',link:'https://www.spotify.com/download/windows/'},

  {id:'steam',name:'Steam',category:'Gry',icon:'đźŽ®',desc:'NajwiÄ™ksza platforma gier PC z warsztatem i spoĹ‚ecznoĹ›ciÄ….',winget:'Valve.Steam',link:'https://store.steampowered.com/about/',featured:true},
  {id:'epicgames',name:'Epic Games Launcher',category:'Gry',icon:'đź•ąď¸Ź',desc:'Sklep i biblioteka gier Epic Games.',winget:'EpicGames.EpicGamesLauncher',link:'https://store.epicgames.com/download'},
  {id:'gog',name:'GOG Galaxy',category:'Gry',icon:'đźŚŚ',desc:'Biblioteka GOG oraz Ĺ‚Ä…czenie kolekcji z rĂłĹĽnych platform.',winget:'GOG.Galaxy',link:'https://www.gog.com/galaxy'},

  {id:'bitwarden',name:'Bitwarden',category:'BezpieczeĹ„stwo',icon:'đź”',desc:'MenedĹĽer haseĹ‚ z synchronizacjÄ… miÄ™dzy urzÄ…dzeniami.',winget:'Bitwarden.Bitwarden',link:'https://bitwarden.com/download/',featured:true},
  {id:'keepassxc',name:'KeePassXC',category:'BezpieczeĹ„stwo',icon:'đź—ťď¸Ź',desc:'Lokalny menedĹĽer haseĹ‚ z zaszyfrowanÄ… bazÄ… danych.',winget:'KeePassXCTeam.KeePassXC',link:'https://keepassxc.org/',featured:true},
  {id:'veracrypt',name:'VeraCrypt',category:'BezpieczeĹ„stwo',icon:'đź›ˇď¸Ź',desc:'Szyfrowanie dyskĂłw, partycji i kontenerĂłw z plikami.',winget:'IDRIX.VeraCrypt',link:'https://veracrypt.io/en/Home.html'},

  {id:'vscode',name:'Visual Studio Code',category:'Programowanie',icon:'đź’»',desc:'Edytor kodu Microsoft z duĹĽÄ… bazÄ… rozszerzeĹ„.',winget:'Microsoft.VisualStudioCode',link:'https://code.visualstudio.com/',featured:true},
  {id:'git',name:'Git',category:'Programowanie',icon:'đź”§',desc:'System kontroli wersji uĹĽywany przez wiÄ™kszoĹ›Ä‡ projektĂłw.',winget:'Git.Git',link:'https://git-scm.com/'},
  {id:'python',name:'Python 3.14',category:'Programowanie',icon:'đźŤ',desc:'Aktualna stabilna linia jÄ™zyka Python dla Windows.',winget:'Python.Python.3.14',link:'https://www.python.org/downloads/windows/'},
  {id:'nodejs',name:'Node.js LTS',category:'Programowanie',icon:'đźź˘',desc:'Wspierane wydanie LTS Ĺ›rodowiska Node.js.',winget:'OpenJS.NodeJS.LTS',link:'https://nodejs.org/en/download'},
  {id:'githubdesktop',name:'GitHub Desktop',category:'Programowanie',icon:'đź™',desc:'Graficzna obsĹ‚uga repozytoriĂłw Git i GitHub.',winget:'GitHub.GitHubDesktop',link:'https://desktop.github.com/'},

  {id:'crystaldiskinfo',name:'CrystalDiskInfo',category:'SprzÄ™t',icon:'đź’ż',desc:'Odczyt kondycji S.M.A.R.T. dyskĂłw HDD, SSD i NVMe.',winget:'CrystalDewWorld.CrystalDiskInfo',link:'https://crystalmark.info/en/software/crystaldiskinfo/',featured:true},
  {id:'hwinfo',name:'HWiNFO',category:'SprzÄ™t',icon:'đźŚˇď¸Ź',desc:'SzczegĂłĹ‚owe informacje, temperatury i monitoring podzespoĹ‚Ăłw.',winget:'REALiX.HWiNFO',link:'https://www.hwinfo.com/',featured:true},
  {id:'cpuz',name:'CPU-Z',category:'SprzÄ™t',icon:'đź§©',desc:'Informacje o procesorze, pamiÄ™ci RAM i pĹ‚ycie gĹ‚Ăłwnej.',winget:'CPUID.CPU-Z',link:'https://www.cpuid.com/softwares/cpu-z.html'},
];

function RecommendedApps({ showToast }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [installing, setInstalling] = useState(new Set());
  const [wingetStatus, setWingetStatus] = useState(null);

  useEffect(() => {
    api('get_winget_status').then(setWingetStatus).catch(() => setWingetStatus({available:false}));
  }, []);

  const categories = ['all', ...Array.from(new Set(RECOMMENDED_APPS.map(app => app.category)))];
  const normalizedQuery = query.trim().toLocaleLowerCase('pl');
  const filteredApps = RECOMMENDED_APPS.filter(app =>
    (filter === 'all' || app.category === filter) &&
    (!normalizedQuery || `${app.name} ${app.desc} ${app.category}`.toLocaleLowerCase('pl').includes(normalizedQuery))
  );

  const installApp = async (app) => {
    if (installing.has(app.id)) return;
    setInstalling(prev => new Set(prev).add(app.id));
    showToast(`Instalowanie ${app.name}â€¦`, 'info', 12000);
    try {
      const result = await api('install_app', app.winget);
      if (result.success) {
        showToast(`âś… ${app.name}: ${result.message || 'program zostaĹ‚ zainstalowany.'}`, 'success');
      } else {
        showToast(result.error || 'Nie udaĹ‚o siÄ™ zainstalowaÄ‡ programu.', 'warning', 12000);
      }
    } catch (err) {
      showToast('Nie udaĹ‚o siÄ™ uruchomiÄ‡ instalacji.', 'warning');
    } finally {
      setInstalling(prev => {
        const newSet = new Set(prev);
        newSet.delete(app.id);
        return newSet;
      });
    }
  };

  const openLink = url => api('open_url', url);

  return (
    <div className="recommended-apps-section">
      <div className="recommended-apps-head">
        <div className="recommended-apps-heading">
          <span>{Ic.box}</span>
          <div>
            <h2>Polecane programy</h2>
            <p>Starannie wybrane aplikacje z oficjalnymi stronami i dokĹ‚adnymi pakietami Winget.</p>
          </div>
        </div>
        <div className={`winget-pill ${wingetStatus?.available ? 'ready' : wingetStatus ? 'missing' : ''}`}>
          <span className="status-dot"></span>
          {!wingetStatus ? 'Sprawdzanie Wingetâ€¦' : wingetStatus.available ? `Winget ${wingetStatus.version || 'gotowy'}` : 'Winget niedostÄ™pny'}
        </div>
      </div>

      {wingetStatus && !wingetStatus.available && (
        <div className="recommended-apps-warning">
          {Ic.warn}<div><strong>Automatyczna instalacja jest niedostÄ™pna.</strong><span>MoĹĽesz nadal otworzyÄ‡ oficjalnÄ… stronÄ™ kaĹĽdego programu.</span></div>
        </div>
      )}

      <div className="recommended-apps-toolbar">
        <div className="recommended-apps-categories">
          {categories.map(category => (
            <button key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>
              {category === 'all' ? `Wszystkie (${RECOMMENDED_APPS.length})` : category}
            </button>
          ))}
        </div>
        <div className="recommended-apps-search">
          {Ic.search}<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Szukaj programuâ€¦" />
          {query && <button onClick={() => setQuery('')} aria-label="WyczyĹ›Ä‡ wyszukiwanie">Ă—</button>}
        </div>
      </div>

      <div className="recommended-apps-count">WyĹ›wietlono {filteredApps.length} z {RECOMMENDED_APPS.length} programĂłw</div>
      {filteredApps.length ? (
        <div className="recommended-apps-grid">
          {filteredApps.map(app => (
            <article key={app.id} className={`recommended-app-card ${app.featured ? 'featured' : ''}`}>
              <div className="recommended-app-card-head">
                <div className="recommended-app-icon">{app.icon}</div>
                <div className="recommended-app-title">
                  <strong>{app.name}</strong>
                  <span>{app.category}</span>
                </div>
                {app.featured && <span className="recommended-badge">POLECANY</span>}
              </div>
              <p>{app.desc}</p>
              <div className="recommended-app-source">{Ic.check}<span>Oficjalna strona â€˘ dokĹ‚adny identyfikator Winget</span></div>
              <div className="recommended-app-actions">
                <button className="btn btn-primary" onClick={() => installApp(app)}
                  disabled={installing.has(app.id) || wingetStatus?.available === false}>
                  {installing.has(app.id) ? 'Instalowanieâ€¦' : <>{Ic.download} Instaluj</>}
                </button>
                <button className="btn btn-ghost" onClick={() => openLink(app.link)} title="OtwĂłrz oficjalnÄ… stronÄ™">
                  Oficjalna strona â†—
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="recommended-apps-empty">
          {Ic.search}<strong>Nie znaleziono takiego programu</strong><span>ZmieĹ„ kategoriÄ™ albo wpisz innÄ… nazwÄ™.</span>
        </div>
      )}
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Shutdown Scheduler
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function ShutdownScheduler({ showToast }) {
  const [schedules, setSchedules] = useState([]); // Lista wszystkich harmonogramĂłw
  const [loading, setLoading] = useState(true);
  const [time, setTime] = useState('22:00');
  const [warningMinutes, setWarningMinutes] = useState(5);
  const [recurring, setRecurring] = useState(true);
  const [scheduleName, setScheduleName] = useState(''); // Nazwa harmonogramu

  useEffect(() => {
    loadSchedule();
  }, []);

  const loadSchedule = async () => {
    setLoading(true);
    try {
      const result = await api('get_shutdown_schedules');
      if (result.success) {
        setSchedules(result.schedules || []);
      }
    } catch (err) {
      console.error('BĹ‚Ä…d Ĺ‚adowania harmonogramĂłw:', err);
    } finally {
      setLoading(false);
    }
  };

  const addSchedule = async () => {
    if (!scheduleName.trim()) {
      showToast('Podaj nazwÄ™ harmonogramu.', 'warning');
      return;
    }
    try {
      const result = await api('add_shutdown_schedule', {
        name: scheduleName.trim(),
        time,
        warning_minutes: warningMinutes,
        recurring
      });
      if (result.success) {
        showToast(`Harmonogram â€ž${scheduleName}â€ť zostaĹ‚ dodany.`, 'success');
        setScheduleName('');
        setTime('22:00');
        setWarningMinutes(5);
        setRecurring(true);
        loadSchedule();
      } else {
        showToast(result.error || 'BĹ‚Ä…d dodawania harmonogramu.', 'warning');
      }
    } catch (err) {
      showToast('Nie udaĹ‚o siÄ™ dodaÄ‡ harmonogramu.', 'warning');
    }
  };

  const deleteSchedule = async (scheduleId) => {
    if (!confirm('UsunÄ…Ä‡ ten harmonogram?')) return;
    try {
      const result = await api('delete_shutdown_schedule', scheduleId);
      if (result.success) {
        showToast('Harmonogram zostaĹ‚ usuniÄ™ty.', 'success');
        loadSchedule();
      } else {
        showToast(result.error || 'BĹ‚Ä…d usuwania harmonogramu.', 'warning');
      }
    } catch (err) {
      showToast('Nie udaĹ‚o siÄ™ usunÄ…Ä‡ harmonogramu.', 'warning');
    }
  };

  const toggleSchedule = async (scheduleId, currentEnabled) => {
    try {
      const result = await api('toggle_shutdown_schedule', scheduleId, !currentEnabled);
      if (result.success) {
        showToast(currentEnabled ? 'Harmonogram zostaĹ‚ wyĹ‚Ä…czony.' : 'Harmonogram zostaĹ‚ wĹ‚Ä…czony.', 'success');
        loadSchedule();
      } else {
        showToast(result.error || 'BĹ‚Ä…d zmiany stanu harmonogramu.', 'warning');
      }
    } catch (err) {
      showToast('Nie udaĹ‚o siÄ™ zmieniÄ‡ stanu harmonogramu.', 'warning');
    }
  };

  const testShutdown = async () => {
    if (!confirm('UruchomiÄ‡ bezpiecznÄ… symulacjÄ™ harmonogramu? Komputer nie zostanie wyĹ‚Ä…czony.')) return;
    try {
      const result = await api('test_shutdown', 30);
      if (result.success) {
        showToast('Symulacja zakoĹ„czona â€” komputer nie zostanie wyĹ‚Ä…czony.', 'success');
      } else {
        showToast(result.error || 'BĹ‚Ä…d symulacji.', 'warning');
      }
    } catch (err) {
      showToast('Nie udaĹ‚o siÄ™ uruchomiÄ‡ symulacji.', 'warning');
    }
  };

  if (loading) {
    return (
      <div className="card">
        <div className="state-center">
          <div className="spinner"></div>
          <h3>Ĺadowanie harmonogramu...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-head">
        <div>
          <h2>âŹ° Harmonogram wyĹ‚Ä…czenia komputera</h2>
          <p style={{color:'var(--t2)',fontSize:'.88rem',marginTop:6}}>
            UtwĂłrz harmonogramy automatycznego wyĹ‚Ä…czenia z ostrzeĹĽeniem
          </p>
        </div>
      </div>

      <div style={{display:'grid',gap:'20px',padding:'20px'}}>
        
        {/* Lista harmonogramĂłw */}
        {schedules.length > 0 && (
          <div>
            <h3 style={{fontSize:'.95rem',fontWeight:600,marginBottom:12,color:'var(--t2)'}}>
              đź“‹ Zapisane harmonogramy ({schedules.length})
            </h3>
            <div style={{display:'grid',gap:'10px'}}>
              {schedules.map((sched) => (
                <div key={sched.id} style={{
                  background: sched.enabled ? 'linear-gradient(135deg, rgba(16,185,129,.12), rgba(6,182,212,.12))' : 'rgba(255,255,255,.03)',
                  border: sched.enabled ? '1px solid rgba(16,185,129,.3)' : '1px solid var(--border)',
                  borderRadius:'var(--r-lg)',
                  padding:'14px 16px',
                  display:'flex',
                  alignItems:'center',
                  gap:'12px',
                  flexWrap:'wrap'
                }}>
                  <div style={{fontSize:'1.5rem'}}>
                    {sched.enabled ? 'âś…' : 'âŹ¸ď¸Ź'}
                  </div>
                  <div style={{flex:1,minWidth:'200px'}}>
                    <div style={{fontWeight:700,fontSize:'.95rem',marginBottom:3}}>
                      {sched.name}
                    </div>
                    <div style={{fontSize:'.82rem',color:'var(--t2)'}}>
                      {sched.recurring ? 'đź”„ Codziennie' : 'âŹ±ď¸Ź Jednorazowo'} o {sched.time} â€˘ OstrzeĹĽenie {sched.warning_minutes} min
                    </div>
                  </div>
                  <div style={{display:'flex',gap:'8px'}}>
                    <button
                      className="btn btn-ghost"
                      onClick={() => toggleSchedule(sched.id, sched.enabled)}
                      style={{padding:'6px 12px',fontSize:'.82rem'}}
                    >
                      {sched.enabled ? 'âŹ¸ď¸Ź WyĹ‚Ä…cz' : 'â–¶ď¸Ź WĹ‚Ä…cz'}
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => deleteSchedule(sched.id)}
                      style={{padding:'6px 12px',fontSize:'.82rem',background:'rgba(244,63,94,.12)',color:'#fda4af',borderColor:'rgba(244,63,94,.3)'}}
                    >
                      đź—‘ď¸Ź UsuĹ„
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Formularz dodawania nowego */}
        <div style={{
          background:'rgba(99,102,241,.08)',
          border:'1px solid rgba(99,102,241,.25)',
          borderRadius:'var(--r-lg)',
          padding:'18px'
        }}>
          <h3 style={{fontSize:'.95rem',fontWeight:600,marginBottom:14,color:'var(--t1)'}}>
            âž• Dodaj nowy harmonogram
          </h3>
          
          <div style={{display:'grid',gap:'14px'}}>
            {/* Nazwa */}
            <div>
              <label style={{display:'block',fontSize:'.85rem',fontWeight:600,marginBottom:8,color:'var(--t2)'}}>
                Nazwa harmonogramu
              </label>
              <input
                type="text"
                placeholder="np. WyĹ‚Ä…czenie wieczorne, Weekend, Praca..."
                value={scheduleName}
                onChange={(e) => setScheduleName(e.target.value)}
                style={{
                  width:'100%',
                  padding:'10px 14px',
                  background:'rgba(10,18,35,.9)',
                  border:'1px solid var(--border)',
                  borderRadius:'var(--r-md)',
                  color:'var(--t1)',
                  fontSize:'.95rem',
                  fontFamily:'var(--fb)'
                }}
              />
            </div>

            {/* Godzina, typ, ostrzeĹĽenie */}
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))',gap:'12px'}}>
              <div>
                <label style={{display:'block',fontSize:'.85rem',fontWeight:600,marginBottom:8,color:'var(--t2)'}}>
                  Godzina
                </label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  style={{
                    width:'100%',
                    padding:'10px 14px',
                    background:'rgba(10,18,35,.9)',
                    border:'1px solid var(--border)',
                    borderRadius:'var(--r-md)',
                    color:'var(--t1)',
                    fontSize:'.95rem',
                    fontFamily:'var(--fb)'
                  }}
                />
              </div>

              <div>
                <label style={{display:'block',fontSize:'.85rem',fontWeight:600,marginBottom:8,color:'var(--t2)'}}>
                  Typ
                </label>
                <select
                  value={recurring ? 'daily' : 'once'}
                  onChange={(e) => setRecurring(e.target.value === 'daily')}
                  style={{
                    width:'100%',
                    padding:'10px 14px',
                    background:'rgba(10,18,35,.9)',
                    border:'1px solid var(--border)',
                    borderRadius:'var(--r-md)',
                    color:'var(--t1)',
                    fontSize:'.95rem',
                    fontFamily:'var(--fb)',
                    cursor:'pointer'
                  }}
                >
                  <option value="daily">đź”„ Codziennie</option>
                  <option value="once">âŹ±ď¸Ź Jednorazowo</option>
                </select>
              </div>

              <div>
                <label style={{display:'block',fontSize:'.85rem',fontWeight:600,marginBottom:8,color:'var(--t2)'}}>
                  OstrzeĹĽenie (min)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={warningMinutes}
                  onChange={(e) => setWarningMinutes(parseInt(e.target.value) || 5)}
                  style={{
                    width:'100%',
                    padding:'10px 14px',
                    background:'rgba(10,18,35,.9)',
                    border:'1px solid var(--border)',
                    borderRadius:'var(--r-md)',
                    color:'var(--t1)',
                    fontSize:'.95rem',
                    fontFamily:'var(--fb)'
                  }}
                />
              </div>
            </div>

            {/* Przycisk dodaj */}
            <button className="btn btn-primary" onClick={addSchedule}>
              âž• Dodaj harmonogram
            </button>
          </div>
        </div>

        {/* Test */}
        <div style={{display:'flex',gap:'10px',flexWrap:'wrap'}}>
          <button className="btn btn-ghost" onClick={testShutdown}>
            đź§Ş Test wiadomoĹ›ci
          </button>
          <button className="btn btn-ghost" onClick={loadSchedule}>
            đź”„ OdĹ›wieĹĽ listÄ™
          </button>
        </div>

        {/* Info */}
        <div style={{
          fontSize:'.82rem',
          color:'var(--t3)',
          padding:'14px',
          background:'rgba(255,255,255,.02)',
          borderRadius:'var(--r-md)',
          borderLeft:'3px solid var(--primary)'
        }}>
          <div style={{fontWeight:600,marginBottom:6,color:'var(--t2)'}}>â„ąď¸Ź Jak to dziaĹ‚a?</div>
          <div style={{lineHeight:1.6}}>
            â€˘ MoĹĽesz mieÄ‡ wiele harmonogramĂłw (np. praca, weekend)<br/>
            â€˘ WĹ‚Ä…cz/wyĹ‚Ä…cz je w zaleĹĽnoĹ›ci od potrzeb<br/>
            â€˘ Harmonogramy jednorazowe wyĹ‚Ä…czajÄ… siÄ™ automatycznie po wykonaniu<br/>
            â€˘ Anuluj wyĹ‚Ä…czenie komendÄ…: <code style={{background:'rgba(0,0,0,.4)',padding:'2px 5px',borderRadius:'3px'}}>shutdown /a</code>
          </div>
        </div>
      </div>
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Autostart Manager
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function AutostartSection({ showToast }) {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all', 'enabled', 'disabled'

  useEffect(() => {
    loadPrograms();
  }, []);

  const loadPrograms = async () => {
    setLoading(true);
    try {
      const result = await api('get_autostart_programs');
      setPrograms(result.programs || []);
    } catch (err) {
      showToast('âťŚ Nie udaĹ‚o siÄ™ pobraÄ‡ programĂłw autostartu', 'warning');
    } finally {
      setLoading(false);
    }
  };

  const toggleProgram = async (program) => {
    try {
      const result = program.enabled
        ? await api('disable_autostart_program', program.id, program.type, program.name)
        : await api('enable_autostart_program', program.id, program.type, program.name);
      
      if (result.success) {
        showToast(`âś… ${result.message}`, 'success');
        loadPrograms();
      } else {
        showToast(`âťŚ ${result.message}`, 'warning', 8000);
      }
    } catch (err) {
      showToast('âťŚ BĹ‚Ä…d zmiany statusu autostartu', 'warning');
    }
  };

  // Filtrowanie po wyszukiwaniu i statusie
  const filteredPrograms = programs
    .filter(p => {
      // Filtr wyszukiwania
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Filtr statusu
      const matchesStatus = filterMode === 'all' ||
        (filterMode === 'enabled' && p.enabled) ||
        (filterMode === 'disabled' && !p.enabled);
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      // WĹ‚Ä…czone na gĂłrze
      if (a.enabled && !b.enabled) return -1;
      if (!a.enabled && b.enabled) return 1;
      // Alfabetycznie po nazwie
      return a.name.localeCompare(b.name);
    });

  const enabledCount = programs.filter(p => p.enabled).length;
  const disabledCount = programs.length - enabledCount;

  if (loading) {
    return (
      <div className="security-section">
        <div className="state-center">
          <div className="spinner"></div>
          <p>Wykrywanie programĂłw w autostarcie...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="security-section">
      <div className="security-head">
        <div>
          <h2 style={{fontFamily:'var(--fh)',fontSize:'1.35rem',fontWeight:750}}>MenedĹĽer Autostartu</h2>
          <p style={{fontSize:'.84rem',color:'var(--t2)',marginTop:'5px'}}>
            Wykryto {programs.length} programĂłw: <strong style={{color:'var(--emerald)'}}>{enabledCount} wĹ‚Ä…czonych</strong>, <strong style={{color:'var(--t3)'}}>{disabledCount} wyĹ‚Ä…czonych</strong>
          </p>
        </div>
        <div style={{display:'flex',gap:'8px'}}>
          <button className="btn btn-ghost" onClick={loadPrograms}>
            {Ic.search} OdĹ›wieĹĽ listÄ™
          </button>
        </div>
      </div>

      <div className="search-wrap" style={{marginBottom:'16px'}}>
        {Ic.search}
        <input
          type="text"
          className="search-input"
          placeholder="Szukaj programu w autostarcie..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div style={{display:'flex',gap:'8px',marginBottom:'12px',flexWrap:'wrap'}}>
        <button 
          className={`btn ${filterMode === 'all' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setFilterMode('all')}
        >
          Wszystkie ({programs.length})
        </button>
        <button 
          className={`btn ${filterMode === 'enabled' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setFilterMode('enabled')}
        >
          WĹ‚Ä…czone ({enabledCount})
        </button>
        <button 
          className={`btn ${filterMode === 'disabled' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setFilterMode('disabled')}
        >
          WyĹ‚Ä…czone ({disabledCount})
        </button>
      </div>

      {filteredPrograms.length === 0 ? (
        <div className="state-center">
          {searchQuery ? Ic.warn : Ic.check}
          <h3>{searchQuery ? 'Nie znaleziono' : 'Brak programĂłw w autostarcie'}</h3>
          <p>{searchQuery ? `Brak wynikĂłw dla "${searchQuery}"` : 'Nie wykryto ĹĽadnych programĂłw uruchamianych przy starcie Windows.'}</p>
        </div>
      ) : (
        <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
          {filteredPrograms.map((prog, idx) => (
            <div key={idx} style={{
              background:'rgba(10,18,35,.9)',
              border:'1px solid var(--border)',
              borderRadius:'var(--r-lg)',
              padding:'16px',
              display:'flex',
              alignItems:'center',
              gap:'14px'
            }}>
              <div style={{
                width:'40px',
                height:'40px',
                borderRadius:'10px',
                background:prog.enabled ? 'linear-gradient(135deg,var(--primary),var(--cyan))' : 'rgba(255,255,255,.1)',
                display:'flex',
                alignItems:'center',
                justifyContent:'center',
                flexShrink:0
              }}>
                {prog.enabled ? Ic.check : Ic.warn}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:600,fontSize:'.95rem',marginBottom:'4px'}}>{prog.name}</div>
                <div style={{fontSize:'.75rem',color:'var(--t3)',fontFamily:'monospace',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{prog.path}</div>
                <div style={{fontSize:'.7rem',color:'var(--t2)',marginTop:'2px'}}>{prog.location}</div>
              </div>
              <button
                className={prog.enabled ? 'btn btn-uninstall' : 'btn btn-ghost'}
                onClick={() => toggleProgram(prog)}
              >
                {prog.enabled ? 'WyĹ‚Ä…cz' : 'WĹ‚Ä…cz'}
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="toast toast-info" style={{marginTop:'18px'}}>
        {Ic.info}
        <span>
          Autostart Registry System wymaga uprawnieĹ„ administratora. WyĹ‚Ä…czenie programu z folderu Startup przenosi plik do .disabled.
        </span>
      </div>
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Cleaner
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const GHOST_KIND_META = {
  registry_uninstall:{label:'Deinstalatory',icon:Ic.layers},
  dead_shortcut:{label:'SkrĂłty',icon:Ic.file},
  dead_autostart:{label:'Autostart',icon:Ic.power},
  orphan_service:{label:'UsĹ‚ugi',icon:Ic.settings},
  orphan_task:{label:'Zadania',icon:Ic.layers},
  orphan_folder:{label:'Foldery',icon:Ic.folder},
  steam_manifest:{label:'Steam',icon:Ic.game},
  epic_manifest:{label:'Epic Games',icon:Ic.game},
};

function CleanerSection({ showToast, safetyMode='safe' }) {
  const [engine, setEngine] = useState(null);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const [task, setTask] = useState(null);
  const [preview, setPreview] = useState(null);
  const [largeFileMin, setLargeFileMin] = useState(500);
  const [largeFileTask, setLargeFileTask] = useState(null);
  const [duplicateMin, setDuplicateMin] = useState(10);
  const [duplicateTask, setDuplicateTask] = useState(null);
  const [ghostState, setGhostState] = useState({loading:false,scanned:false,items:[],counts:{}});
  const [ghostSelected, setGhostSelected] = useState([]);
  const [ghostBackup, setGhostBackup] = useState('');
  const [ghostFilter, setGhostFilter] = useState('all');
  const isAdvancedGroup = group => Boolean(group?.dangerous || String(group?.id || '').startsWith('deepscan'));
  const visibleGroups = (engine?.groups || []).filter(group => safetyMode === 'advanced' || !isAdvancedGroup(group));
  const visibleGhostItems = (ghostState.items || []).filter(item => ghostFilter === 'all' || item.kind === ghostFilter);
  const ghostCategories = Object.entries(GHOST_KIND_META).filter(([kind]) =>
    (ghostState.items || []).some(item => item.kind === kind)
  );

  useEffect(() => {
    if (safetyMode === 'safe') {
      setSelected(current => current.filter(id => !((engine?.groups || []).find(group => group.id === id && isAdvancedGroup(group)))));
      setGhostSelected(current => current.filter(id =>
        (ghostState.items || []).some(item => item.id === id && item.confidence === 'certain')
      ));
    }
  }, [safetyMode, engine, ghostState.items]);

  const formatBytes = bytes => {
    const value = Number(bytes || 0);
    if (value >= 1e9) return `${(value / 1e9).toFixed(2)} GB`;
    if (value >= 1e6) return `${(value / 1e6).toFixed(1)} MB`;
    if (value >= 1e3) return `${(value / 1e3).toFixed(1)} kB`;
    return `${value} B`;
  };

  useEffect(() => {
    Promise.all([api('cleaner_status'), api('get_ui_preferences')])
      .then(([status, preferences]) => {
        setEngine(status);
        // Startuj z pustym wyborem - uĹĽytkownik musi wybraÄ‡ sam
        setSelected([]);
      })
      .catch(() => showToast('Nie udaĹ‚o siÄ™ uruchomiÄ‡ moduĹ‚u Cleaner.', 'warning'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!task?.id || !task.active) return;
    const timer = setInterval(async () => {
      try {
        const current = await api('cleaner_task_status', task.id);
        setTask(current);
        if (!current.active) {
          clearInterval(timer);
          if (current.success && current.mode === 'preview') {
            setPreview(current);
            showToast(`Analiza zakoĹ„czona: znaleziono ${formatBytes(current.bytes)}.`, 'success');
          } else if (current.success && current.mode === 'clean') {
            setPreview(null);
            showToast(`Cleaner zakoĹ„czyĹ‚ pracÄ™. Oczyszczono ${current.files || 0} elementĂłw.`, 'success', 10000);
          } else {
            showToast(current.error || 'Cleaner zakoĹ„czyĹ‚ siÄ™ bĹ‚Ä™dem.', 'warning', 12000);
          }
        }
      } catch {
        clearInterval(timer);
        setTask(current => ({...(current || {}),active:false,success:false,error:'Utracono poĹ‚Ä…czenie z Cleanerem.'}));
      }
    }, 700);
    return () => clearInterval(timer);
  }, [task?.id, task?.active]);

  useEffect(() => {
    if (!largeFileTask?.id || !largeFileTask.active) return;
    let stopped = false;
    const poll = async () => {
      try {
        const current = await api('cleaner_large_files_status', largeFileTask.id);
        if (stopped) return;
        setLargeFileTask(current);
        if (current.active) setTimeout(poll, 650);
        else if (current.error) showToast(current.error, 'warning', 12000);
        else showToast(`Znaleziono ${current.found_count || 0} duĹĽych plikĂłw. Nic nie zostaĹ‚o usuniÄ™te.`, 'success', 10000);
      } catch {
        if (!stopped) setLargeFileTask(current => ({...(current || {}),active:false,error:'Utracono poĹ‚Ä…czenie z wyszukiwaniem.'}));
      }
    };
    poll();
    return () => { stopped = true; };
  }, [largeFileTask?.id, largeFileTask?.active]);

  useEffect(() => {
    if (!duplicateTask?.id || !duplicateTask.active) return;
    let stopped = false;
    const poll = async () => {
      try {
        const current = await api('cleaner_duplicates_status', duplicateTask.id);
        if (stopped) return;
        setDuplicateTask(current);
        if (current.active) setTimeout(poll, 650);
        else if (current.cancelled) showToast('Wyszukiwanie duplikatĂłw zostaĹ‚o anulowane.', 'info');
        else if (current.error) showToast(current.error, 'warning', 12000);
        else showToast(`Znaleziono ${current.groups_count || 0} grup identycznych plikĂłw. Nic nie zostaĹ‚o usuniÄ™te.`, 'success', 10000);
      } catch {
        if (!stopped) setDuplicateTask(current => ({...(current || {}),active:false,error:'Utracono poĹ‚Ä…czenie z wyszukiwaniem duplikatĂłw.'}));
      }
    };
    poll();
    return () => { stopped = true; };
  }, [duplicateTask?.id, duplicateTask?.active]);

  const selectRecommended = () => {
    if (task?.active) return;
    const recommended = visibleGroups
      .filter(g => g.available && g.recommended)
      .map(g => g.id);
    setSelected(recommended);
    setPreview(null);
    setTask(null);
  };

  const selectAll = () => {
    if (task?.active) return;
    const all = visibleGroups
      .filter(g => g.available)
      .map(g => g.id);
    setSelected(all);
    setPreview(null);
    setTask(null);
  };

  const deselectAll = () => {
    if (task?.active) return;
    setSelected([]);
    setPreview(null);
    setTask(null);
  };

  const changeSelection = groupId => {
    if (task?.active) return;
    const next = selected.includes(groupId)
      ? selected.filter(id => id !== groupId)
      : [...selected, groupId];
    setSelected(next);
    setPreview(null);
    setTask(null);
    // NIE zapisuj - uĹĽytkownik musi wybieraÄ‡ za kaĹĽdym razem
  };

  const startPreview = async () => {
    if (!selected.length) return;
    const result = await api('cleaner_preview_start', selected);
    if (!result?.success) {
      showToast(result?.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ analizy.', 'warning');
      return;
    }
    setPreview(null);
    setTask({id:result.task_id,mode:'preview',active:true,status:'Przygotowanieâ€¦',progress:5});
  };

  const startClean = async () => {
    if (!preview?.id) return;
    
    // SprawdĹş czy sÄ… wybrane niebezpieczne kategorie
    const dangerousSelected = (engine?.groups || [])
      .filter(g => selected.includes(g.id) && g.dangerous)
      .map(g => g.name);
    
    let question = `UsunÄ…Ä‡ ${preview.files || 0} elementĂłw i odzyskaÄ‡ okoĹ‚o ${formatBytes(preview.bytes)}?

Zamknij przeglÄ…darki i aplikacje, ktĂłrych cache wybrano. Tej operacji nie moĹĽna cofnÄ…Ä‡.`;
    
    if (dangerousSelected.length > 0) {
      question += `

âš ď¸Ź UWAGA! Wybrano niebezpieczne kategorie:\n${dangerousSelected.join(', ')}

MoĹĽesz straciÄ‡ waĹĽne dane!`;
    }
    
    if (!window.confirm(question)) return;
    const result = await api('cleaner_clean_start', selected, preview.id, true);
    if (!result?.success) {
      showToast(result?.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ czyszczenia.', 'warning', 10000);
      return;
    }
    setTask({id:result.task_id,mode:'clean',active:true,status:'Przygotowanieâ€¦',progress:5});
  };

  const startLargeFileScan = async () => {
    const result = await api('cleaner_large_files_start', largeFileMin);
    if (!result?.success) {
      showToast(result?.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ wyszukiwania duĹĽych plikĂłw.', 'warning');
      return;
    }
    setLargeFileTask({id:result.task_id,active:true,status:'Przygotowanieâ€¦',progress:0,scanned_files:0,found_count:0,results:[]});
  };

  const abortLargeFileScan = async () => {
    if (!largeFileTask?.id) return;
    await api('cleaner_large_files_abort', largeFileTask.id);
    setLargeFileTask(current => ({...(current || {}),status:'Anulowanieâ€¦'}));
  };

  const startDuplicateScan = async () => {
    const result = await api('cleaner_duplicates_start', duplicateMin);
    if (!result?.success) {
      showToast(result?.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ wyszukiwania duplikatĂłw.', 'warning');
      return;
    }
    setDuplicateTask({id:result.task_id,active:true,status:'Grupowanie plikĂłw wedĹ‚ug rozmiaruâ€¦',stage:'sizes',progress:0,scanned_files:0,hashed_files:0,results:[]});
  };

  const scanGhosts = async () => {
    setGhostState(current => ({...current,loading:true}));
    setGhostSelected([]);
    setGhostFilter('all');
    try {
      const result = await api('ghost_scan', true);
      if (!result?.success) throw new Error(result?.error || 'Nie udaĹ‚o siÄ™ wykonaÄ‡ analizy.');
      const items = Array.isArray(result.items) ? result.items : [];
      setGhostState({loading:false,scanned:true,items,counts:result.counts || {}});
      showToast(items.length ? `Wykryto ${items.length} osieroconych elementĂłw. Nic nie usuniÄ™to.` : 'Nie wykryto ghostĂłw po programach.', items.length ? 'info' : 'success', 9000);
    } catch (error) {
      setGhostState(current => ({...current,loading:false,scanned:true,error:error?.message}));
      showToast(error?.message || 'Nie udaĹ‚o siÄ™ przeskanowaÄ‡ ghostĂłw.', 'warning');
    }
  };

  const toggleGhost = item => {
    if (safetyMode === 'safe' && item.confidence !== 'certain') return;
    setGhostSelected(current => {
      if (current.includes(item.id)) return current.filter(id => id !== item.id);
      if (current.length >= 50) {
        showToast('Jednorazowo moĹĽna usunÄ…Ä‡ maksymalnie 50 ghostĂłw.', 'warning');
        return current;
      }
      return [...current, item.id];
    });
  };

  const selectCertainGhosts = () => {
    const certain = visibleGhostItems.filter(item => item.confidence === 'certain').slice(0, 50).map(item => item.id);
    setGhostSelected(certain);
    if (visibleGhostItems.filter(item => item.confidence === 'certain').length > 50) {
      showToast('Zaznaczono pierwsze 50 pewnych wynikĂłw.', 'info');
    }
  };

  const removeGhosts = async () => {
    if (!ghostSelected.length) return;
    const question = `UsunÄ…Ä‡ ${ghostSelected.length} wybranych ghostĂłw?

SkrĂłty i manifesty trafiÄ… do Kosza. Wpisy deinstalatorĂłw otrzymajÄ… kopiÄ™ zapasowÄ….`;
    if (!window.confirm(question)) return;
    const result = await api('ghost_remove', ghostSelected, true);
    if (result?.backup_id) setGhostBackup(result.backup_id);
    const failures = (result?.results || []).filter(item => !item.success);
    showToast(result?.message || 'ZakoĹ„czono usuwanie ghostĂłw.', failures.length ? 'warning' : 'success', 12000);
    await scanGhosts();
  };

  const restoreGhostBackup = async () => {
    if (!ghostBackup || !window.confirm('PrzywrĂłciÄ‡ usuniÄ™te wpisy deinstalatorĂłw z ostatniej kopii?')) return;
    const result = await api('ghost_restore', ghostBackup, true);
    showToast(result?.message || result?.error || 'ZakoĹ„czono przywracanie.', result?.success ? 'success' : 'warning', 12000);
    if (result?.success) setGhostBackup('');
    await scanGhosts();
  };

  const abortDuplicateScan = async () => {
    if (!duplicateTask?.id) return;
    await api('cleaner_duplicates_abort', duplicateTask.id);
    setDuplicateTask(current => ({...(current || {}),status:'Anulowanieâ€¦'}));
  };

  if (loading) {
    return <div className="cleaner-section"><div className="state-center"><div className="spinner"></div><p>Uruchamianie Cleaneraâ€¦</p></div></div>;
  }

  return (
    <div className="cleaner-section">
      <div className="cleaner-header">
        <div>
          <h2>Cleaner</h2>
          <p>{engine?.available ? `Bezpieczne czyszczenie przez ${engine.engine}. Najpierw wykonaj analizÄ™.` : 'NarzÄ™dzia do porzÄ…dkowania plikĂłw i pozostaĹ‚oĹ›ci.'}</p>
        </div>
        {engine?.available && <span className="cleaner-engine-badge">{Ic.check} Silnik gotowy</span>}
      </div>

      {engine?.available ? <div className="toast toast-info">
        {Ic.info}<span>Cleaner nigdy nie wybiera haseĹ‚, cookies, historii, sesji ani kwarantanny antywirusa. Przed usuniÄ™ciem zawsze zobaczysz wynik analizy.</span>
      </div> : <div className="toast toast-warning">{Ic.warn}<span>Nie znaleziono BleachBit â€” czyszczenie cache jest niedostÄ™pne, ale ghosty, duĹĽe pliki i duplikaty nadal dziaĹ‚ajÄ….</span></div>}

      {safetyMode === 'safe' && (
        <div className="safe-mode-note">{Ic.shield}<span>Tryb bezpieczny ukrywa gĹ‚Ä™bokie czyszczenie i kategorie oznaczone jako ryzykowne. MoĹĽesz zmieniÄ‡ tryb w Ustawieniach.</span></div>
      )}

      {engine?.available && <>
      <div style={{display:'flex',gap:'8px',marginBottom:'12px',flexWrap:'wrap'}}>
        <button className="btn btn-ghost" onClick={selectRecommended} disabled={task?.active}>
          âś“ Zaznacz zalecane
        </button>
        <button className="btn btn-ghost" onClick={selectAll} disabled={task?.active}>
          Zaznacz wszystkie
        </button>
        <button className="btn btn-ghost" onClick={deselectAll} disabled={task?.active}>
          Odznacz wszystkie
        </button>
      </div>

      <div className="cleaner-grid">
        {visibleGroups.map(group => (
          <label key={group.id} className={`cleaner-card ${selected.includes(group.id) ? 'selected' : ''} ${!group.available ? 'disabled' : ''}`}>
            <input type="checkbox" checked={selected.includes(group.id)} disabled={!group.available || task?.active}
              onChange={() => changeSelection(group.id)} />
            <div className="cleaner-card-icon">{group.id === 'recycle_bin' ? Ic.trash : Ic.spark}</div>
            <div className="cleaner-card-copy">
              <div className="cleaner-card-title">
                {group.name}
                {group.recommended && <span style={{background:'rgba(16,185,129,.12)',borderColor:'rgba(16,185,129,.25)',color:'#a7f3d0'}}>ZALECANE</span>}
                {group.dangerous && <span style={{background:'rgba(244,63,94,.15)',borderColor:'rgba(244,63,94,.35)',color:'#fca5a5'}}>NIEBEZPIECZNE</span>}
              </div>
              <p>{group.available ? group.description : 'Ta kategoria nie zostaĹ‚a wykryta na tym komputerze.'}</p>
            </div>
          </label>
        ))}
      </div>

      {task?.active && (
        <div className="cleaner-progress">
          <div className="spinner" style={{width:24,height:24,borderWidth:2}}></div>
          <div><strong>{task.status}</strong><span>Czas: {task.elapsed_seconds || 0} s</span></div>
        </div>
      )}

      {task && !task.active && !task.success && (
        <div className="toast toast-warning">{Ic.warn}<span>{task.error || 'Nie udaĹ‚o siÄ™ wykonaÄ‡ operacji.'}</span></div>
      )}

      {preview && (
        <div className="cleaner-result">
          {selected.includes('recycle_bin') && (
            <div className="toast toast-warning" style={{marginBottom:'12px'}}>
              {Ic.warn}<span>Uwaga: Rozmiar plikĂłw w Koszu moĹĽe byÄ‡ zawyĹĽony. Kosz nie zajmuje tyle miejsca na dysku (Windows kompresuje).</span>
            </div>
          )}
          <div className="cleaner-result-summary">
            <div><span>Znaleziono</span><strong>{formatBytes(preview.bytes)}</strong></div>
            <div><span>ElementĂłw</span><strong>{preview.files || 0}</strong></div>
            <div><span>Czas analizy</span><strong>{preview.elapsed_seconds || 0} s</strong></div>
          </div>
          {preview.entries?.length > 0 && (
            <details className="cleaner-details">
              <summary>PokaĹĽ przykĹ‚adowe znalezione pliki ({Math.min(preview.entries.length, 80)})</summary>
              <div className="cleaner-file-list">
                {preview.entries.map((entry, index) => <div key={index}><span>{entry.path}</span><strong>{formatBytes(entry.size_bytes)}</strong></div>)}
              </div>
            </details>
          )}
        </div>
      )}

      <div className="cleaner-actions">
        <button className="btn btn-primary" onClick={startPreview} disabled={!selected.length || task?.active}>
          {Ic.search} Analizuj wybrane
        </button>
        <button className="btn btn-uninstall" onClick={startClean} disabled={!preview || task?.active}>
          {Ic.trash} WyczyĹ›Ä‡ po analizie
        </button>
      </div>
      </>}

      <section className='ghost-cleaner-panel'>
        <div className='large-files-head'>
          <div><h3>{Ic.search} Ghosty po programach</h3><p>Sprawdza deinstalatory, foldery, skrĂłty, autostart, usĹ‚ugi, zadania oraz wpisy Steam i Epic Games.</p></div>
          <div className='ghost-controls'>
            <button className='btn btn-primary' onClick={scanGhosts} disabled={ghostState.loading}>
              {ghostState.loading ? <><span className='spinner'></span> Sprawdzamâ€¦</> : <>{Ic.search} Skanuj ghosty</>}
            </button>
            {ghostState.items.length > 0 && <button className='btn btn-ghost' onClick={selectCertainGhosts} disabled={ghostState.loading}>Zaznacz pewne</button>}
          </div>
        </div>
        <div className='toast toast-info duplicate-info'>{Ic.info}<span>Skaner niczego nie zaznacza ani nie usuwa automatycznie. UsĹ‚ugi, zadania i prawdopodobne foldery sÄ… dostÄ™pne dopiero w trybie zaawansowanym.</span></div>
        {ghostState.loading && <div className='cleaner-progress'><div className='spinner'></div><div><strong>Sprawdzanie ghostĂłwâ€¦</strong><span>Programy, AppData, autostart, usĹ‚ugi, zadania, skrĂłty, Steam i Epic Games</span></div></div>}
        {ghostState.error && !ghostState.loading && <div className='toast toast-warning'>{Ic.warn}<span>{ghostState.error}</span></div>}
        {ghostState.scanned && !ghostState.loading && !ghostState.items.length && !ghostState.error && <div className='state-center compact'>{Ic.check}<h3>Nie wykryto ghostĂłw</h3><p>Nie znaleziono pewnych osieroconych elementĂłw.</p></div>}
        {ghostState.items.length > 0 && <>
          <div className='ghost-summary'>
            <span>Znaleziono <strong>{ghostState.items.length}</strong></span>
            <span>Pewne: <strong>{ghostState.items.filter(item => item.confidence === 'certain').length}</strong></span>
            <span>Wybrano: <strong>{ghostSelected.length}</strong></span>
          </div>
          <div className='ghost-filters'>
            <button className={`ghost-filter ${ghostFilter === 'all' ? 'active' : ''}`} onClick={() => setGhostFilter('all')}>Wszystkie ({ghostState.items.length})</button>
            {ghostCategories.map(([kind, meta]) => {
              const count = ghostState.items.filter(item => item.kind === kind).length;
              return <button key={kind} className={`ghost-filter ${ghostFilter === kind ? 'active' : ''}`} onClick={() => setGhostFilter(kind)}>{meta.icon}<span>{meta.label} ({count})</span></button>;
            })}
          </div>
          <div className='ghost-list'>
            {visibleGhostItems.map(item => {
              const locked = safetyMode === 'safe' && item.confidence !== 'certain';
              const meta = GHOST_KIND_META[item.kind] || {label:'PozostaĹ‚oĹ›Ä‡',icon:Ic.layers};
              return <label key={item.id} className={`ghost-row ${ghostSelected.includes(item.id) ? 'selected' : ''} ${locked ? 'locked' : ''}`}>
                <input type='checkbox' checked={ghostSelected.includes(item.id)} disabled={locked || ghostState.loading} onChange={() => toggleGhost(item)} />
                <span className='ghost-kind' title={meta.label}>{meta.icon}</span>
                <div className='ghost-copy'>
                  <strong>{item.name}</strong><span>{item.source}{item.size_bytes > 0 ? ` Â· ${formatBytes(item.size_bytes)}` : ''}</span><small>{item.details}</small>
                  <div className='ghost-badges'>
                    <span className={`confidence-badge ${item.confidence}`}>{item.confidence_label}</span>
                    {item.requires_admin && <span className='ghost-admin'>Administrator</span>}
                    {locked && <span className='ghost-locked'>Tryb zaawansowany</span>}
                  </div>
                </div>
              </label>;
            })}
          </div>
          <div className='cleaner-actions ghost-actions'>
            <button className='btn btn-uninstall' onClick={removeGhosts} disabled={!ghostSelected.length || ghostState.loading}>{Ic.trash} PrzenieĹ› / usuĹ„ wybrane ({ghostSelected.length})</button>
            <button className='btn btn-ghost' onClick={() => setGhostSelected([])} disabled={!ghostSelected.length}>Odznacz</button>
          </div>
        </>}
        {ghostBackup && <div className='ghost-undo'><span>{Ic.check} Kopia wpisĂłw rejestru zostaĹ‚a zapisana lokalnie.</span><button className='btn btn-ghost' onClick={restoreGhostBackup}>Cofnij wpisy rejestru</button></div>}
      </section>

      <section className="large-files-panel">
        <div className="large-files-head">
          <div><h3>{Ic.file} DuĹĽe pliki do sprawdzenia</h3><p>Przeszukuje foldery Pobrane, Pulpit, Dokumenty, Wideo, Obrazy i Muzyka. Niczego nie usuwa.</p></div>
          <div className="large-files-controls">
            <label>Minimum
              <select className="sel" value={largeFileMin} onChange={event => setLargeFileMin(Number(event.target.value))} disabled={largeFileTask?.active}>
                <option value={100}>100 MB</option><option value={250}>250 MB</option><option value={500}>500 MB</option>
                <option value={1024}>1 GB</option><option value={2048}>2 GB</option>
              </select>
            </label>
            {largeFileTask?.active ?
              <button className="btn btn-uninstall" onClick={abortLargeFileScan}>Anuluj</button> :
              <button className="btn btn-primary" onClick={startLargeFileScan}>{Ic.search} Wyszukaj</button>}
          </div>
        </div>
        {largeFileTask?.active && <div className="large-files-progress">
          <div className="large-files-progress-head"><strong>{largeFileTask.status}</strong><span>{largeFileTask.progress || 0}%</span></div>
          <div className="progress-track"><div style={{width:`${largeFileTask.progress || 0}%`}}></div></div>
          <div className="large-files-progress-meta">Sprawdzono {Number(largeFileTask.scanned_files || 0).toLocaleString('pl-PL')} plikĂłw Â· znaleziono {largeFileTask.found_count || 0} Â· czas {largeFileTask.elapsed_seconds || 0} s</div>
          {largeFileTask.current_path && <div className="large-files-current">{largeFileTask.current_path}</div>}
        </div>}
        {largeFileTask && !largeFileTask.active && largeFileTask.error && <div className="toast toast-warning">{Ic.warn}<span>{largeFileTask.error}</span></div>}
        {largeFileTask && !largeFileTask.active && !largeFileTask.error && (
          largeFileTask.results?.length ? <>
            <div className="large-files-summary"><strong>{largeFileTask.found_count || largeFileTask.results.length} plikĂłw</strong><span>Pokazano najwiÄ™ksze {Math.min(largeFileTask.results.length, 100)} Â· nic nie zostaĹ‚o usuniÄ™te</span></div>
            <div className="large-files-list">
              {largeFileTask.results.slice(0,100).map((file, index) => <div className="large-file-row" key={`${file.path}-${index}`}>
                <span className="large-file-icon">{Ic.file}</span><div><strong>{file.name}</strong><span>{file.path}</span></div><b>{formatBytes(file.size_bytes)}</b>
              </div>)}
            </div>
          </> : <div className="state-center compact">{Ic.check}<h3>Nie znaleziono duĹĽych plikĂłw</h3><p>W folderach uĹĽytkownika nie ma plikĂłw przekraczajÄ…cych wybrany rozmiar.</p></div>
        )}
      </section>

      <section className="duplicate-files-panel">
        <div className="large-files-head">
          <div><h3>{Ic.layers} DokĹ‚adne duplikaty plikĂłw</h3><p>Najpierw grupuje po rozmiarze, a nastÄ™pnie porĂłwnuje peĹ‚nÄ… zawartoĹ›Ä‡ SHA-256. Niczego nie usuwa.</p></div>
          <div className="large-files-controls">
            <label>Minimum
              <select className="sel" value={duplicateMin} onChange={event => setDuplicateMin(Number(event.target.value))} disabled={duplicateTask?.active}>
                <option value={1}>1 MB</option><option value={10}>10 MB</option><option value={50}>50 MB</option>
                <option value={100}>100 MB</option><option value={500}>500 MB</option>
              </select>
            </label>
            {duplicateTask?.active ?
              <button className="btn btn-uninstall" onClick={abortDuplicateScan}>Anuluj</button> :
              <button className="btn btn-primary" onClick={startDuplicateScan}>{Ic.search} Szukaj duplikatĂłw</button>}
          </div>
        </div>
        <div className="toast toast-info duplicate-info">{Ic.info}<span>Identyczny hash oznacza identycznÄ… zawartoĹ›Ä‡. Wynik nie wybiera automatycznie, ktĂłrÄ… kopiÄ™ zachowaÄ‡.</span></div>
        {duplicateTask?.active && <div className="large-files-progress">
          <div className="large-files-progress-head"><strong>{duplicateTask.status}</strong><span>{duplicateTask.progress || 0}%</span></div>
          <div className="progress-track"><div style={{width:`${duplicateTask.progress || 0}%`}}></div></div>
          <div className="large-files-progress-meta">Sprawdzono {Number(duplicateTask.scanned_files || 0).toLocaleString('pl-PL')} Â· zahashowano {Number(duplicateTask.hashed_files || 0).toLocaleString('pl-PL')} z {Number(duplicateTask.candidate_files || 0).toLocaleString('pl-PL')} kandydatĂłw Â· czas {duplicateTask.elapsed_seconds || 0} s</div>
          {duplicateTask.current_path && <div className="large-files-current">{duplicateTask.current_path}</div>}
        </div>}
        {duplicateTask && !duplicateTask.active && duplicateTask.error && <div className="toast toast-warning">{Ic.warn}<span>{duplicateTask.error}</span></div>}
        {duplicateTask && !duplicateTask.active && !duplicateTask.error && !duplicateTask.cancelled && (
          duplicateTask.results?.length ? <>
            <div className="large-files-summary"><strong>{duplicateTask.groups_count} grup Â· {duplicateTask.duplicate_files} dodatkowych kopii</strong><span>PowtarzajÄ…ce siÄ™ dane: okoĹ‚o {formatBytes(duplicateTask.wasted_bytes)}</span></div>
            <div className="duplicate-groups-list">
              {duplicateTask.results.map((group, groupIndex) => <details className="duplicate-group" key={`${group.hash}-${groupIndex}`}>
                <summary><span>{group.copies} identyczne pliki Â· {formatBytes(group.size_bytes)} kaĹĽdy</span><strong>{formatBytes(group.duplicate_bytes)} powtĂłrzeĹ„</strong></summary>
                <div>{group.files.map((path, pathIndex) => <div className="duplicate-path" key={`${path}-${pathIndex}`}>{Ic.file}<span>{path}</span></div>)}</div>
              </details>)}
            </div>
          </> : <div className="state-center compact">{Ic.check}<h3>Nie znaleziono dokĹ‚adnych duplikatĂłw</h3><p>W sprawdzonych folderach nie ma identycznych plikĂłw powyĹĽej wybranego progu.</p></div>
        )}
      </section>
    </div>
  );
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Main App
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const HARDWARE_SENSOR_META = {
  Temperature:{label:'Temperatura',unit:'Â°C',digits:1},
  Load:{label:'ObciÄ…ĹĽenie',unit:'%',digits:1},
  Control:{label:'Sterowanie',unit:'%',digits:1},
  Level:{label:'Poziom',unit:'%',digits:1},
  Humidity:{label:'WilgotnoĹ›Ä‡',unit:'%',digits:1},
  Clock:{label:'Taktowanie',unit:'MHz',digits:0},
  Fan:{label:'Wentylator',unit:'RPM',digits:0},
  Power:{label:'Moc',unit:'W',digits:1},
  Voltage:{label:'NapiÄ™cie',unit:'V',digits:2},
  Current:{label:'NatÄ™ĹĽenie',unit:'A',digits:2},
  Data:{label:'Dane',unit:'GB',digits:2},
  SmallData:{label:'PamiÄ™Ä‡',unit:'MB',digits:0},
  Throughput:{label:'Transfer',unit:'B/s',digits:0},
  Energy:{label:'Energia',unit:'mWh',digits:0},
  Frequency:{label:'CzÄ™stotliwoĹ›Ä‡',unit:'Hz',digits:0},
};

const HARDWARE_TYPE_LABELS = {
  Cpu:'Procesor',GpuNvidia:'Karta graficzna',GpuAmd:'Karta graficzna',GpuIntel:'Karta graficzna',
  Memory:'PamiÄ™Ä‡',Storage:'Dysk',Motherboard:'PĹ‚yta gĹ‚Ăłwna',Controller:'Kontroler',
  Battery:'Bateria',Psu:'Zasilacz',PowerMonitor:'Pomiar zasilania'
};

function hardwareDeviceIcon(type) {
  if (/^Gpu/.test(type)) return Ic.gpu;
  if (type === 'Cpu') return Ic.cpu;
  if (type === 'Memory') return Ic.memory;
  if (type === 'Storage') return Ic.hdd;
  if (type === 'Motherboard') return Ic.chip;
  return Ic.plug;
}
function formatHardwareBytes(bytes) {
  const value = Number(bytes);
  if (!Number.isFinite(value) || value <= 0) return 'â€”';
  const units = ['B','KB','MB','GB','TB','PB'];
  const unitIndex = Math.min(Math.floor(Math.log(value) / Math.log(1024)), units.length - 1);
  const scaled = value / (1024 ** unitIndex);
  return `${scaled.toFixed(unitIndex === 0 ? 0 : scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2)} ${units[unitIndex]}`;
}

function formatHardwareValue(sensor) {
  const meta = HARDWARE_SENSOR_META[sensor.type] || {unit:'',digits:1};
  const value = Number(sensor.value);
  if (!Number.isFinite(value)) return 'â€”';
  if (sensor.type === 'Throughput') {
    if (value >= 1024 ** 3) return `${(value / 1024 ** 3).toFixed(1)} GB/s`;
    if (value >= 1024 ** 2) return `${(value / 1024 ** 2).toFixed(1)} MB/s`;
    if (value >= 1024) return `${(value / 1024).toFixed(1)} KB/s`;
  }
  return `${value.toFixed(meta.digits)} ${meta.unit}`.trim();
}

function hardwareTemperatureClass(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '';
  if (number >= 85) return 'hot';
  if (number >= 70) return 'warm';
  return 'cool';
}

class HardwareMonitorErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {hasError:false};
  }
  static getDerivedStateFromError(error) {
    return {hasError:true,message:error?.message || String(error)};
  }
  componentDidCatch(error, info) {
    console.error('BĹ‚Ä…d widoku Monitoring:', error, info);
    api('report_frontend_error', error?.message || String(error), error?.stack || '', info?.componentStack || '').catch(() => {});
  }
  render() {
    if (this.state.hasError) {
      return <div className="state-center hardware-monitor-fallback">
        {Ic.warn}
        <h3>Nie udaĹ‚o siÄ™ wyĹ›wietliÄ‡ monitoringu</h3>
        <p>Widok zostaĹ‚ bezpiecznie zatrzymany. Dane komputera nie zostaĹ‚y zmienione.</p>
        {this.state.message && <small className="hardware-error-code">BĹ‚Ä…d: {this.state.message}</small>}
        <button className="btn btn-primary" onClick={() => window.location.reload()}>{Ic.refresh} OdĹ›wieĹĽ aplikacjÄ™</button>
      </div>;
    }
    return this.props.children;
  }
}

function HardwareMonitorSection({ showToast, isActive }) {
  const [state, setState] = useState({loading:true,data:null,error:null});
  const [smartState, setSmartState] = useState({loading:true,data:null,error:null});
  const [expanded, setExpanded] = useState(() => new Set());
  const requestRef = useRef(false);
  const smartRequestRef = useRef(false);

  const loadSensors = useCallback(async (force=false) => {
    if (requestRef.current) return;
    requestRef.current = true;
    try {
      const result = await api('hardware_monitor_data', force);
      if (result?.success) setState({loading:false,data:result,error:null});
      else setState(current => ({loading:false,data:current.data,error:result?.error || 'Nie udaĹ‚o siÄ™ odczytaÄ‡ czujnikĂłw.'}));
    } catch (error) {
      setState(current => ({loading:false,data:current.data,error:error?.message || 'Nie udaĹ‚o siÄ™ odczytaÄ‡ czujnikĂłw.'}));
    } finally {
      requestRef.current = false;
    }
  }, []);

  const loadSmartDisks = useCallback(async (force=false) => {
    if (smartRequestRef.current) return;
    smartRequestRef.current = true;
    try {
      const result = await api('smart_disk_data', force);
      setSmartState({
        loading:false,
        data:result || null,
        error:result?.success ? null : (result?.error || 'Nie udaĹ‚o siÄ™ odczytaÄ‡ kondycji dyskĂłw.')
      });
    } catch (error) {
      setSmartState(current => ({loading:false,data:current.data,error:error?.message || 'Nie udaĹ‚o siÄ™ odczytaÄ‡ kondycji dyskĂłw.'}));
    } finally {
      smartRequestRef.current = false;
    }
  }, []);

  useEffect(() => {
    if (!isActive) return undefined;
    loadSensors();
    const timer = setInterval(() => loadSensors(), 2000);
    return () => clearInterval(timer);
  }, [isActive, loadSensors]);

  useEffect(() => {
    if (!isActive) return undefined;
    loadSmartDisks();
    const timer = setInterval(() => loadSmartDisks(), 60000);
    return () => clearInterval(timer);
  }, [isActive, loadSmartDisks]);

  const restartMonitor = async () => {
    setState(current => ({...current,loading:true,error:null}));
    setSmartState(current => ({...current,loading:true,error:null}));
    loadSmartDisks(true);
    try {
      const result = await api('hardware_monitor_restart');
      if (result?.success) {
        setState({loading:false,data:result,error:null});
        showToast('Monitoring podzespoĹ‚Ăłw zostaĹ‚ odĹ›wieĹĽony.', 'success');
      } else {
        setState(current => ({...current,loading:false,error:result?.error || 'Nie udaĹ‚o siÄ™ uruchomiÄ‡ monitoringu.'}));
      }
    } catch (error) {
      setState(current => ({...current,loading:false,error:error?.message || 'Nie udaĹ‚o siÄ™ uruchomiÄ‡ monitoringu.'}));
    }
  };

  const restartAsAdmin = async () => {
    if (!window.confirm('UruchomiÄ‡ aplikacjÄ™ ponownie jako administrator? MoĹĽe to udostÄ™pniÄ‡ dodatkowe temperatury i czujniki pĹ‚yty gĹ‚Ăłwnej.')) return;
    const result = await api('restart_as_admin', true);
    if (!result?.success) showToast(result?.message || 'Nie udaĹ‚o siÄ™ uruchomiÄ‡ aplikacji jako administrator.', 'warning', 10000);
  };

  const openGSmartControl = async () => {
    const result = await api('open_gsmartcontrol');
    if (!result?.success) showToast(result?.message || 'Nie udaĹ‚o siÄ™ otworzyÄ‡ GSmartControl.', 'warning', 9000);
  };

  const hardware = (state.data?.hardware || []).map(device => ({
    ...device,
    sensors:(device.sensors || []).filter(sensor => HARDWARE_SENSOR_META[sensor.type])
      .sort((a,b) => {
        const important = sensor => /total|package|core$|memory$/i.test(sensor.name || '') ? -10 : 0;
        const order = {Temperature:0,Load:1,Power:2,Fan:3,Control:4,Clock:5,Data:6,SmallData:7,Voltage:8,Throughput:9};
        return important(a) - important(b) + (order[a.type] ?? 20) - (order[b.type] ?? 20);
      })
  })).filter(device => device.sensors.length && device.type !== 'Network');

  const findDevice = predicate => hardware.find(predicate);
  const findSensor = (device, type, namePattern) => device?.sensors.find(sensor => sensor.type === type && (!namePattern || namePattern.test(sensor.name || '')))
    || device?.sensors.find(sensor => sensor.type === type);
  const cpu = findDevice(device => device.type === 'Cpu');
  const gpu = findDevice(device => /^Gpu/.test(device.type));
  const memory = hardware.find(device => device.type === 'Memory' && /total/i.test(device.name)) || findDevice(device => device.type === 'Memory');
  const dashboardCards = [
    {key:'cpu',icon:Ic.cpu,label:'Procesor',device:cpu,temperature:findSensor(cpu,'Temperature',/package|core/i),load:findSensor(cpu,'Load',/total/i),accent:'cyan'},
    {key:'gpu',icon:Ic.gpu,label:'Karta graficzna',device:gpu,temperature:findSensor(gpu,'Temperature',/core/i),load:findSensor(gpu,'Load',/core/i),accent:'violet'},
    {key:'ram',icon:Ic.memory,label:'PamiÄ™Ä‡ RAM',device:memory,temperature:null,load:findSensor(memory,'Load',/memory/i),accent:'emerald'},
  ];

  const toggleExpanded = id => setExpanded(current => {
    const next = new Set(current);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  return (
    <div className="hardware-monitor-page">
      <div className="hardware-monitor-hero">
        <div className="hardware-monitor-hero-icon">{Ic.thermometer}</div>
        <div className="hardware-monitor-hero-copy">
          <span className="home-eyebrow">Libre Hardware Monitor {state.data?.version || '0.9.6'}</span>
          <h2>Temperatury i obciÄ…ĹĽenie podzespoĹ‚Ăłw</h2>
          <p>Odczyt lokalny z czujnikĂłw komputera, automatycznie odĹ›wieĹĽany co 2 sekundy.</p>
        </div>
        <div className="hardware-monitor-actions">
          <span className={`live-badge ${state.error ? 'error' : 'active'}`}><i></i>{state.error ? 'Problem z odczytem' : 'Na ĹĽywo'}</span>
          <button className="btn btn-ghost" onClick={restartMonitor} disabled={state.loading}>{Ic.refresh} OdĹ›wieĹĽ</button>
        </div>
      </div>

      {!state.data?.admin && (
        <div className="hardware-admin-note">
          {Ic.info}<div><strong>Tryb standardowy</strong><span>NiektĂłre temperatury procesora i pĹ‚yty gĹ‚Ăłwnej mogÄ… wymagaÄ‡ uprawnieĹ„ administratora.</span></div>
          <button className="btn btn-ghost" onClick={restartAsAdmin}>Uruchom jako administrator</button>
        </div>
      )}

      {state.error && <div className="toast toast-warning hardware-monitor-error">{Ic.warn}<span>{state.error}</span></div>}

      {state.loading && !state.data ? (
        <div className="state-center"><div className="spinner"></div><h3>Uruchamianie czujnikĂłwâ€¦</h3><p>Pierwszy odczyt moĹĽe potrwaÄ‡ kilka sekund.</p></div>
      ) : (
        <>
          <div className="hardware-dashboard-head">
            <div><span className="home-eyebrow">PodglÄ…d wydajnoĹ›ci</span><h3>NajwaĹĽniejsze parametry</h3></div>
            <small>WartoĹ›ci zmieniajÄ… siÄ™ automatycznie</small>
          </div>
          <div className="hardware-performance-grid">
            {dashboardCards.map(item => {
              const loadValue = Math.max(0, Math.min(100, Number(item.load?.value) || 0));
              const tempValue = Number(item.temperature?.value);
              const level = Number.isFinite(tempValue) && tempValue >= 85 ? 'hot' : Number.isFinite(tempValue) && tempValue >= 70 ? 'warm' : loadValue >= 90 ? 'busy' : 'normal';
              return <section className={`hardware-performance-card ${item.accent} ${level}`} key={item.key}>
                <div className="hardware-performance-top">
                  <span className="hardware-performance-icon">{item.icon}</span>
                  <div><span>{item.label}</span><h3>{item.device?.name || 'Nie wykryto'}</h3></div>
                  <span className="hardware-health-dot" title={level === 'normal' ? 'W normie' : 'PodwyĹĽszona wartoĹ›Ä‡'}></span>
                </div>
                <div className="hardware-performance-values">
                  <div><span>ObciÄ…ĹĽenie</span><strong>{item.load ? formatHardwareValue(item.load) : 'â€”'}</strong></div>
                  <div><span>{item.temperature ? 'Temperatura' : 'Stan'}</span><strong className={item.temperature ? hardwareTemperatureClass(item.temperature.value) : ''}>{item.temperature ? formatHardwareValue(item.temperature) : item.device ? 'Aktywna' : 'â€”'}</strong></div>
                </div>
                <div className="hardware-load-track" aria-label={`ObciÄ…ĹĽenie ${loadValue.toFixed(0)}%`}>
                  <span style={{width:`${loadValue}%`}}></span>
                </div>
                <div className="hardware-performance-foot"><span>0%</span><span>{loadValue < 60 ? 'Niskie uĹĽycie' : loadValue < 85 ? 'Ĺšrednie uĹĽycie' : 'Wysokie uĹĽycie'}</span><span>100%</span></div>
              </section>;
            })}
          </div>

          <div className="hardware-devices-head">
            <div><h3>Wszystkie podzespoĹ‚y</h3><p>{hardware.length} urzÄ…dzeĹ„ z aktywnymi czujnikami</p></div>
            {state.data?.timestamp && <span>Ostatni odczyt: {new Date(state.data.timestamp).toLocaleTimeString('pl-PL')}</span>}
          </div>

          {hardware.length ? <div className="hardware-device-grid">
            {hardware.map(device => {
              const shown = expanded.has(device.id) ? device.sensors : device.sensors.slice(0, 8);
              return <section className="hardware-device-card" key={device.id}>
                <div className="hardware-device-head">
                  <div className="hardware-device-symbol">{hardwareDeviceIcon(device.type)}</div>
                  <div><span>{HARDWARE_TYPE_LABELS[device.type] || device.type}</span><h3>{device.name}</h3></div>
                  <span className="sensor-count">{device.sensors.length} czujnikĂłw</span>
                </div>
                <div className="hardware-sensor-list">
                  {shown.map((sensor, sensorIndex) => <div className="hardware-sensor-row" key={`${sensor.id}-${sensorIndex}`}>
                    <div><span>{sensor.name}</span><small>{HARDWARE_SENSOR_META[sensor.type]?.label || sensor.type}</small></div>
                    <strong className={sensor.type === 'Temperature' ? hardwareTemperatureClass(sensor.value) : ''}>{formatHardwareValue(sensor)}</strong>
                  </div>)}
                </div>
                {device.sensors.length > 8 && <button className="hardware-expand-btn" onClick={() => toggleExpanded(device.id)}>
                  {expanded.has(device.id) ? 'PokaĹĽ mniej' : `PokaĹĽ ukryte (${device.sensors.length})`}
                </button>}
              </section>;
            })}
          </div> : <div className="state-center compact">{Ic.warn}<h3>Nie znaleziono aktywnych czujnikĂłw</h3><p>SprĂłbuj uruchomiÄ‡ aplikacjÄ™ jako administrator.</p></div>}
        </>
      )}

      <section className="smart-disk-section">
        <div className="smart-disk-heading">
          <div>
            <span className="home-eyebrow">GSmartControl Â· smartctl {smartState.data?.version || '7.4'}</span>
            <h3>Kondycja dyskĂłw S.M.A.R.T.</h3>
            <p>Stan noĹ›nikĂłw, temperatura, zuĹĽycie pamiÄ™ci i waĹĽne ostrzeĹĽenia.</p>
          </div>
          <div className="smart-disk-actions">
            <button className="btn btn-ghost" onClick={() => loadSmartDisks(true)} disabled={smartState.loading}>{Ic.refresh} SprawdĹş ponownie</button>
            {smartState.data?.gsmartcontrol_available && <button className="btn btn-ghost" onClick={openGSmartControl}>{Ic.settings} Zaawansowana diagnostyka</button>}
          </div>
        </div>

        {smartState.loading && !smartState.data ? (
          <div className="state-center compact"><div className="spinner"></div><h3>Sprawdzanie dyskĂłwâ€¦</h3><p>Odczyt S.M.A.R.T. moĹĽe potrwaÄ‡ kilka sekund.</p></div>
        ) : smartState.error ? (
          <div className="toast toast-warning hardware-monitor-error">{Ic.warn}<span>{smartState.error}</span></div>
        ) : (smartState.data?.disks || []).length ? (
          <div className="smart-disk-grid">
            {smartState.data.disks.map(disk => {
              const life = Number(disk.remaining_life_percent);
              const hasLife = Number.isFinite(life);
              const temperature = Number(disk.temperature_c);
              const issues = Array.isArray(disk.issues) ? disk.issues : [];
              return <article className={`smart-disk-card ${disk.health_status || 'unknown'}`} key={disk.id}>
                <div className="smart-disk-card-head">
                  <span className="smart-disk-icon">{Ic.hdd}</span>
                  <div><span>{disk.protocol || 'Dysk'}</span><h4 title={disk.name}>{disk.name}</h4></div>
                  <span className={`smart-health-badge ${disk.health_status || 'unknown'}`}>{disk.health_label || 'Brak oceny'}</span>
                </div>
                <div className="smart-disk-metrics">
                  <div><span>Temperatura</span><strong className={Number.isFinite(temperature) ? hardwareTemperatureClass(temperature) : ''}>{Number.isFinite(temperature) ? `${temperature} Â°C` : 'â€”'}</strong></div>
                  <div><span>PozostaĹ‚a ĹĽywotnoĹ›Ä‡</span><strong>{hasLife ? `${life}%` : disk.smart_passed === true ? 'OK' : 'â€”'}</strong></div>
                  <div><span>Czas pracy</span><strong>{Number.isFinite(Number(disk.power_on_hours)) ? `${Number(disk.power_on_hours).toLocaleString('pl-PL')} h` : 'â€”'}</strong></div>
                  <div><span>PojemnoĹ›Ä‡</span><strong>{Number(disk.capacity_bytes) > 0 ? formatHardwareBytes(disk.capacity_bytes) : 'â€”'}</strong></div>
                </div>
                {hasLife && <div className="smart-life-track" aria-label={`PozostaĹ‚a ĹĽywotnoĹ›Ä‡ ${life}%`}><span style={{width:`${life}%`}}></span></div>}
                {issues.length ? <div className="smart-issue-list">{issues.map((issue,index) => <div className={issue.level || 'warning'} key={`${disk.id}-${index}`}>{issue.level === 'critical' ? Ic.warn : Ic.info}<span>{issue.text}</span></div>)}</div>
                  : <div className="smart-disk-ok">{Ic.check}<span>Nie wykryto istotnych ostrzeĹĽeĹ„ S.M.A.R.T.</span></div>}
              </article>;
            })}
          </div>
        ) : <div className="state-center compact">{Ic.hdd}<h3>Nie wykryto dostÄ™pnych danych S.M.A.R.T.</h3><p>NiektĂłre kontrolery USB lub RAID wymagajÄ… uruchomienia jako administrator.</p></div>}

        {!!smartState.data?.unavailable?.length && <div className="smart-unavailable-note">{Ic.info}<span>{smartState.data.unavailable.length} urzÄ…dzenie(a) nie udostÄ™pniĹ‚y danych. Uruchomienie jako administrator moĹĽe pomĂłc.</span></div>}
      </section>
    </div>
  );
}
function App() {
  const [toast,      setToast]      = useState(null);
  const [folders,    setFolders]    = useState([]);
  const [activeTab,  setActiveTab]  = useState('home');
  const [mountedTabs, setMountedTabs] = useState(() => new Set(['home']));
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [autoScanning, setAutoScanning] = useState(false);
  const aiChatRef = useRef(null);
  const toastTimerRef = useRef(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountData, setAccountData] = useState(null);
  const [aiConsentOpen, setAiConsentOpen] = useState(false);
  const pendingAIAction = useRef(null);
  const [updateInfo, setUpdateInfo] = useState(null);
  const [updateDownload, setUpdateDownload] = useState(null);
  const [updateNotificationShown, setUpdateNotificationShown] = useState(false);
  const [safetyMode, setSafetyMode] = useState('safe');

  // CiÄ™ĹĽsze moduĹ‚y uruchamiaj dopiero przy pierwszym otwarciu. Raz otwarty
  // moduĹ‚ pozostaje zamontowany, wiÄ™c zachowuje wyniki i trwajÄ…ce zadania.
  useEffect(() => {
    setMountedTabs(current => {
      if (current.has(activeTab)) return current;
      const next = new Set(current);
      next.add(activeTab);
      return next;
    });
  }, [activeTab]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeTab]);

  const isTabMounted = tabId => mountedTabs.has(tabId);
  
  const showToast = useCallback((msg, type='info', dur=7000) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({msg,type});
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, dur);
  }, []);

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  useEffect(() => {
    api('get_ui_preferences').then(preferences => {
      setSafetyMode(preferences?.safety_mode === 'advanced' ? 'advanced' : 'safe');
    }).catch(() => setSafetyMode('safe'));
  }, []);

  const changeSafetyMode = async mode => {
    if (mode === safetyMode) return;
    if (mode === 'advanced' && !window.confirm(
      'Tryb zaawansowany pokaĹĽe trwaĹ‚e usuwanie, gĹ‚Ä™bokie czyszczenie i bardziej ryzykowne zmiany systemu.\\n\\nWĹ‚Ä…czaj je tylko wtedy, gdy rozumiesz skutki. KontynuowaÄ‡?'

    )) return;
    const result = await api('save_ui_preferences', {safety_mode: mode});
    if (result?.success) {
      setSafetyMode(mode);
      showToast(mode === 'safe' ? 'WĹ‚Ä…czono tryb bezpieczny.' : 'WĹ‚Ä…czono tryb zaawansowany.', mode === 'safe' ? 'success' : 'warning');
    } else {
      showToast('Nie udaĹ‚o siÄ™ zapisaÄ‡ trybu bezpieczeĹ„stwa.', 'warning');
    }
  };

  // SprawdĹş aktualizacje przy starcie aplikacji
  useEffect(() => {
    if (!RELEASE_UPDATES_ENABLED) return undefined;
    const checkUpdates = async () => {
      try {
        const result = await api('check_for_updates');
        if (result.update_available) {
          setUpdateInfo(result);
          setUpdateNotificationShown(true);
        }
      } catch (err) {
        console.error('BĹ‚Ä…d sprawdzania aktualizacji:', err);
      }
    };
    
    // SprawdĹş po 3 sekundach od uruchomienia
    const timer = setTimeout(checkUpdates, 3000);
    return () => clearTimeout(timer);
  }, []);

  const startUpdateDownload = async () => {
    if (!updateInfo?.download_url) return;
    const started = await api('download_update_start', updateInfo.download_url, updateInfo.sha256 || '', true);
    if (!started?.success) {
      showToast(started?.error || 'Nie udaĹ‚o siÄ™ rozpoczÄ…Ä‡ pobierania.', 'warning', 12000);
      return;
    }
    setUpdateDownload({active:true,progress:0,status:'ĹÄ…czenie z serweremâ€¦',downloaded_bytes:0,total_bytes:0});
    try {
      while (true) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const current = await api('download_update_progress');
        setUpdateDownload(current);
        if (!current.active) {
          showToast(current.ready ? 'Aktualizacja zostaĹ‚a pobrana i zweryfikowana. Kliknij â€žZainstaluj terazâ€ť.' : current.error || 'Pobieranie nie powiodĹ‚o siÄ™.', current.ready ? 'success' : 'warning', 12000);
          break;
        }
      }
    } catch (err) {
      setUpdateDownload(current => ({...(current || {}),active:false,error:err.message || 'Utracono stan pobierania.'}));
      showToast(err.message || 'Utracono stan pobierania.', 'warning');
    }
  };

  const abortUpdateDownload = async () => {
    await api('download_update_abort');
    setUpdateDownload(current => ({...(current || {}),status:'Anulowanieâ€¦'}));
  };

  const installDownloadedUpdate = async () => {
    if (!updateDownload?.ready || !updateDownload?.verified_path) return;
    if (!window.confirm(`ZainstalowaÄ‡ wersjÄ™ ${updateInfo?.latest_version || ''}?

Aplikacja zostanie zamkniÄ™ta, a Windows uruchomi zweryfikowany instalator.`)) return;
    const result = await api('install_update', updateDownload.verified_path);
    if (!result?.success) showToast(result?.error || 'Nie udaĹ‚o siÄ™ uruchomiÄ‡ instalatora.', 'warning', 12000);
  };

  const startAIAutoScan = async () => {
    if (autoScanning) return;
    
    setAutoScanning(true);
    setAiChatOpen(true);
    
    // Wykryj co skanowaÄ‡ na podstawie aktualnej zakĹ‚adki
    let scanMessage = '';
    let scanData = {};
    
    if (activeTab === 'drives') {
      scanMessage = 'đź¤– AI skanuje dyski... To moĹĽe potrwaÄ‡ 30-60 sekund.';
      scanData = { type: 'drives', folders };
    } else if (activeTab === 'autostart') {
      scanMessage = 'đź¤– AI analizuje programy w autostarcie...';
      scanData = { type: 'autostart' };
    } else if (activeTab === 'cleaner') {
      scanMessage = 'đź¤– AI analizuje Cleaner...';
      scanData = { type: 'cleaner' };
    } else {
      scanMessage = `đź¤– AI analizuje zakĹ‚adkÄ™ ${activeTab}...`;
      scanData = { type: activeTab };
    }
    
    showToast(scanMessage, 'info', 60000);
    
    try {
      const result = await api('ai_auto_scan_tab', activeTab, JSON.stringify(scanData));
      
      // PrzekaĹĽ wynik do chatu AI
      if (aiChatRef.current) {
        aiChatRef.current.addScanResult(result);
      }
      
      showToast('âś… AI Auto-Scan zakoĹ„czony! Zobacz rekomendacje w chacie.', 'success');
    } catch (err) {
      showToast('âťŚ BĹ‚Ä…d podczas AI Auto-Scan: ' + (err.message || 'nieznany bĹ‚Ä…d'), 'warning');
    } finally {
      setAutoScanning(false);
    }
  };

  const runAIAction = async (action) => {
    if (!action) return;
    if (action.type === 'chat') setAiChatOpen(true);
    if (action.type === 'folder-inline') {
      try {
        const result = await api('ask_ai_folder_card', action.folder.path, JSON.stringify(folders));
        action.onResult?.(result);
      } catch {
        action.onResult?.({success:false, comment:'BĹ‚Ä…d poĹ‚Ä…czenia z AI.'});
      }
    }
    if (action.type === 'auto-scan') startAIAutoScan();
  };

  const requestAIUse = async (action) => {
    console.log('requestAIUse called with:', action);
    try {
      let consent = await api('get_ai_consent');
      console.log('AI consent:', consent);
      // Jednorazowa migracja starego wyboru z pamiÄ™ci okna do ustawieĹ„ aplikacji.
      if (!consent?.accepted && window.localStorage.getItem('smart-assistant-ai-consent') === 'yes') {
        await api('set_ai_consent', true);
        window.localStorage.removeItem('smart-assistant-ai-consent');
        consent = {accepted:true};
      }
      if (consent?.accepted) {
        const readiness = await api('prepare_ai');
        if (!readiness?.success) {
          setSettingsOpen(true);
          showToast(readiness?.message || 'Wybrany tryb AI nie jest gotowy.', 'warning', 10000);
          action.onResult?.({success:false, comment:readiness?.message});
          return;
        }
        runAIAction(action);
        return;
      }
      pendingAIAction.current = action;
      setAiConsentOpen(true);
    } catch {
      setSettingsOpen(true);
      showToast('Nie udaĹ‚o siÄ™ przygotowaÄ‡ AI. SprawdĹş ustawienia.', 'warning', 10000);
      action.onResult?.({success:false, comment:'Nie udaĹ‚o siÄ™ przygotowaÄ‡ AI.'});
    }
  };

  const confirmAIConsent = async () => {
    const action = pendingAIAction.current;
    pendingAIAction.current = null;
    setAiConsentOpen(false);
    const saved = await api('set_ai_consent', true);
    if (!saved?.success) {
      showToast('Nie udaĹ‚o siÄ™ zapisaÄ‡ wyboru AI.', 'warning', 10000);
      action?.onResult?.({success:false, comment:'Nie udaĹ‚o siÄ™ zapisaÄ‡ ustawienia AI.'});
      return;
    }
    window.localStorage.removeItem('smart-assistant-ai-consent');
    const readiness = await api('prepare_ai');
    if (!readiness?.success) {
      setSettingsOpen(true);
      showToast(readiness?.message || 'Wybrany tryb AI nie jest gotowy.', 'warning', 10000);
      action?.onResult?.({success:false, comment:readiness?.message});
      return;
    }
    showToast(`âś… ${readiness.message}`, 'success');
    runAIAction(action);
  };

  const cancelAIConsent = () => {
    pendingAIAction.current?.onResult?.({success:false, comment:'Analiza AI zostaĹ‚a anulowana.'});
    pendingAIAction.current = null;
    setAiConsentOpen(false);
  };

  const handleAskAI = (folder, onResult) => requestAIUse({type:'folder-inline', folder, onResult});

  const handleAIAutoScan = () => requestAIUse({type:'auto-scan'});

  const navigationGroups = [
    {id:'home', label:'GĹ‚Ăłwna', description:'Podsumowanie komputera', icon:Ic.home, defaultTab:'home',
      tabs:[{id:'home',label:'Pulpit',icon:Ic.home}]},
    {id:'storage', label:'Dyski i porzÄ…dki', description:'Miejsce, pliki i Cleaner', icon:Ic.disc, defaultTab:'drives',
      tabs:[{id:'drives',label:'Analiza dyskĂłw',icon:Ic.disc},{id:'cleaner',label:'Cleaner i pliki',icon:Ic.trash}]},
    {id:'security', label:'BezpieczeĹ„stwo', description:'Skaner, kwarantanna, historia', icon:Ic.shield, defaultTab:'security',
      tabs:[{id:'security',label:'Skaner',icon:Ic.shield},{id:'quarantine',label:'Kwarantanna',icon:Ic.box},{id:'history',label:'Historia',icon:Ic.layers}]},
    {id:'system', label:'System', description:'Start, zasilanie i sterowniki', icon:Ic.settings, defaultTab:'autostart',
      tabs:[{id:'autostart',label:'Autostart',icon:Ic.spark},{id:'processes',label:'Aplikacje w tle',icon:Ic.layers},{id:'shutdown',label:'WyĹ‚Ä…czanie',icon:Ic.power},{id:'optimize',label:'Optymalizacja',icon:Ic.spark},{id:'drivers',label:'Sterowniki',icon:Ic.settings},{id:'hardware',label:'Monitoring',icon:Ic.thermometer}]},
    {id:'apps', label:'Programy', description:'Polecane aplikacje', icon:Ic.box, defaultTab:'apps',
      tabs:[{id:'apps',label:'Polecane programy',icon:Ic.box}]},
  ];
  const activeNavigation = navigationGroups.find(group => group.tabs.some(tab => tab.id === activeTab)) || navigationGroups[0];

  return (
    <div className="shell">

      {aiChatOpen && <AIChatPanel 
        ref={aiChatRef} 
        folders={folders} 
        showToast={showToast}
        activeTab={activeTab}
      />}

      {aiConsentOpen && <AIConsentModal onConfirm={confirmAIConsent} onCancel={cancelAIConsent} />}

      {accountOpen && (
        <AccountModal 
          onClose={() => setAccountOpen(false)}
          showToast={showToast}
          accountData={accountData}
          setAccountData={setAccountData}
        />
      )}

      {settingsOpen && (
        <SettingsModal 
          onClose={() => setSettingsOpen(false)}
          showToast={showToast}
          onUpdateFound={result => { setUpdateInfo(result); setUpdateNotificationShown(true); }}
          safetyMode={safetyMode}
          onSafetyModeChange={changeSafetyMode}
        />
      )}

      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">{Ic.spark}</div>
          <div className="brand-text">
            <div className="brand-name-row">
              <h1>Smart Assistant</h1>
              <span className="brand-edition">MACIEK</span>
              <span style={{fontSize:'.66rem',color:'var(--t3)',fontWeight:700}}>v{APP_VERSION}</span>
            </div>
            <span className="brand-subtitle">Centrum bezpieczeĹ„stwa i porzÄ…dkĂłw Windows</span>
          </div>
        </div>
        <div className="nav-right">
          <button 
            className="btn btn-ghost" 
            onClick={() => aiChatOpen ? setAiChatOpen(false) : requestAIUse({type:'chat'})}
            style={{background: aiChatOpen ? 'rgba(99,102,241,.2)' : ''}}
          >
            {Ic.robot} AI Asystent {aiChatOpen ? 'âś“' : ''}
          </button>
          <button 
            className="btn btn-ghost"
            style={{background:'linear-gradient(135deg,#f59e0b,#f97316)',color:'#fff',fontWeight:600}}
            onClick={handleAIAutoScan}
          >
            đź¤– AI Auto-Scan
          </button>
          <button 
            className="btn btn-ghost"
            onClick={() => {
              console.log('Account button clicked, accountData:', accountData);
              setAccountOpen(true);
            }}
            title={accountData ? `Konto: ${accountData.username}` : "Konto"}
            style={{padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '8px'}}
          >
            {accountData && accountData.profile_picture ? (
              <>
                <img 
                  src={accountData.profile_picture} 
                  alt="Profil" 
                  style={{
                    width: 32, 
                    height: 32, 
                    borderRadius: '50%', 
                    objectFit: 'cover',
                    border: '2px solid var(--cyan)'
                  }} 
                />
                <span style={{fontSize: '.9rem'}}>Konto</span>
              </>
            ) : (
              <>
                <span style={{fontSize: '1.5rem'}}>đź‘¤</span>
                <span style={{fontSize: '.9rem'}}>Konto</span>
              </>
            )}
          </button>
          <button 
            className="btn btn-ghost"
            onClick={() => setSettingsOpen(true)}
            title="Ustawienia"
          >
            {Ic.settings}
          </button>
          <button 
            className="btn btn-ghost"
            onClick={() => {
              // OtwĂłrz stronÄ™ zgĹ‚aszania bĹ‚Ä™dĂłw
              api('open_bug_report_page');
            }}
            title="ZgĹ‚oĹ› bĹ‚Ä…d lub sugestiÄ™"
            style={{color:'#fbbf24'}}
          >
            đź›
          </button>
        </div>
      </nav>

      {/* Update Notification */}
      {updateInfo && updateInfo.update_available && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(16,185,129,.15), rgba(6,182,212,.15))',
          border: '1px solid rgba(16,185,129,.4)',
          borderRadius: 'var(--r-xl)',
          padding: '18px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
          animation: 'slideIn .25s var(--ease)'
        }}>
          <div style={{display:'flex',alignItems:'center',gap:'14px',flex:1}}>
            <div style={{
              width:'42px',
              height:'42px',
              borderRadius:'12px',
              background:'linear-gradient(135deg,var(--emerald),var(--cyan))',
              display:'flex',
              alignItems:'center',
              justifyContent:'center',
              fontSize:'1.4rem',
              flexShrink:0
            }}>
              đźŽ‰
            </div>
            <div>
              <div style={{fontWeight:700,fontSize:'1.05rem',marginBottom:'4px'}}>
                DostÄ™pna nowa wersja v{updateInfo.latest_version}!
              </div>
              <div style={{fontSize:'.85rem',color:'var(--t2)'}}>
                Aktualna wersja: v{updateInfo.current_version} â€˘ Wydana: {updateInfo.release_date}
              </div>
              {updateInfo.changelog && updateInfo.changelog.length > 0 && (
                <div style={{fontSize:'.8rem',color:'var(--t2)',marginTop:'6px'}}>
                  <strong>NowoĹ›ci:</strong> {updateInfo.changelog.slice(0,2).join(', ')}
                  {updateInfo.changelog.length > 2 && '...'}
                </div>
              )}
              {updateDownload && (
                <div className="update-progress-box">
                  <div><strong>{updateDownload.status || 'Pobieranieâ€¦'}</strong><span>{updateDownload.progress || 0}%</span></div>
                  <div className="progress-track"><div style={{width:`${updateDownload.progress || 0}%`}}></div></div>
                  <small>{Math.round((updateDownload.downloaded_bytes || 0) / 1048576)} MB{updateDownload.total_bytes ? ` z ${Math.round(updateDownload.total_bytes / 1048576)} MB` : ''}</small>
                  {updateDownload.error && <small className="update-error">{updateDownload.error}</small>}
                </div>
              )}
            </div>
          </div>
          <div style={{display:'flex',gap:'10px',flexWrap:'wrap'}}>
            {updateDownload?.ready ? (
              <button className="btn btn-primary" onClick={installDownloadedUpdate} style={{whiteSpace:'nowrap'}}>
                {Ic.check} Zainstaluj teraz
              </button>
            ) : updateDownload?.active ? (
              <button className="btn btn-uninstall" onClick={abortUpdateDownload} style={{whiteSpace:'nowrap'}}>Anuluj pobieranie</button>
            ) : (
              <button className="btn btn-primary" onClick={startUpdateDownload} style={{whiteSpace:'nowrap'}}>
                {Ic.download} Pobierz aktualizacjÄ™
              </button>
            )}
            <button 
              className="btn btn-ghost"
              onClick={() => { if (!updateDownload?.active) setUpdateInfo(null); }}
              disabled={updateDownload?.active}
              style={{whiteSpace:'nowrap'}}
            >
              PĂłĹşniej
            </button>
          </div>
        </div>
      )}

      {/* GĹ‚Ăłwna nawigacja grupuje funkcje, zamiast pokazywaÄ‡ kilkanaĹ›cie maĹ‚ych zakĹ‚adek. */}
      <nav className="primary-navigation" aria-label="GĹ‚Ăłwne sekcje">
        {navigationGroups.map(group => (
          <button key={group.id} className={`primary-navigation-item ${activeNavigation.id === group.id ? 'active' : ''}`}
            onClick={() => setActiveTab(group.defaultTab)}>
            <span className="primary-navigation-icon">{group.icon}</span>
            <span className="primary-navigation-copy"><strong>{group.label}</strong><small>{group.description}</small></span>
          </button>
        ))}
      </nav>

      {activeNavigation.tabs.length > 1 && (
        <div className="section-navigation-shell">
          <div className="section-navigation-title">
            <span>{activeNavigation.icon}</span>
            <div><strong>{activeNavigation.label}</strong><small>{activeNavigation.description}</small></div>
          </div>
          <div className="section-navigation" role="tablist" aria-label={activeNavigation.label}>
            {activeNavigation.tabs.map(tab => (
              <button key={tab.id} className={`section-navigation-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)} role="tab" aria-selected={activeTab === tab.id}>
                {tab.icon}<span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type==='success'?Ic.check:toast.type==='warning'?Ic.warn:Ic.info}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* ModuĹ‚ Ĺ‚aduje siÄ™ przy pierwszym wejĹ›ciu, a pĂłĹşniej zachowuje swĂłj stan. */}
      {isTabMounted('home') && <div style={{display: activeTab === 'home' ? 'block' : 'none'}}>
        <HomeSection onNavigate={setActiveTab} />
      </div>}

      {isTabMounted('history') && <div style={{display: activeTab === 'history' ? 'block' : 'none'}}>
        <ScanHistorySection showToast={showToast} isActive={activeTab === 'history'} />
      </div>}

      {isTabMounted('quarantine') && <div style={{display: activeTab === 'quarantine' ? 'block' : 'none'}}>
        <QuarantineSection showToast={showToast} isActive={activeTab === 'quarantine'} />
      </div>}

      {isTabMounted('drives') && <div style={{display: activeTab === 'drives' ? 'block' : 'none'}}>
        <DrivesSection showToast={showToast} onAskAI={handleAskAI} onFoldersUpdate={setFolders} safetyMode={safetyMode} />
      </div>}

      {isTabMounted('security') && <div style={{display: activeTab === 'security' ? 'block' : 'none'}}>
        <SecurityScanner showToast={showToast} isActive={activeTab === 'security'} onNavigate={setActiveTab} />
      </div>}

      {isTabMounted('cleaner') && <div style={{display: activeTab === 'cleaner' ? 'block' : 'none'}}>
        <CleanerSection showToast={showToast} safetyMode={safetyMode} />
      </div>}

      {isTabMounted('autostart') && <div style={{display: activeTab === 'autostart' ? 'block' : 'none'}}>
        <AutostartSection showToast={showToast} />
      </div>}

      {isTabMounted('processes') && <div style={{display: activeTab === 'processes' ? 'block' : 'none'}}><ProcessManagerSection showToast={showToast} safetyMode={safetyMode} /></div>}

      {isTabMounted('shutdown') && <div style={{display: activeTab === 'shutdown' ? 'block' : 'none'}}>
        <ShutdownScheduler showToast={showToast} />
      </div>}

      {isTabMounted('apps') && <div style={{display: activeTab === 'apps' ? 'block' : 'none'}}>
        <RecommendedApps showToast={showToast} />
      </div>}

      {isTabMounted('optimize') && <div style={{display: activeTab === 'optimize' ? 'block' : 'none'}}>
        <OptimizationSection showToast={showToast} safetyMode={safetyMode} />
      </div>}

      {isTabMounted('hardware') && <div style={{display: activeTab === 'hardware' ? 'block' : 'none'}}>
        <HardwareMonitorErrorBoundary>
          <HardwareMonitorSection showToast={showToast} isActive={activeTab === 'hardware'} />
        </HardwareMonitorErrorBoundary>
      </div>}

      {isTabMounted('drivers') && <div style={{display: activeTab === 'drivers' ? 'block' : 'none'}}>
        <DriversSection showToast={showToast} />
      </div>}

    </div>
  );
}

function ProcessManagerSection({ showToast, safetyMode='safe' }) {
  const [processes, setProcesses] = useState([]);
  const [keep, setKeep] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const load = async () => {
    try {
      const r = await api('system_manager_processes', true);
      setProcesses(r.processes || []);
      setKeep(new Set(r.keep_apps || []));
    } catch {
      showToast('Nie udaĹ‚o siÄ™ odczytaÄ‡ procesĂłw.', 'warning');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const toggle = async name => {
    const next = new Set(keep);
    next.has(name) ? next.delete(name) : next.add(name);
    setKeep(next);
    await api('system_manager_save_keep', Array.from(next));
  };

  const visibleProcesses = showAll
    ? processes
    : processes.filter(p => p.background && !p.protected && p.can_close);
  const backgroundProcesses = processes.filter(p => p.background && p.can_close);
  const closableProcesses = backgroundProcesses.filter(p => !keep.has(p.name));
  const totalInstances = visibleProcesses.reduce((sum, p) => sum + (p.count || 1), 0);
  const hiddenCount = Math.max(0, processes.length - visibleProcesses.length);
  const hiddenInstances = Math.max(
    0,
    processes.reduce((sum, p) => sum + (p.count || 1), 0) - totalInstances
  );

  const closeOthers = async () => {
    const selected = closableProcesses;
    if (!selected.length || !window.confirm('ZamknÄ…Ä‡ wybrane aplikacje? Najpierw zapisz swojÄ… pracÄ™.')) return;
    const r = await api(
      'system_manager_close',
      selected.map(p => ({
        pid: p.pid,
        pids: Array.isArray(p.pids) ? p.pids : [p.pid],
        group_key: p.group_key,
        name: p.name,
      })),
      safetyMode === 'advanced',
      true
    );
    setProcesses(r.processes || []);
    const closed = (r.results || []).filter(item => item.success).length;
    if (closed > 0) {
      showToast(`ZamkniÄ™to ${closed} ${closed === 1 ? 'grupÄ™' : 'grupy'} aplikacji.`, 'success');
    } else {
      showToast('Nie udaĹ‚o siÄ™ zamknÄ…Ä‡ wybranych aplikacji.', 'warning');
    }
  };

  const closeOne = async p => {
    if (p.protected || keep.has(p.name)) return;
    const label = p.description || p.product || p.name;
    if (!window.confirm(`Czy zamknÄ…Ä‡ program "${label}"?`)) return;
    const r = await api('system_manager_close', [{
      pid: p.pid,
      pids: Array.isArray(p.pids) ? p.pids : [p.pid],
      group_key: p.group_key,
      name: p.name,
    }], safetyMode === 'advanced', true);
    setProcesses(r.processes || []);
    const closed = (r.results || []).some(item => item.success);
    showToast(closed ? 'ZamkniÄ™to program.' : 'Nie udaĹ‚o siÄ™ zamknÄ…Ä‡ programu.', closed ? 'success' : 'warning');
  };

  const badgeLabel = p =>
    `${p.count > 1 ? `Ă—${p.count} Â· ` : ''}${p.protected ? 'Chroniony' : keep.has(p.name) ? 'Zostaw' : 'Do zamkniÄ™cia'}`;

  return (
    <div className="section-wrap process-manager-wrap">
      <div className="section-head process-manager-head">
        <div>
          <h2 className="process-manager-title">
            <span className="process-manager-title-icon">{Ic.layers}</span>
            <span>Aplikacje w tle</span>
          </h2>
          <p>Wybierz programy, ktĂłre majÄ… pozostaÄ‡ uruchomione.</p>
        </div>
        <button className="btn btn-ghost process-refresh-btn" onClick={load} disabled={loading}>OdĹ›wieĹĽ</button>
      </div>
      <div className="panel process-manager-panel">
        <div className="process-toolbar">
          <div className="process-toolbar-meta">
            <strong>{loading ? 'Odczytywanieâ€¦' : `${visibleProcesses.length} grup`}</strong>
            {!loading && <span>{totalInstances} {totalInstances === 1 ? 'proces' : 'procesĂłw'}</span>}
            {!loading && hiddenCount > 0 && <span className="process-hidden-note">Â· {hiddenCount} ukrytych</span>}
          </div>
          <div className="process-toolbar-actions">
            {!loading && hiddenCount > 0 && (
              <button className="btn btn-ghost process-toggle-btn" onClick={() => setShowAll(value => !value)}>
                {showAll ? 'Ukryj pomocnicze' : `PokaĹĽ ukryte (${hiddenInstances})`}
              </button>
            )}
            <button className="btn btn-primary process-close-btn" onClick={closeOthers} disabled={loading || !closableProcesses.length}>
              Zamknij pozostaĹ‚e
            </button>
          </div>
        </div>
        {!loading && (
          visibleProcesses.length ? (
            <div className="process-list">
              {visibleProcesses.map(p => (
                <div className={`process-row${p.protected ? ' is-protected' : ''}`} key={p.group_key || p.pid}>
                  <input type="checkbox" checked={keep.has(p.name)} disabled={p.protected} onChange={() => toggle(p.name)} />
                  <span className="process-main">
                    <strong>{p.description || p.product || p.name}</strong>
                    <small>{p.name}{p.count > 1 ? ` Â· Ă—${p.count}` : ''} Â· {p.memory_mb} MB</small>
                  </span>
                  <span className={`process-badge${p.protected ? ' protected' : keep.has(p.name) ? ' kept' : ''}`}>{badgeLabel(p)}</span>
                  <button type="button" className="btn process-row-close" disabled={p.protected || keep.has(p.name)} onClick={event => { event.stopPropagation(); closeOne(p); }}>Zamknij</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="process-empty">Nie znaleziono dodatkowych aplikacji dziaĹ‚ajÄ…cych w tle.</div>
          )
        )}
      </div>
    </div>
  );
}
ReactDOM.render(<App/>, document.getElementById('root'));


