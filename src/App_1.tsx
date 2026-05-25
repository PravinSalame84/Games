import React, { useState, useEffect, useRef } from 'react';
import JsBarcode from 'jsbarcode';
import defaultLogo from './assets/logo.svg';

export default function App() {
  // =========================
  // SCHOOL BRANDING
  // =========================

  const [schoolName, setSchoolName] = useState('ST. PAUL SCHOOL CBSE');

  const [schoolAddress, setSchoolAddress] = useState(
    'HUDKESHWAR ROAD, NEAR BRIDGE, NAGPUR – 440034'
  );

  const [schoolPhone, setSchoolPhone] = useState('+91 93731 86844');

  const [schoolEmail, setSchoolEmail] = useState('info@stpaulschool.ac.in');

  const [schoolWebsite, setSchoolWebsite] = useState('www.stpaulschool.ac.in');

  const [logoImage, setLogoImage] = useState('');

  // =========================
  // USER DATA
  // =========================

  const [name, setName] = useState('');
  const [classSection, setClassSection] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');

  const [purpose, setPurpose] = useState('Admission Token');

  const [customEvent, setCustomEvent] = useState('');

  const [counterDesk, setCounterDesk] = useState('Desk Counter 01 - Reception');

  const [isPriority, setIsPriority] = useState(false);

  const [sessionCount, setSessionCount] = useState(12);

  // =========================
  // TOKEN
  // =========================

  const [tokenNumber, setTokenNumber] = useState('');

  const barcodeRef = useRef(null);

  // =========================
  // CATEGORY PREFIX
  // =========================

  const prefixMap = {
    'Admission Token': 'STP-ADM',
    'Fees Payment Token': 'STP-FEE',
    'Meeting Token': 'STP-MTG',
    'TC Request Token': 'STP-TC',
    'Parent Teacher Meeting': 'STP-PTM',
    'Science Exhibition Entry Card': 'STP-SCI',
    'Annual Function Visitor Card': 'STP-ANN',
    'Custom Event Pass': 'STP-CUST',
  };

  // =========================
  // THEME
  // =========================

  const currentTheme = {
    primary: '#0B1F4D',
    secondary: '#C8A951',
    lightBg: '#F8FAFC',
    accent: '#E7C873',
    dark: '#08152E',
    text: '#1E293B',
    border: '#D6B45E',
  };

  // =========================
  // GENERATE TOKEN
  // =========================

  useEffect(() => {
    const prefix = prefixMap[purpose] || 'STP-GEN';

    const unique =
      Date.now().toString().slice(-6) + Math.floor(100 + Math.random() * 900);

    setTokenNumber(`${prefix}-${unique}`);
  }, [purpose, customEvent, isPriority]);

  // =========================
  // GENERATE BARCODE
  // =========================

  useEffect(() => {
    if (!barcodeRef.current) return;

    if (!tokenNumber) return;

    try {
      JsBarcode(barcodeRef.current, tokenNumber, {
        format: 'CODE128',
        lineColor: '#08152E',
        width: 2,
        height: 55,
        displayValue: true,
        fontSize: 14,
        margin: 0,
        background: '#ffffff',
      });
    } catch (error) {
      console.error(error);
    }
  }, [tokenNumber]);

  // =========================
  // LOGO UPLOAD
  // =========================

  const handleLogoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setLogoImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // =========================
  // RESET
  // =========================

  const handleReset = () => {
    setName('');
    setClassSection('');
    setMobileNumber('');
    setCustomEvent('');
    setIsPriority(false);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #08152E 0%, #0B1F4D 40%, #16357A 100%)',
        padding: '25px',
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* ========================= */}
      {/* GLOBAL CSS */}
      {/* ========================= */}

      <style>{`
        *{
          box-sizing:border-box;
        }

        body{
          margin:0;
          padding:0;
          overflow-x:hidden;
        }

        img{
          max-width:100%;
          display:block;
        }

        .glass-panel{
          background: rgba(255,255,255,0.94);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .hover-lift{
          transition: all .25s ease;
        }

        .hover-lift:hover{
          transform: translateY(-3px);
          box-shadow:0 25px 50px rgba(0,0,0,.20);
        }

        input:focus,
        select:focus{
          border-color:#0B1F4D !important;
          box-shadow:0 0 0 4px rgba(11,31,77,.08);
          outline:none;
        }

        button:hover{
          transform:translateY(-2px);
        }

        @media (max-width:1100px){

          .main-layout{
            grid-template-columns:1fr !important;
          }

          #print-wrapper-target{
            width:100%;
          }
        }

        @media (max-width:768px){

          body{
            overflow-x:hidden;
          }

          .hero-header{
            padding:24px !important;
          }

          .hero-title{
            font-size:28px !important;
            line-height:1.5;
          }

          .mobile-stack{
            flex-direction:column !important;
          }

          .mobile-center{
            text-align:center !important;
            align-items:center !important;
            justify-content:center !important;
          }

          .mobile-grid{
            grid-template-columns:1fr !important;
          }

          #printable-area{
            width:100% !important;
            max-width:100% !important;
            padding:22px !important;
          }

          .barcode-svg{
            width:100% !important;
            height:auto !important;
          }

          .mobile-full{
            width:100% !important;
          }
        }

        @media print{

          body{
            visibility:hidden;
            background:#fff !important;
          }

          #print-wrapper-target{
            visibility:visible;
            position:absolute;
            inset:0;
            display:flex;
            justify-content:center;
            align-items:center;
            background:#fff;
          }

          #printable-area{
            visibility:visible;
            box-shadow:none !important;
            transform:none !important;
          }

          .no-print{
            display:none !important;
          }
        }
      `}</style>

      {/* ========================= */}
      {/* HERO HEADER */}
      {/* ========================= */}

      <div
        className="no-print hero-header hover-lift"
        style={{
          width: '100%',
          background:
            'linear-gradient(135deg, #08152E 0%, #0B1F4D 60%, #16357A 100%)',
          color: '#fff',
          padding: '35px 40px',
          borderRadius: '28px',
          marginBottom: '30px',
          boxShadow: '0 25px 60px rgba(0,0,0,.28)',
        }}
      >
        <div
          className="mobile-stack"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div>
            <h1
              className="hero-title"
              style={{
                margin: 0,
                fontSize: 'clamp(28px,5vw,42px)',
                fontWeight: '900',
                letterSpacing: '1px',
                color: 'white',
              }}
            >
              ST. PAUL SCHOOL CBSE
            </h1>

            <p
              style={{
                color: '#E7C873',
                marginTop: '12px',
                fontWeight: '700',
                fontSize: '16px',
              }}
            >
              Character • Confidence • Knowledge
            </p>

            <p
              style={{
                color: '#cbd5e1',
                fontSize: '13px',
                marginTop: '10px',
              }}
            >
              Hudkeshwar Road, Near Bridge, Nagpur – 440034
            </p>

            <div
              className="mobile-stack"
              style={{
                display: 'flex',
                gap: '18px',
                flexWrap: 'wrap',
                marginTop: '14px',
                fontSize: '13px',
              }}
            >
              <span>📞 {schoolPhone}</span>
              <span>✉️ {schoolEmail}</span>
              <span>🌐 {schoolWebsite}</span>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.08)',
              padding: '20px',
              borderRadius: '20px',
              backdropFilter: 'blur(12px)',
              minWidth: '220px',
            }}
          >
            <div
              style={{
                color: '#E7C873',
                fontSize: '12px',
                fontWeight: '700',
              }}
            >
              CBSE AFFILIATED
            </div>

            <div
              style={{
                fontSize: '30px',
                fontWeight: '900',
                marginTop: '5px',
              }}
            >
              1130345
            </div>

            <div
              style={{
                marginTop: '16px',
                fontSize: '12px',
                color: '#cbd5e1',
                lineHeight: '1.7',
              }}
            >
              Secure Institutional
              <br />
              Verification Pass System
            </div>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* MAIN LAYOUT */}
      {/* ========================= */}

      <div
        className="main-layout"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 520px',
          gap: '35px',
          alignItems: 'start',
        }}
      >
        {/* ========================= */}
        {/* LEFT PANEL */}
        {/* ========================= */}

        <div
          className="glass-panel hover-lift no-print"
          style={{
            minWidth: '320px',
            padding: '30px',
            borderRadius: '28px',
            border: '1px solid rgba(255,255,255,0.18)',
            boxShadow: '0 25px 60px rgba(0,0,0,.25)',
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: currentTheme.primary,
              fontWeight: '900',
              marginBottom: '30px',
            }}
          >
            Institutional Control Center
          </h2>

          {/* SCHOOL INFO */}

          <SectionTitle title="School Information" />

          <Input
            label="School Name"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value.toUpperCase())}
          />

          <Input
            label="School Address"
            value={schoolAddress}
            onChange={(e) => setSchoolAddress(e.target.value.toUpperCase())}
          />

          <Input
            label="School Mobile Number"
            value={schoolPhone}
            onChange={(e) => setSchoolPhone(e.target.value)}
          />

          <Input
            label="School Email"
            value={schoolEmail}
            onChange={(e) => setSchoolEmail(e.target.value)}
          />

          <Input
            label="School Website"
            value={schoolWebsite}
            onChange={(e) => setSchoolWebsite(e.target.value)}
          />

          {/* LOGO */}

          <div style={{ marginBottom: '24px' }}>
            <label style={labelStyle}>Upload School Logo</label>

            <div
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '20px',
                background: '#fff',
                border: '1px solid #e2e8f0',
                padding: '12px',
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                boxShadow: '0 10px 20px rgba(0,0,0,.06)',
              }}
            >
              <img
                src={logoImage || defaultLogo}
                alt="School Logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>

            <input type="file" accept="image/*" onChange={handleLogoChange} />
          </div>

          {/* PASS INFO */}

          <SectionTitle title="Pass Information" />

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Select Pass Type</label>

            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              style={inputStyle}
            >
              <option>Admission Token</option>
              <option>Fees Payment Token</option>
              <option>Meeting Token</option>
              <option>TC Request Token</option>
              <option>Parent Teacher Meeting</option>
              <option>Science Exhibition Entry Card</option>
              <option>Annual Function Visitor Card</option>
              <option>Custom Event Pass</option>
            </select>
          </div>

          {purpose === 'Custom Event Pass' && (
            <Input
              label="Custom Event Name"
              value={customEvent}
              onChange={(e) => setCustomEvent(e.target.value)}
            />
          )}

          <Input
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            label="Class / Designation"
            value={classSection}
            onChange={(e) => setClassSection(e.target.value)}
          />

          <Input
            label="Mobile Number"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
          />

          {/* DESK */}

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Desk Assignment</label>

            <select
              value={counterDesk}
              onChange={(e) => setCounterDesk(e.target.value)}
              style={inputStyle}
            >
              <option>Desk Counter 01 - Reception</option>
              <option>Desk Counter 02 - Accounts Office</option>
              <option>Desk Counter 03 - Principal Secretariat</option>
              <option>Desk Counter 04 - Administration Cell</option>
              <option>Main Auditorium Verification Desk</option>
            </select>
          </div>

          {/* PRIORITY */}

          <label
            style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              marginBottom: '25px',
              background: '#fff7ed',
              padding: '14px',
              borderRadius: '16px',
              border: '1px solid #fdba74',
            }}
          >
            <input
              type="checkbox"
              checked={isPriority}
              onChange={(e) => setIsPriority(e.target.checked)}
            />

            <span
              style={{
                fontWeight: '800',
                color: '#b45309',
              }}
            >
              VIP / Priority Accreditation
            </span>
          </label>

          {/* RESET */}

          <button
            onClick={handleReset}
            style={{
              width: '100%',
              padding: '15px',
              border: 'none',
              borderRadius: '16px',
              background: '#e2e8f0',
              cursor: 'pointer',
              fontWeight: '800',
              fontSize: '14px',
            }}
          >
            Clear Fields
          </button>
        </div>

        {/* ========================= */}
        {/* RIGHT SIDE */}
        {/* ========================= */}

        <div
          id="print-wrapper-target"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* PASS CARD */}

          <div
            id="printable-area"
            className="hover-lift"
            style={{
              width: '100%',
              maxWidth: '500px',
              background: 'linear-gradient(180deg,#ffffff 0%,#f8fafc 100%)',
              border: `1px solid ${currentTheme.border}`,
              borderRadius: '30px',
              padding: '32px',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 30px 60px rgba(0,0,0,.22)',
            }}
          >
            {/* WATERMARK */}

            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%) rotate(-30deg)',
                fontSize: '54px',
                fontWeight: '900',
                color: 'rgba(11,31,77,0.04)',
                pointerEvents: 'none',
              }}
            >
              ST. PAUL SCHOOL
            </div>

            {/* TOP BARS */}

            <div
              style={{
                background:
                  'linear-gradient(90deg,#08152E 0%,#0B1F4D 50%,#16357A 100%)',
                height: '18px',
                margin: '-32px -32px 0 -32px',
              }}
            />

            <div
              style={{
                background:
                  'linear-gradient(90deg,#C8A951 0%,#E7C873 50%,#C8A951 100%)',
                height: '5px',
                margin: '0 -32px 28px -32px',
              }}
            />

            {/* VIP */}

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                minHeight: '32px',
                marginBottom: '6px',
              }}
            >
              {isPriority && (
                <div
                  style={{
                    background: 'linear-gradient(135deg,#f59e0b,#b45309)',
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: '900',
                    padding: '7px 14px',
                    borderRadius: '999px',
                    boxShadow: '0 8px 18px rgba(245,158,11,.35)',
                    letterSpacing: '0.5px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  👑 PRIORITY ACCREDITATION
                </div>
              )}
            </div>

            {/* SCHOOL HEADER */}

            <div
              className="mobile-center"
              style={{
                display: 'flex',
                gap: '15px',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <div
                style={{
                  width: '82px',
                  height: '82px',
                }}
              >
                <img
                  src={logoImage || defaultLogo}
                  alt="School Logo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
                />
              </div>

              <div>
                <h1
                  style={{
                    margin: 0,
                    fontSize: '22px',
                    fontWeight: '900',
                    color: '#08152E',
                  }}
                >
                  {schoolName}
                </h1>

                <p
                  style={{
                    margin: '5px 0',
                    fontSize: '11px',
                    color: '#64748b',
                    fontWeight: '700',
                  }}
                >
                  {schoolAddress}
                </p>

                <div
                  style={{
                    fontSize: '10px',
                    color: '#64748b',
                    lineHeight: '1.7',
                  }}
                >
                  📞 {schoolPhone}
                  <br />
                  🌐 {schoolWebsite}
                </div>
              </div>
            </div>

            {/* PASS TYPE */}

            <div
              style={{
                textAlign: 'center',
                margin: '26px 0',
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  padding: '11px 22px',
                  borderRadius: '999px',
                  background: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  color: currentTheme.primary,
                  fontWeight: '900',
                  fontSize: '13px',
                }}
              >
                {purpose === 'Custom Event Pass'
                  ? customEvent || 'SPECIAL EVENT PASS'
                  : purpose}
              </div>
            </div>

            {/* TABLE */}

            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: 'clamp(12px,2vw,14px)',
              }}
            >
              <tbody>
                <TableRow
                  left="Credential Bearer"
                  right={name || 'NOT PROVIDED'}
                />

                <TableRow
                  left="Class / Designation"
                  right={classSection || 'GENERAL VISITOR'}
                />

                <TableRow
                  left="Mobile Number"
                  right={mobileNumber || 'NOT PROVIDED'}
                />

                <TableRow left="Assigned Desk" right={counterDesk} />

                <TableRow left="Date" right={new Date().toLocaleDateString()} />
              </tbody>
            </table>

            {/* TOKEN */}

            <div
              style={{
                marginTop: '28px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                padding: '20px',
                borderRadius: '18px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  letterSpacing: '1px',
                  color: '#94a3b8',
                  fontWeight: '700',
                }}
              >
                OFFICIAL TRACKING CODE
              </div>

              <div
                style={{
                  fontSize: '28px',
                  fontWeight: '900',
                  color: currentTheme.primary,
                  marginTop: '6px',
                  fontFamily: 'monospace',
                }}
              >
                {tokenNumber}
              </div>
            </div>

            {/* BARCODE */}

            <div
              style={{
                marginTop: '26px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <svg
                ref={barcodeRef}
                className="barcode-svg"
                style={{
                  maxWidth: '100%',
                  overflow: 'hidden',
                }}
              ></svg>

              <span
                style={{
                  marginTop: '8px',
                  fontSize: '10px',
                  color: '#64748b',
                  fontWeight: '700',
                }}
              >
                VERIFIED INSTITUTIONAL TOKEN
              </span>
            </div>

            {/* CONNECT */}

            <div
              style={{
                marginTop: '18px',
                background: '#eff6ff',
                borderRadius: '14px',
                padding: '12px 14px',
                border: '1px solid #dbeafe',
              }}
            >
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: '800',
                  color: '#0B1F4D',
                  marginBottom: '8px',
                  letterSpacing: '0.5px',
                }}
              >
                CONNECT WITH US
              </div>

              <div
                className="mobile-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px 14px',
                  fontSize: '10px',
                  color: '#475569',
                  lineHeight: '1.5',
                }}
              >
                <div>📞 {schoolPhone}</div>

                <div>✉️ {schoolEmail}</div>

                <div>🌐 {schoolWebsite}</div>

                <div>📍 Nagpur, Maharashtra</div>
              </div>
            </div>

            {/* FOOTER */}

            <div
              style={{
                borderTop: '1px solid #e2e8f0',
                marginTop: '22px',
                paddingTop: '16px',
                textAlign: 'center',
                background: 'linear-gradient(180deg,#fff,#f8fafc)',
                borderRadius: '14px',
              }}
            >
              <p
                style={{
                  color: '#64748b',
                  fontSize: '10px',
                  margin: 0,
                  fontWeight: '700',
                  lineHeight: '1.7',
                }}
              >
                ST. PAUL SCHOOL CBSE • CHARACTER • CONFIDENCE • KNOWLEDGE
                <br />
                Official Institutional Security Verification Pass
              </p>
            </div>
          </div>

          {/* PRINT BUTTON */}

          <button
            className="hover-lift mobile-full no-print"
            onClick={() => {
              setSessionCount((prev) => prev + 1);

              setTimeout(() => {
                window.print();
              }, 150);
            }}
            style={{
              width: '100%',
              maxWidth: '500px',
              marginTop: '25px',
              padding: '18px',
              border: 'none',
              borderRadius: '16px',
              background:
                'linear-gradient(135deg,#0B1F4D 0%,#16357A 45%,#C8A951 100%)',
              color: '#fff',
              fontSize: '16px',
              fontWeight: '800',
              cursor: 'pointer',
              boxShadow: '0 20px 40px rgba(0,0,0,.25)',
            }}
          >
            🖨️ Commit & Print Institutional Pass
          </button>

          {/* COUNTER */}

          <div
            className="no-print"
            style={{
              marginTop: '15px',
              color: '#cbd5e1',
              fontSize: '13px',
              fontWeight: '700',
            }}
          >
            Daily Generated Tokens: {sessionCount}
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================
// INPUT
// =========================

function Input({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <label style={labelStyle}>{label}</label>

      <input value={value} onChange={onChange} style={inputStyle} />
    </div>
  );
}

// =========================
// SECTION TITLE
// =========================

function SectionTitle({ title }) {
  return (
    <div
      style={{
        marginBottom: '20px',
        marginTop: '15px',
        color: '#0B1F4D',
        fontWeight: '900',
        fontSize: '16px',
        borderBottom: '2px solid #e2e8f0',
        paddingBottom: '10px',
        letterSpacing: '0.4px',
      }}
    >
      {title}
    </div>
  );
}

// =========================
// TABLE ROW
// =========================

function TableRow({ left, right }) {
  return (
    <tr>
      <td
        style={{
          padding: '10px 0',
          color: '#64748b',
          fontWeight: '700',
          width: '45%',
        }}
      >
        {left}
      </td>

      <td
        style={{
          padding: '10px 0',
          textAlign: 'right',
          color: '#0f172a',
          fontWeight: '800',
        }}
      >
        {right}
      </td>
    </tr>
  );
}

// =========================
// STYLES
// =========================

const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  fontWeight: '700',
  color: '#334155',
  fontSize: '14px',
};

const inputStyle = {
  width: '100%',
  padding: '13px 14px',
  borderRadius: '14px',
  border: '1px solid #cbd5e1',
  fontSize: '14px',
  background: '#fff',
  transition: 'all .2s ease',
};
