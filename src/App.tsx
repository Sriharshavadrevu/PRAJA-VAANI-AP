
import HomeDashboard from './HomeDashboard.jsx';
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import './App.css';

const translations = {
  English: {
    citizen: 'Citizen Login',
    admin: 'Administrator Login',
    subtitle: "Government in Every Citizen's Pocket",
    welcome: 'Welcome to PRAJA VAANI AP',
    description: 'Democracy in Action',
    district: 'District',
    mandal: 'Mandal',
    city: 'City / Village',
    ward: 'Ward Number',
    pin: 'PIN Code',
    districtPlaceholder: 'Enter your district',
    mandalPlaceholder: 'Enter your mandal',
    cityPlaceholder: 'Enter your city or village',
    wardPlaceholder: 'Enter ward number',
    pinPlaceholder: 'Enter 6-digit PIN code',
    login: 'Enter PRAJA VAANI',
    email: 'Admin Email',
    password: 'Password',
    emailPlaceholder: 'Enter admin email',
    passwordPlaceholder: 'Enter password',
    adminLogin: 'Admin Sign In',
    back: 'Back to Citizen Login',
    area: 'Your Selected Area',
    logout: 'Logout',
    greeting: 'Your voice matters. Your area matters.',
    note: 'A smarter Andhra Pradesh begins with your participation.',
    adminNote: 'Administrator access is restricted.',
    adminPending:
      'Admin authentication will be connected securely in the backend.',
    invalid: 'Please complete all fields correctly.',
    pinError: 'PIN code must contain exactly 6 digits.',
    wardError: 'Please enter a valid ward number.',
  },
  Telugu: {
    citizen: 'పౌరుల లాగిన్',
    admin: 'అడ్మిన్ లాగిన్',
    subtitle: 'ప్రభుత్వ సేవలు ప్రతి పౌరుడి చేతిలో',
    welcome: 'PRAJA VAANI AP కి స్వాగతం',
    description: 'ప్రజాస్వామ్యం ప్రజల కోసం',
    district: 'జిల్లా',
    mandal: 'మండలం',
    city: 'నగరం / గ్రామం',
    ward: 'వార్డు నంబర్',
    pin: 'పిన్ కోడ్',
    districtPlaceholder: 'మీ జిల్లా నమోదు చేయండి',
    mandalPlaceholder: 'మీ మండలం నమోదు చేయండి',
    cityPlaceholder: 'మీ నగరం లేదా గ్రామం నమోదు చేయండి',
    wardPlaceholder: 'వార్డు నంబర్ నమోదు చేయండి',
    pinPlaceholder: '6 అంకెల పిన్ కోడ్ నమోదు చేయండి',
    login: 'PRAJA VAANI లోకి ప్రవేశించండి',
    email: 'అడ్మిన్ ఇమెయిల్',
    password: 'పాస్‌వర్డ్',
    emailPlaceholder: 'అడ్మిన్ ఇమెయిల్ నమోదు చేయండి',
    passwordPlaceholder: 'పాస్‌వర్డ్ నమోదు చేయండి',
    adminLogin: 'అడ్మిన్ లాగిన్',
    back: 'పౌరుల లాగిన్‌కు తిరిగి వెళ్ళండి',
    area: 'మీరు ఎంచుకున్న ప్రాంతం',
    logout: 'లాగ్ అవుట్',
    greeting: 'మీ గొంతు ముఖ్యం. మీ ప్రాంతం ముఖ్యం.',
    note: 'మీ భాగస్వామ్యంతో మెరుగైన ఆంధ్రప్రదేశ్ నిర్మాణం ప్రారంభమవుతుంది.',
    adminNote: 'అడ్మిన్ ప్రవేశం పరిమితమైనది.',
    adminPending:
      'అడ్మిన్ authentication backend లో సురక్షితంగా అనుసంధానించబడుతుంది.',
    invalid: 'దయచేసి అన్ని వివరాలను సరిగ్గా నమోదు చేయండి.',
    pinError: 'పిన్ కోడ్ ఖచ్చితంగా 6 అంకెలు ఉండాలి.',
    wardError: 'సరైన వార్డు నంబర్ నమోదు చేయండి.',
  },
};

function App() {
  const [language, setLanguage] = useState<'English' | 'Telugu'>('English');
  const [mode, setMode] = useState<'citizen' | 'admin'>('citizen');
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const [area, setArea] = useState({
    district: '',
    mandal: '',
    city: '',
    ward: '',
    pin: '',
  });

  const [admin, setAdmin] = useState({
    email: '',
    password: '',
  });

  const t = translations[language];

  const updateArea = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setArea((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
  };

  const handleCitizenLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const values = Object.values(area);

    if (values.some((value) => !value.trim())) {
      setError(t.invalid);
      return;
    }

    if (!/^\d{6}$/.test(area.pin)) {
      setError(t.pinError);
      return;
    }

    if (!/^\d+$/.test(area.ward)) {
      setError(t.wardError);
      return;
    }

    setLoggedIn(true);
    setError('');
  };

  const handleAdminLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(t.adminPending);
  };

  const resetLogin = () => {
    setLoggedIn(false);
    setMode('citizen');
    setError('');
    setMenuOpen(false);

    setArea({
      district: '',
      mandal: '',
      city: '',
      ward: '',
      pin: '',
    });

    <div className="app"></div>
    setAdmin({
      email: '',
      password: '',
    });
  };

  return (
    <div className="app">
      <div className="tricolour-strip">
        <span className="saffron"></span>
        <span className="white"></span>
        <span className="green"></span>
      </div>

      {!loggedIn ? (
        <main className="login-page">
          {/* Background video */}
          <div className="login-background">
            <div className="login-video-background">
              <video
                className="login-background-video"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              >
                <source
                  src="/images/videos/login-background.mp4"
                  type="video/mp4"
                />
              </video>
            </div>

            {/* Existing background effects */}
            <div className="background-overlay"></div>
            <div className="tricolour-light saffron-light"></div>
            <div className="tricolour-light white-light"></div>
            <div className="tricolour-light green-light"></div>
          </div>

          <header className="login-topbar">
            <div className="brand">
              <img
                src="/images/praja-logo.png"
                alt="PRAJA VAANI AP Logo"
                className="brand-logo"
              />

              <div>
                <div className="brand-name">PRAJA VAANI AP</div>
                <div className="brand-tagline">DEMOCRACY IN ACTION</div>
              </div>
            </div>

            <div className="login-top-actions">
              <div className="language-switch">
                <button
                  type="button"
                  className={language === 'English' ? 'active' : ''}
                  onClick={() => setLanguage('English')}
                >
                  EN
                </button>

                <button
                  type="button"
                  className={language === 'Telugu' ? 'active' : ''}
                  onClick={() => setLanguage('Telugu')}
                >
                  తెలుగు
                </button>
              </div>

              <div className="menu-wrapper">
                <button
                  type="button"
                  className="menu-button"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Open menu"
                  aria-expanded={menuOpen}
                >
                  ⋮
                </button>

                {menuOpen && (
                  <div className="dropdown-menu">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('citizen');
                        setMenuOpen(false);
                        setError('');
                      }}
                    >
                      Citizen Login
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMode('admin');
                        setMenuOpen(false);
                        setError('');
                      }}
                    >
                      Admin Login
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          <section className="login-main">
            <div className="login-intro fade-up">
              <div className="hero-eyebrow">
                <span>✦</span>
                ANDHRA PRADESH · VISION 2047
              </div>

              <h1 className="login-main-title">
                One Voice.
                <br />
                <span>One Andhra Pradesh.</span>
              </h1>

              <p className="login-main-description">{t.greeting}</p>
              <p className="login-main-note">{t.note}</p>

              <div className="login-decoration">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="login-bottom-tagline">
                GOVERNMENT IN EVERY CITIZEN'S POCKET
              </div>
            </div>

            <div className="login-panel">
              <div className="login-panel-heading">
                <div className="login-panel-icon">
                  {mode === 'citizen' ? '♙' : '♛'}
                </div>

                <h2 className="login-heading">
                  {mode === 'citizen' ? t.citizen : t.admin}
                </h2>

                <p className="login-subtitle">
                  {mode === 'citizen' ? t.subtitle : t.adminNote}
                </p>
              </div>

              {mode === 'citizen' ? (
                <form className="login-form" onSubmit={handleCitizenLogin}>
                  <div className="login-field">
                    <label>{t.district}</label>
                    <input
                      type="text"
                      name="district"
                      value={area.district}
                      onChange={updateArea}
                      placeholder={t.districtPlaceholder}
                      autoComplete="address-level1"
                      required
                    />
                  </div>

                  <div className="login-field">
                    <label>{t.mandal}</label>
                    <input
                      type="text"
                      name="mandal"
                      value={area.mandal}
                      onChange={updateArea}
                      placeholder={t.mandalPlaceholder}
                      required
                    />
                  </div>

                  <div className="login-field">
                    <label>{t.city}</label>
                    <input
                      type="text"
                      name="city"
                      value={area.city}
                      onChange={updateArea}
                      placeholder={t.cityPlaceholder}
                      required
                    />
                  </div>

                  <div className="login-two-column">
                    <div className="login-field">
                      <label>{t.ward}</label>
                      <input
                        type="text"
                        name="ward"
                        value={area.ward}
                        onChange={updateArea}
                        placeholder={t.wardPlaceholder}
                        required
                      />
                    </div>

                    <div className="login-field">
                      <label>{t.pin}</label>
                      <input
                        type="text"
                        name="pin"
                        inputMode="numeric"
                        maxLength={6}
                        value={area.pin}
                        onChange={(event) => {
                          const value = event.target.value
                            .replace(/\D/g, '')
                            .slice(0, 6);

                          setArea((previous) => ({
                            ...previous,
                            pin: value,
                          }));

                          setError('');
                        }}
                        placeholder="000000"
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="login-error" role="alert">
                      {error}
                    </p>
                  )}

                  <button type="submit" className="login-submit">
                    {t.login}
                    <span> → </span>
                  </button>
                </form>
              ) : (
                <form className="login-form" onSubmit={handleAdminLogin}>
                  <div className="login-field">
                    <label>{t.email}</label>
                    <input
                      type="email"
                      value={admin.email}
                      onChange={(event) =>
                        setAdmin((previous) => ({
                          ...previous,
                          email: event.target.value,
                        }))
                      }
                      placeholder={t.emailPlaceholder}
                      required
                    />
                  </div>

                  <div className="login-field">
                    <label>{t.password}</label>
                    <input
                      type="password"
                      value={admin.password}
                      onChange={(event) =>
                        setAdmin((previous) => ({
                          ...previous,
                          password: event.target.value,
                        }))
                      }
                      placeholder={t.passwordPlaceholder}
                      required
                    />
                  </div>

                  {error && (
                    <p className="login-error" role="alert">
                      {error}
                    </p>
                  )}

                  <button type="submit" className="login-submit">
                    {t.adminLogin}
                    <span> → </span>
                  </button>
                </form>
              )}

              <div className="login-panel-footer">
                {mode === 'citizen' ? (
                  <button
                    type="button"
                    className="switch-login"
                    onClick={() => {
                      setMode('admin');
                      setError('');
                    }}
                  >
                    Administrator Access →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="switch-login"
                    onClick={() => {
                      setMode('citizen');
                      setError('');
                    }}
                  >
                    ← {t.back}
                  </button>
                )}

                <p>PRAJA VAANI AP · SWARNA ANDHRA 2047</p>
              </div>
            </div>
          </section>

          <footer className="login-footer">
            <span>✦</span>
            {t.description}
            <span>✦</span>
          </footer>
        </main>
      ) : (
        <HomeDashboard
          area={area}
          language={language}
          onLogout={resetLogin}
        />
      )}
    </div>
  );
}

export default App;
