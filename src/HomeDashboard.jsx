import { useEffect, useMemo, useState } from 'react';
import './HomeDashboard.css';

const slideshowImages = [
  { src: '/images/araku.jpg', alt: 'Araku Valley, Andhra Pradesh' },
  { src: '/images/vizag.jpg', alt: 'Visakhapatnam, Andhra Pradesh' },
  { src: '/images/tirupati.jpg', alt: 'Tirupati, Andhra Pradesh' },
  { src: '/images/dam.jpg', alt: 'Andhra Pradesh landscape and dam' },
];

const complaintDepartments = {
  'Municipal Corporation / Municipality': [
    'Garbage collection',
    'Road damage / potholes',
    'Streetlights',
    'Drainage / sewerage',
    'Drinking water supply',
    'Public toilets',
    'Encroachment / public property',
    'Other municipal issue',
  ],
  'Government Hospital / Public Health': [
    'Hospital facilities',
    'Doctor / staff availability',
    'Medicine availability',
    'Sanitation / cleanliness',
    'Ambulance service',
    'Public health concern',
    'Other health issue',
  ],
  'Roads & Buildings': [
    'Damaged road',
    'Bridge issue',
    'Road maintenance',
    'Government building issue',
    'Other',
  ],
  'Electricity Department': [
    'Power outage',
    'Street power supply',
    'Damaged electric pole',
    'Transformer issue',
    'Other',
  ],
  'Police & Public Safety': [
    'Traffic issue',
    'Public safety concern',
    'Lost property',
    'Other safety concern',
  ],
  'Water Resources / Irrigation': [
    'Canal issue',
    'Water leakage',
    'Irrigation supply',
    'Flood / waterlogging concern',
    'Other',
  ],
  'Civil Supplies / Ration': [
    'Ration shop service',
    'Ration distribution',
    'Stock / timing information',
    'Other',
  ],
  'Agriculture Department': [
    'Crop / input information',
    'Irrigation support',
    'Market / procurement issue',
    'Other',
  ],
  'Education Department': [
    'Government school facilities',
    'School infrastructure',
    'Other education issue',
  ],
  'Rural Development / Panchayat': [
    'Village roads',
    'Sanitation',
    'Drinking water',
    'Public assets',
    'Other',
  ],
  'Transport Department': [
    'Bus service',
    'Bus stop facilities',
    'Road transport issue',
    'Other',
  ],
  'Other Department': ['General public service issue', 'Other'],
};

const mapServices = [
  {
    id: 'garbage',
    icon: '🚛',
    label: 'Garbage Trucks',
    note: 'Collection routes & vehicle updates',
  },
  {
    id: 'ration',
    icon: '🌾',
    label: 'Ration Shops',
    note: 'Nearby public distribution shops',
  },
  {
    id: 'ambulance',
    icon: '🚑',
    label: 'Ambulances',
    note: 'Emergency mobility information',
  },
  {
    id: 'hospitals',
    icon: '🏥',
    label: 'Hospitals',
    note: 'Nearby government health facilities',
  },
  {
    id: 'water',
    icon: '💧',
    label: 'Water Services',
    note: 'Water supply and service information',
  },
  {
    id: 'agriculture',
    icon: '🌱',
    label: 'Agriculture',
    note: 'Agriculture and rural service points',
  },
  {
    id: 'schools',
    icon: '🏫',
    label: 'Government Schools',
    note: 'Public education facilities',
  },
  {
    id: 'civic',
    icon: '🏛️',
    label: 'Civic Offices',
    note: 'Municipal and panchayat offices',
  },
];

const emergencyContacts = [
  ['All-in-one Emergency', '112'],
  ['Ambulance', '108'],
  ['Medical Helpline', '104'],
  ['Police', '100'],
  ['Fire', '101'],
  ['Women Helpline', '181'],
  ['Women Police Support', '1091'],
  ['Child Helpline', '1098'],
  ['Cybercrime', '1930'],
  ['Disaster Management', '1070'],
  ['District Control Room', '1077'],
  ['Road Accident Help', '1073'],
  ['Railway Security', '182'],
  ['LPG Emergency', '1906'],
];

function HomeDashboard({ area = {}, language = 'English', onLogout }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activePage, setActivePage] = useState('dashboard');
  const [uiLanguage, setUiLanguage] = useState(language || 'English');
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState('');
  const [assistantMessages, setAssistantMessages] = useState([
    {
      role: 'assistant',
      text: 'Namaskaram! I can help you understand public services and prepare a complaint. / నమస్కారం! పౌర సేవల గురించి తెలుసుకోవడానికి, ఫిర్యాదు తయారు చేయడానికి సహాయపడతాను.',
    },
  ]);
  const [mapQuery, setMapQuery] = useState(() =>
    [area.city, area.mandal, area.district, 'Andhra Pradesh']
      .filter(Boolean)
      .join(', ')
  );
  const [activeMapService, setActiveMapService] = useState('all');
  const [complaints, setComplaints] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('prajaVaaniComplaints') || '[]');
    } catch {
      return [];
    }
  });
  const [department, setDepartment] = useState('');
  const [issueCategory, setIssueCategory] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [form, setForm] = useState({
    state: 'Andhra Pradesh',
    district: area.district || '',
    mandal: area.mandal || '',
    city: area.city || '',
    ward: area.ward || '',
    landmark: '',
    description: '',
  });

  useEffect(() => {
    const timer = window.setInterval(
      () => setActiveSlide((v) => (v + 1) % slideshowImages.length),
      5000
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('prajaVaaniComplaints', JSON.stringify(complaints));
  }, [complaints]);

  const isTelugu = uiLanguage === 'Telugu';
  const t = (english, telugu) => (isTelugu ? telugu : english);
  const areaName = [area.city, area.mandal, area.district]
    .filter(Boolean)
    .join(', ');
  const issueOptions = useMemo(
    () => complaintDepartments[department] || [],
    [department]
  );
  const selectedMapService = mapServices.find(
    (service) => service.id === activeMapService
  );
  const mapAddress = [mapQuery.trim(), selectedMapService?.label]
    .filter(Boolean)
    .join(' ');
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapAddress || 'Andhra Pradesh'
  )}&z=13&output=embed`;

  const updateField = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  const openPage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const sendAssistantMessage = () => {
    const message = assistantInput.trim();
    if (!message) return;
    setAssistantMessages((current) => [
      ...current,
      { role: 'user', text: message },
    ]);
    const reply = isTelugu
      ? 'మీ వివరాలను అర్థం చేసుకున్నాను. ఫిర్యాదు నమోదు చేయడానికి Register a Complaint ఎంచుకుని సంబంధిత శాఖ, సమస్య, ప్రాంత వివరాలు నమోదు చేయండి. ఇది ప్రస్తుతం డెమో సహాయం మాత్రమే.'
      : 'I can help prepare your complaint. Open Register a Complaint, choose the department and issue, then add your location and details. This is a frontend demo assistant; live AI replies will work after the watsonx.ai backend is connected.';
    setAssistantMessages((current) => [
      ...current,
      { role: 'assistant', text: reply },
    ]);
    setAssistantInput('');
  };

  const startVoiceInput = (target = 'assistant') => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      window.alert(
        'Voice input is not supported in this browser. Please use Chrome or type your message.'
      );
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = isTelugu ? 'te-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (target === 'complaint') {
        setForm((current) => ({
          ...current,
          description: [current.description, transcript]
            .filter(Boolean)
            .join(' '),
        }));
      } else {
        setAssistantInput((current) =>
          [current, transcript].filter(Boolean).join(' ')
        );
      }
    };
    recognition.onerror = () =>
      window.alert(
        'Voice input could not be captured. Please try again or type your message.'
      );
    recognition.start();
  };

  const submitComplaint = (event) => {
    event.preventDefault();
    if (!department || !issueCategory) return;
    const complaint = {
      id: `PVA-${Date.now().toString().slice(-8)}`,
      department,
      issueCategory,
      ...form,
      photoName,
      status: 'Submitted for demo review',
      createdAt: new Date().toLocaleString(),
    };
    setComplaints((current) => [complaint, ...current]);
    setDepartment('');
    setIssueCategory('');
    setPhotoName('');
    setForm((current) => ({ ...current, landmark: '', description: '' }));
    openPage('my-complaints');
  };

  return (
    <main className="home-dashboard">
      <div className="home-background-slideshow" aria-hidden="true">
        {slideshowImages.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt=""
            className={`home-background-image ${
              activeSlide === index ? 'active' : ''
            }`}
          />
        ))}
      </div>

      <header className="home-header">
        <button
          className="home-brand"
          onClick={() => openPage('dashboard')}
          aria-label="PRAJA VAANI AP home"
        >
         <img
  src="/images/praja-logo.png"
  alt="PRAJA VAANI AP Logo"
  className="home-brand-logo"
/>
        </button>
        <nav className="home-nav" aria-label="Main navigation">
          <button
            className={activePage === 'my-complaints' ? 'active' : ''}
            onClick={() => openPage('my-complaints')}
          >
            {isTelugu ? 'నా ఫిర్యాదులు' : 'My Complaints'}
          </button>
          <button
            className={activePage === 'governance' ? 'active' : ''}
            onClick={() => openPage('governance')}
          >
            {isTelugu ? 'పాలన' : 'Governance'}
          </button>
          <button
            className={activePage === 'job-updates' ? 'active' : ''}
            onClick={() => openPage('job-updates')}
          >
            {isTelugu ? 'ఉద్యోగ సమాచారం' : 'Job Updates'}
          </button>
          <button
            className={activePage === 'latest-updates' ? 'active' : ''}
            onClick={() => openPage('latest-updates')}
          >
            {isTelugu ? 'తాజా సమాచారం' : 'Latest Updates'}
          </button>
        </nav>
        <div className="home-header-actions">
          <div className="language-switch" aria-label="Choose language">
            <button
              className={uiLanguage === 'English' ? 'selected' : ''}
              onClick={() => setUiLanguage('English')}
            >
              EN
            </button>
            <button
              className={uiLanguage === 'Telugu' ? 'selected' : ''}
              onClick={() => setUiLanguage('Telugu')}
            >
              తెలుగు
            </button>
          </div>
          <button className="home-logout" onClick={onLogout}>
            Logout ↗
          </button>
        </div>
      </header>

      <div className="home-container">
        {activePage === 'dashboard' && (
          <>
            <section className="home-hero">
              <div className="home-hero-content">
                <p className="home-eyebrow">✦ ANDHRA PRADESH · VISION 2047</p>
                <h1>
                  Welcome to <span>PRAJA VAANI AP</span>
                </h1>
                <p className="home-hero-description">
                  Your voice matters. Your area matters. Be a part of a smarter,
                  more connected Andhra Pradesh.
                </p>
                <div className="home-area-chip">
                  <span>📍</span>
                  {areaName || 'Your Selected Area'}
                </div>
              </div>
              <div className="pie-card">
                <div className="pie-orbit">
                  <span>✦</span>
                </div>
                <p className="pie-label">PRAJA INTELLIGENCE ENGINE</p>
                <h2>PIE</h2>
                <p>
                  Connecting citizen participation, public evidence and
                  development intelligence.
                </p>
                <span className="watsonx-note">
                  IBM watsonx.ai · Planned Integration
                </span>
              </div>
            </section>

            <section className="home-area-strip">
              {[
                ['District', area.district],
                ['Mandal', area.mandal],
                ['City / Village', area.city],
                ['Ward', area.ward],
                ['PIN Code', area.pin],
              ].map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value || 'Not provided'}</strong>
                </div>
              ))}
            </section>

            <section className="home-section map-workspace">
              <div className="section-title-on-image">
                <p className="home-eyebrow">PRAJA VAANI LOCATION NETWORK</p>
                <h2>{t('Explore Your Area', 'మీ ప్రాంతాన్ని చూడండి')}</h2>
                <p>
                  {t(
                    'Map services and citizen complaints in one place.',
                    'మ్యాప్ సేవలు మరియు పౌర ఫిర్యాదులు ఒకేచోట.'
                  )}
                </p>
              </div>
              <div className="map-layout">
                <div className="map-panel glass-panel">
                  <div className="common-card-heading">
                    <div>
                      <p className="home-eyebrow">LOCATION INTELLIGENCE</p>
                      <h2>{t('Citizen Voice Map', 'పౌర సేవల మ్యాప్')}</h2>
                    </div>
                    <span className="map-live-label">AREA VIEW</span>
                  </div>
                  <div className="map-search-row">
                    <input
                      aria-label="Search map location"
                      value={mapQuery}
                      onChange={(event) => setMapQuery(event.target.value)}
                      placeholder="Enter street, landmark, village, city or PIN code"
                    />
                    <button
                      type="button"
                      onClick={() => setMapQuery((value) => value.trim())}
                    >
                      Find on Map
                    </button>
                  </div>
                  <div className="map-embed-wrap">
                    <iframe
                      title="PRAJA VAANI location map"
                      src={mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                  <p className="map-disclaimer">
                    Map searches the address entered above. Nearby-service
                    filtering is a map search preview; verified live locations
                    require authorised data feeds.
                  </p>
                </div>

                <aside className="map-services glass-panel">
                  <div className="common-card-heading">
                    <div>
                      <p className="home-eyebrow">MAP SHORTCUTS</p>
                      <h2>{t('Nearby Services', 'సమీప సేవలు')}</h2>
                    </div>
                    <span className="common-icon">🧭</span>
                  </div>
                  <div className="map-service-list">
                    {mapServices.map((service) => (
                      <button
                        key={service.id}
                        className={`map-service-option ${
                          activeMapService === service.id ? 'selected' : ''
                        }`}
                        onClick={() => setActiveMapService(service.id)}
                      >
                        <span className="map-service-icon">{service.icon}</span>
                        <span>
                          <strong>{service.label}</strong>
                          <small>{service.note}</small>
                        </span>
                        <b>›</b>
                      </button>
                    ))}
                  </div>
                  <p className="common-card-note">
                    Choose a service to view it around your selected location.
                  </p>
                  <button
                    className="register-complaint-bar"
                    onClick={() => openPage('register-complaint')}
                  >
                    <span>✦</span>
                    <span>
                      <strong>
                        {t('Register a Complaint', 'ఫిర్యాదు నమోదు')}
                      </strong>
                      <small>
                        {t(
                          'Report a civic or public-service issue',
                          'పౌర లేదా ప్రభుత్వ సేవ సమస్యను నివేదించండి'
                        )}
                      </small>
                    </span>
                    <b>→</b>
                  </button>
                </aside>
              </div>
            </section>

            <section className="home-section emergency-section">
              <div className="section-title-on-image">
                <p className="home-eyebrow">HELP WHEN YOU NEED IT</p>
                <h2>
                  {t(
                    'Emergency & Public Helplines',
                    'అత్యవసర మరియు ప్రజా హెల్ప్‌లైన్లు'
                  )}
                </h2>
                <p>
                  {t(
                    'Quick access to important support numbers.',
                    'ముఖ్యమైన సహాయ నంబర్లను త్వరగా పొందండి.'
                  )}
                </p>
              </div>
              <div className="emergency-grid glass-panel">
                {emergencyContacts.map(([label, number]) => (
                  <a
                    className="emergency-contact"
                    href={`tel:${number}`}
                    key={number}
                  >
                    <span>{label}</span>
                    <strong>{number}</strong>
                  </a>
                ))}
              </div>
            </section>
          </>
        )}

        {activePage === 'register-complaint' && (
          <section className="complaint-page">
            <button
              className="module-back"
              onClick={() => openPage('dashboard')}
            >
              ← Dashboard
            </button>
            <>
              <div className="section-title-on-image">
                <p className="home-eyebrow">CITIZEN VOICE · PIE</p>
                <h2>Register a Complaint</h2>
                <p>
                  Choose the responsible department first, then provide the
                  issue and location details.
                </p>
              </div>
              <form
                className="complaint-form glass-panel"
                onSubmit={submitComplaint}
              >
                <div className="form-step-heading">
                  <span>01</span>
                  <div>
                    <strong>
                      {t(
                        'Select Department / Service',
                        'శాఖ / సేవను ఎంచుకోండి'
                      )}
                    </strong>
                    <small>
                      {t(
                        'Choose the public service related to your complaint.',
                        'మీ ఫిర్యాదుకు సంబంధించిన ప్రభుత్వ సేవను ఎంచుకోండి.'
                      )}
                    </small>
                  </div>
                </div>
                <label className="field-label">
                  {t('Department / Service Category *', 'శాఖ / సేవ వర్గం *')}
                </label>
                <select
                  value={department}
                  onChange={(event) => {
                    setDepartment(event.target.value);
                    setIssueCategory('');
                  }}
                  required
                >
                  <option value="">Select department or service</option>
                  {Object.keys(complaintDepartments).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <label className="field-label">
                  {t('Issue Category *', 'సమస్య వర్గం *')}
                </label>
                <select
                  value={issueCategory}
                  onChange={(event) => setIssueCategory(event.target.value)}
                  required
                  disabled={!department}
                >
                  <option value="">
                    {department
                      ? 'Select issue category'
                      : 'Select department first'}
                  </option>
                  {issueOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <div className="form-step-heading">
                  <span>02</span>
                  <div>
                    <strong>{t('Location Details', 'ప్రాంత వివరాలు')}</strong>
                    <small>
                      Provide the exact place so the issue can be identified.
                    </small>
                  </div>
                </div>
                <div className="form-grid">
                  <label>
                    State *
                    <input
                      name="state"
                      value={form.state}
                      onChange={updateField}
                      required
                    />
                  </label>
                  <label>
                    District *
                    <input
                      name="district"
                      value={form.district}
                      onChange={updateField}
                      placeholder="Enter district"
                      required
                    />
                  </label>
                  <label>
                    Mandal *
                    <input
                      name="mandal"
                      value={form.mandal}
                      onChange={updateField}
                      placeholder="Enter mandal"
                      required
                    />
                  </label>
                  <label>
                    City / Village *
                    <input
                      name="city"
                      value={form.city}
                      onChange={updateField}
                      placeholder="Enter city or village"
                      required
                    />
                  </label>
                  <label>
                    Ward Number
                    <input
                      name="ward"
                      value={form.ward}
                      onChange={updateField}
                      placeholder="Enter ward number"
                    />
                  </label>
                  <label className="full-field">
                    Landmark / Exact Location *
                    <input
                      name="landmark"
                      value={form.landmark}
                      onChange={updateField}
                      placeholder="Near school, bus stop, street name, etc."
                      required
                    />
                  </label>
                </div>

                <div className="form-step-heading">
                  <span>03</span>
                  <div>
                    <strong>{t('Issue Evidence', 'సమస్య ఆధారాలు')}</strong>
                    <small>
                      Explain the issue and attach a supporting photo if
                      available.
                    </small>
                  </div>
                </div>
                <label className="field-label">
                  {t('Complaint Description *', 'ఫిర్యాదు వివరణ *')}
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={updateField}
                  rows="5"
                  placeholder="Describe what happened, where it happened and any useful details..."
                  required
                />
                <label className="field-label">
                  {t('Upload Photo (optional)', 'ఫోటో అప్‌లోడ్ (ఐచ్ఛికం)')}
                </label>
                <input
                  className="photo-input"
                  type="file"
                  accept="image/*"
                  onChange={(event) =>
                    setPhotoName(event.target.files?.[0]?.name || '')
                  }
                />
                {photoName && (
                  <p className="selected-photo">Selected: {photoName}</p>
                )}
                <div className="ai-assist-note">
                  <strong>✦ PIE · IBM watsonx.ai planned integration</strong>
                  <span>
                    AI-assisted Telugu/English complaint understanding,
                    classification and summarisation will be enabled after the
                    secure backend/API is connected. Every complaint remains
                    subject to authorised human review.
                  </span>
                </div>
                <button className="submit-complaint" type="submit">
                  {t('Submit Complaint', 'ఫిర్యాదు పంపండి')} <span>→</span>
                </button>
                <p className="form-footnote">
                  Frontend demo only: this creates a local demo reference on
                  this browser. It does not yet submit an official government
                  complaint.
                </p>
              </form>
            </>
          </section>
        )}

        {activePage === 'my-complaints' && (
          <section className="content-page glass-panel">
            <button
              className="module-back"
              onClick={() => openPage('dashboard')}
            >
              ← Dashboard
            </button>
            <p className="home-eyebrow">CITIZEN VOICE</p>
            <h1>My Complaints</h1>
            <p className="page-intro">
              Complaints submitted from this browser are listed here.
            </p>
            {complaints.length === 0 ? (
              <div className="empty-state">
                <span>📄</span>
                <h3>No complaints submitted yet</h3>
                <p>Your submitted complaint references will appear here.</p>
                <button
                  className="submit-complaint"
                  onClick={() => openPage('dashboard')}
                >
                  Register a Complaint →
                </button>
              </div>
            ) : (
              <div className="complaint-list">
                {complaints.map((item) => (
                  <article className="complaint-record" key={item.id}>
                    <div className="record-top">
                      <strong>{item.id}</strong>
                      <span>{item.status}</span>
                    </div>
                    <h3>{item.issueCategory}</h3>
                    <p>{item.department}</p>
                    <p>
                      📍{' '}
                      {[item.landmark, item.city, item.mandal, item.district]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                    <p>{item.description}</p>
                    <small>
                      {item.createdAt}
                      {item.photoName ? ` · Photo: ${item.photoName}` : ''}
                    </small>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activePage === 'governance' && (
          <section className="content-page glass-panel">
            <button
              className="module-back"
              onClick={() => openPage('dashboard')}
            >
              ← Dashboard
            </button>
            <p className="home-eyebrow">OPEN & ACCOUNTABLE GOVERNANCE</p>
            <h1>Governance</h1>
            <p className="page-intro">
              Explore official government information and public financial
              records for your area.
            </p>
            <div className="governance-grid">
              {[
                [
                  '📜',
                  'Government Orders (GOs)',
                  'Published orders, notifications and department circulars.',
                ],
                [
                  '⚖️',
                  'Bills & Acts',
                  'Public bills, acts, policies and legislative information.',
                ],
                [
                  '📊',
                  'Budget Allocation',
                  'Published department, project and local development allocations.',
                ],
                [
                  '📍',
                  'Your Ward Development',
                  'Ward-linked projects and allocations where official data is available.',
                ],
              ].map(([icon, title, description]) => (
                <article className="governance-card" key={title}>
                  <span>{icon}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <small>Official data connection required</small>
                </article>
              ))}
            </div>
            <div className="ward-budget-note">
              <strong>Your area:</strong>{' '}
              {[area.ward, area.city, area.mandal, area.district]
                .filter(Boolean)
                .join(', ') || 'Area details not available'}
              <p>
                Ward-wise budget figures will be displayed only when verified
                official allocation records are connected. No estimated amounts
                will be shown.
              </p>
            </div>
          </section>
        )}

        {activePage === 'job-updates' && (
          <section className="content-page glass-panel">
            <button
              className="module-back"
              onClick={() => openPage('dashboard')}
            >
              ← Dashboard
            </button>
            <p className="home-eyebrow">OPPORTUNITIES</p>
            <h1>Job Updates</h1>
            <p className="page-intro">
              Government and public-sector job notifications relevant to Andhra
              Pradesh will appear here after verified sources are connected.
            </p>
            <div className="empty-state">
              <span>💼</span>
              <h3>Job feed connection pending</h3>
              <p>
                Only verified vacancy notices and official application links
                will be displayed.
              </p>
            </div>
          </section>
        )}

        {activePage === 'latest-updates' && (
          <section className="content-page glass-panel">
            <button
              className="module-back"
              onClick={() => openPage('dashboard')}
            >
              ← Dashboard
            </button>
            <p className="home-eyebrow">STAY INFORMED</p>
            <h1>Latest Updates</h1>
            <div className="governance-grid">
              <article className="governance-card">
                <span>📢</span>
                <h3>Government Announcements</h3>
                <p>Official announcements and public notifications.</p>
              </article>
              <article className="governance-card">
                <span>🏙️</span>
                <h3>Local Civic Updates</h3>
                <p>Verified area service and municipal updates.</p>
              </article>
              <article className="governance-card">
                <span>🌱</span>
                <h3>Development News</h3>
                <p>Published public development progress.</p>
              </article>
            </div>
            <p className="form-footnote">
              Live updates require official source connections.
            </p>
          </section>
        )}
      </div>

      <div className="floating-ai-assistant">
        {assistantOpen && (
          <section className="ai-chat-panel" aria-label="PRAJA AI Assistant">
            <header>
              <div>
                <strong>✦ PRAJA AI Assistant</strong>
                <small>
                  {isTelugu
                    ? 'తెలుగు / English సహాయం'
                    : 'Telugu / English support'}
                </small>
              </div>
              <button
                onClick={() => setAssistantOpen(false)}
                aria-label="Close assistant"
              >
                ×
              </button>
            </header>
            <div className="ai-chat-messages">
              {assistantMessages.map((message, index) => (
                <div key={index} className={`ai-chat-message ${message.role}`}>
                  {message.text}
                </div>
              ))}
            </div>
            <div className="ai-chat-compose">
              <button
                type="button"
                onClick={() => startVoiceInput('assistant')}
                title="Voice input"
              >
                🎙
              </button>
              <input
                value={assistantInput}
                onChange={(event) => setAssistantInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') sendAssistantMessage();
                }}
                placeholder={
                  isTelugu ? 'మీ సందేశం టైప్ చేయండి...' : 'Type your message...'
                }
              />
              <button type="button" onClick={sendAssistantMessage}>
                ➤
              </button>
            </div>
            <p className="ai-chat-disclaimer">
              Frontend demo · Live watsonx.ai responses require backend
              connection.
            </p>
          </section>
        )}
        <button
          className="floating-ai-button"
          onClick={() => setAssistantOpen((value) => !value)}
          aria-label="Open AI Assistant"
        >
          <span>✦</span>
          <small>AI</small>
        </button>
      </div>

      <footer className="home-footer">
        <div className="footer-brand">PRAJA VAANI AP</div>
        <p>Government in Every Citizen's Pocket</p>
        <span>DEMOCRACY IN ACTION · SWARNA ANDHRA 2047</span>
        <div className="footer-divider"></div>
        <p className="footer-credit">
          Created by{' '}
          <strong
            style={{
              fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif",
              fontWeight: 800,
              letterSpacing: '0.35px',
              textShadow: '0 1px 8px rgba(0, 0, 0, 0.28)',
            }}
          >
            Sri Harsha Vadrevu and Team
          </strong>
        </p>
      </footer>
    </main>
  );
}

export default HomeDashboard;
