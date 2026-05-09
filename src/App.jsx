import { useState } from "react";

const COLORS = {
  bg: "#131824",
  card: "#1e2535",
  cardBorder: "#2e3548",
  orange: "#e8701a",
  orangeLight: "#f0894a",
  sand: "#c4a882",
  sandLight: "#d4bc9a",
  slate: "#4a5568",
  text: "#f0ede8",
  textMuted: "#9aa0b0",
  success: "#48bb78",
  warning: "#f6ad55",
  danger: "#fc8181",
  gold: "#f6c90e",
};

const TRIP_DATA = [
  {
    day: 1,
    date: "25 במאי, 2026",
    title: "יום 1 – פיניקס ➔ ווינסלו",
    subtitle: "דרך סדונה ופלאגסטאף",
    totalMiles: 220,
    totalHours: "~4.5 שעות נסיעה",
    memorial: true,
    legs: [
      { from: "פיניקס", to: "סדונה", miles: 120, hours: 2.0, mapQ: "Sedona,AZ", breakAfter: true },
      { from: "סדונה", to: "פלאגסטאף", miles: 30, hours: 0.8, mapQ: "Flagstaff,AZ", breakAfter: false },
      { from: "פלאגסטאף", to: "ווינסלו", miles: 70, hours: 1.2, mapQ: "Winslow,AZ", breakAfter: false },
    ],
    lodging: {
      name: "Best Western Plus Winslow",
      stars: 4.6,
      reviews: 1450,
      price: "$85/לילה",
      phone: "+1-928-289-4638",
      mapQ: "Best+Western+Winslow+AZ",
      bookUrl: "https://www.tripadvisor.com/Hotels-g31405-Winslow_Arizona-Hotels.html",
    },
    dining: [
      {
        name: "RelicRoad Brewing Co.",
        stars: 4.6,
        reviews: 922,
        price: "$$",
        phone: "+1-928-289-3972",
        mapQ: "RelicRoad+Brewing+Winslow+AZ",
        bookUrl: "https://www.tripadvisor.com/Restaurant_Review-g31405-d12644267-Reviews-RelicRoad_Brewing_Company-Winslow_Arizona.html",
      },
    ],
    tip: "🎸 אל תשכחו להצטלם ב-Standin' on the Corner Park בווינסלו!",
  },
  {
    day: 2,
    date: "26 במאי, 2026",
    title: "יום 2 – ווינסלו ➔ אלבקרקי",
    subtitle: "דרך יער המאובן וגאלופ",
    totalMiles: 270,
    totalHours: "~4.5 שעות נסיעה",
    legs: [
      { from: "ווינסלו", to: "הפארק המאובן", miles: 75, hours: 1.2, mapQ: "Petrified+Forest+National+Park", breakAfter: true },
      { from: "הפארק המאובן", to: "גאלופ", miles: 95, hours: 1.5, mapQ: "Gallup,NM", breakAfter: true },
      { from: "גאלופ", to: "אלבקרקי", miles: 100, hours: 1.6, mapQ: "Albuquerque,NM", breakAfter: false },
    ],
    lodging: {
      name: "Drury Inn & Suites Albuquerque",
      stars: 4.7,
      reviews: 2432,
      price: "$89/לילה",
      phone: "+1-505-341-3600",
      mapQ: "Drury+Inn+Albuquerque+NM",
      bookUrl: "https://www.tripadvisor.com/Hotel_Review-g60933-d224345-Reviews-Drury_Inn_Suites_Albuquerque_North-Albuquerque_New_Mexico.html",
    },
    dining: [
      {
        name: "66 Diner",
        stars: 4.5,
        reviews: 2840,
        price: "$",
        phone: "+1-505-247-1421",
        mapQ: "66+Diner+Albuquerque+NM",
        bookUrl: "https://www.tripadvisor.com/Restaurant_Review-g60933-d435096-Reviews-66_Diner-Albuquerque_New_Mexico.html",
      },
    ],
    tip: "🌵 בגאלופ מומלץ לעצור ב-Richardson Trading Post לאומנות אינדיאנית.",
  },
  {
    day: 3,
    date: "27 במאי, 2026",
    title: "יום 3 – אלבקרקי ➔ אמרילו",
    subtitle: "דרך סנטה רוזה וטוקומקארי",
    totalMiles: 290,
    totalHours: "~5 שעות נסיעה",
    legs: [
      { from: "אלבקרקי", to: "סנטה רוזה", miles: 115, hours: 1.8, mapQ: "Santa+Rosa,NM", breakAfter: true },
      { from: "סנטה רוזה", to: "טוקומקארי", miles: 60, hours: 1.0, mapQ: "Tucumcari,NM", breakAfter: true },
      { from: "טוקומקארי", to: "אמרילו", miles: 115, hours: 1.8, mapQ: "Amarillo,TX", breakAfter: false },
    ],
    lodging: {
      name: "Sleep Inn & Suites Amarillo",
      stars: 4.5,
      reviews: 875,
      price: "$78/לילה",
      phone: "+1-806-353-5100",
      mapQ: "Sleep+Inn+Amarillo+TX",
      bookUrl: "https://www.tripadvisor.com/Hotel_Review-g30155-d652924-Reviews-Sleep_Inn_Suites_West-Amarillo_Texas.html",
    },
    dining: [
      {
        name: "The Big Texan Steak Ranch",
        stars: 4.5,
        reviews: 9600,
        price: "$$",
        phone: "+1-806-372-6000",
        mapQ: "Big+Texan+Steak+Ranch+Amarillo",
        bookUrl: "https://www.tripadvisor.com/Restaurant_Review-g30155-d435111-Reviews-The_Big_Texan_Steak_Ranch-Amarillo_Texas.html",
      },
    ],
    tip: "🚗 אל תשכחו להביא ספריי צבע לקאדילק ראנץ' (ממש לפני אמרילו)!",
  },
  {
    day: 4,
    date: "28 במאי, 2026",
    title: "יום 4 – אמרילו ➔ אוקלהומה סיטי",
    subtitle: "דרך פאלו דורו וקלינטון",
    totalMiles: 260,
    totalHours: "~4.5 שעות נסיעה",
    legs: [
      { from: "אמרילו", to: "קניון פאלו דורו", miles: 30, hours: 0.6, mapQ: "Palo+Duro+Canyon", breakAfter: true },
      { from: "קניון פאלו דורו", to: "קלינטון", miles: 145, hours: 2.2, mapQ: "Clinton,OK", breakAfter: true },
      { from: "קלינטון", to: "אוקלהומה סיטי", miles: 85, hours: 1.3, mapQ: "Oklahoma+City,OK", breakAfter: false },
    ],
    lodging: {
      name: "Hampton Inn & Suites OKC",
      stars: 4.6,
      reviews: 1120,
      price: "$89/לילה",
      phone: "+1-405-232-3600",
      mapQ: "Hampton+Inn+Bricktown+OKC",
      bookUrl: "https://www.tripadvisor.com/Hotel_Review-g51560-d576180-Reviews-Hampton_Inn_Suites_Oklahoma_City_Bricktown-Oklahoma_City_Oklahoma.html",
    },
    dining: [
      {
        name: "Tucker's Onion Burgers",
        stars: 4.6,
        reviews: 865,
        price: "$",
        phone: "+1-405-609-3333",
        mapQ: "Tuckers+Onion+Burgers+OKC",
        bookUrl: "https://www.tripadvisor.com/Restaurant_Review-g51560-d2358826-Reviews-Tucker_s_Onion_Burgers-Oklahoma_City_Oklahoma.html",
      },
    ],
    tip: "🏛️ המוזיאון בקלינטון (Route 66 Museum) הוא חובה לחובבי נוסטלגיה.",
  },
  {
    day: 5,
    date: "29 במאי, 2026",
    title: "יום 5 – אוקלהומה סיטי ➔ יוריקה ספרינגס",
    subtitle: "דרך טולסה וסילואם ספרינגס",
    totalMiles: 240,
    totalHours: "~4.5 שעות נסיעה",
    legs: [
      { from: "אוקלהומה סיטי", to: "טולסה", miles: 105, hours: 1.6, mapQ: "Tulsa,OK", breakAfter: true },
      { from: "טולסה", to: "סילואם ספרינגס", miles: 80, hours: 1.3, mapQ: "Siloam+Springs,AR", breakAfter: true },
      { from: "סילואם ספרינגס", to: "יוריקה ספרינגס", miles: 55, hours: 1.2, mapQ: "Eureka+Springs,AR", breakAfter: false },
    ],
    lodging: {
      name: "Best Western Inn of the Ozarks",
      stars: 4.5,
      reviews: 2150,
      price: "$92/לילה",
      phone: "+1-479-253-9768",
      mapQ: "Best+Western+Inn+Ozarks+Eureka+Springs",
      bookUrl: "https://www.tripadvisor.com/Hotel_Review-g34031-d114006-Reviews-Best_Western_Inn_of_the_Ozarks-Eureka_Springs_Arkansas.html",
    },
    dining: [
      {
        name: "Mud Street Cafe",
        stars: 4.6,
        reviews: 2410,
        price: "$",
        phone: "+1-479-253-6733",
        mapQ: "Mud+Street+Cafe+Eureka+Springs",
        bookUrl: "https://www.tripadvisor.com/Restaurant_Review-g34031-d484196-Reviews-Mud_Street_Cafe-Eureka+Springs_Arkansas.html",
      },
    ],
    tip: "🏁 סיום המסע! יוריקה ספרינגס היא פנינה ויקטוריאנית. תיהנו!",
  },
];

function StarRating({ stars, reviews }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ color: COLORS.gold, fontSize: 16 }}>
        {"★".repeat(Math.floor(stars))}
        {stars % 1 >= 0.5 ? "½" : ""}
      </span>
      <span style={{ color: COLORS.textMuted, fontSize: 13 }}>
        ({stars}) · {reviews.toLocaleString()} ביקורות
      </span>
    </div>
  );
}

function ActionButton({ href, icon, text, bgColor }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
        background: bgColor, color: "#fff", borderRadius: 10,
        padding: "12px 16px", fontSize: 15, fontWeight: 700,
        textDecoration: "none", flex: 1, textAlign: "center", minHeight: 48
      }}
    >
      <span>{icon}</span> {text}
    </a>
  );
}

function SOSButton() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button
        onClick={() => setShow(true)}
        style={{
          position: "fixed", bottom: 24, left: 24, zIndex: 1000,
          background: COLORS.danger, color: "#fff", border: "none",
          borderRadius: "50%", width: 68, height: 68, fontSize: 24,
          boxShadow: "0 8px 32px rgba(252,129,129,0.5)", cursor: "pointer",
        }}
      >🆘</button>
      {show && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 1001,
          display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        }}>
          <div style={{
            background: COLORS.bg, border: `2px solid ${COLORS.danger}`, borderRadius: 20,
            padding: 30, maxWidth: 360, width: "100%", direction: "rtl",
          }}>
            <h2 style={{ color: COLORS.danger, fontSize: 26, marginBottom: 20, textAlign: "center" }}>חירום ועזרה</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <a href="tel:911" style={{ background: COLORS.danger, color: "#fff", borderRadius: 12, padding: "16px", textAlign: "center", fontSize: 20, fontWeight: 900, textDecoration: "none" }}>📞 חייג 911 (חירום)</a>
              <a href="tel:18004AAAHELP" style={{ background: COLORS.slate, color: "#fff", borderRadius: 12, padding: "14px", textAlign: "center", fontSize: 16, fontWeight: 700, textDecoration: "none" }}>🚗 AAA (תקלת רכב)</a>
              <a href="https://www.google.com/maps/search/hospital+near+me" target="_blank" rel="noopener noreferrer" style={{ background: "#2c5282", color: "#fff", borderRadius: 12, padding: "14px", textAlign: "center", fontSize: 16, fontWeight: 700, textDecoration: "none" }}>🏥 בית חולים קרוב</a>
            </div>
            <button onClick={() => setShow(false)} style={{ marginTop: 24, width: "100%", background: "transparent", color: COLORS.textMuted, border: "none", fontSize: 16, cursor: "pointer" }}>סגור</button>
          </div>
        </div>
      )}
    </>
  );
}

export default function App() {
  const [activeDay, setActiveDay] = useState(0);
  const [checked, setChecked] = useState({});
  const day = TRIP_DATA[activeDay];
  const nextLeg = day.legs.find((_, i) => !checked[`day${activeDay}_leg${i}`]) || day.legs[day.legs.length - 1];

  const toggleCheck = (key) => setChecked(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div dir="rtl" style={{ background: COLORS.bg, minHeight: "100vh", color: COLORS.text, paddingBottom: 100, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* Dashboard Header */}
      <div style={{ background: "#0f1520", padding: "20px", position: "sticky", top: 0, zIndex: 100, borderBottom: `4px solid ${COLORS.orange}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.orange, fontWeight: 900, fontSize: 14, marginBottom: 15 }}>
          <span>🛣️ ROUTE 66 NAV-MASTER</span>
          <span>מאי 2026</span>
        </div>
        
        <div style={{ textAlign: "center" }}>
          <div style={{ color: COLORS.textMuted, fontSize: 13 }}>היעד הבא</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.sand, margin: "4px 0" }}>{nextLeg.to}</div>
          <div style={{ fontSize: 64, fontWeight: 900, color: COLORS.orange, lineHeight: 1 }}>{nextLeg.miles}</div>
          <div style={{ color: COLORS.textMuted, fontSize: 14 }}>מייל לסיום השלב</div>
        </div>
      </div>

      {/* Day Navigation */}
      <div style={{ display: "flex", gap: 10, padding: "15px", overflowX: "auto", background: "#131824" }}>
        {TRIP_DATA.map((d, i) => (
          <button
            key={i}
            onClick={() => setActiveDay(i)}
            style={{
              flex: "0 0 auto", padding: "12px 20px", borderRadius: 12, border: "none",
              background: activeDay === i ? COLORS.orange : COLORS.card,
              color: activeDay === i ? "#fff" : COLORS.textMuted,
              fontWeight: 700, fontSize: 15, cursor: "pointer"
            }}
          >יום {d.day}</button>
        ))}
      </div>

      <div style={{ padding: "20px" }}>
        <h1 style={{ margin: "0 0 4px 0", color: "#ffffff" }}>{day.title}</h1>
        <p style={{ color: COLORS.orange, fontWeight: 700, margin: "0 0 4px 0", fontSize: 15 }}>סה"כ: {day.totalMiles} מייל · {day.totalHours}</p>
        <p style={{ color: COLORS.sandLight, margin: "0 0 20px 0" }}>{day.subtitle} | {day.date}</p>
        
        {day.memorial && (
          <div style={{ background: "rgba(246,173,85,0.1)", border: `1px solid ${COLORS.warning}`, padding: 12, borderRadius: 10, color: COLORS.warning, fontSize: 14, marginBottom: 20 }}>
            ⚠️ Memorial Day Weekend - צפוי עומס רב בדרכים.
          </div>
        )}

        {/* Legs Section */}
        <h3 style={{ color: COLORS.orange, marginBottom: 15 }}>🚗 שלבי הנסיעה</h3>
        {day.legs.map((leg, i) => {
          const key = `day${activeDay}_leg${i}`;
          const isDone = checked[key];
          return (
            <div key={i} style={{ marginBottom: 15 }}>
              <div style={{ background: COLORS.card, padding: 18, borderRadius: 15, border: `1px solid ${isDone ? COLORS.success : COLORS.cardBorder}`, opacity: isDone ? 0.6 : 1, transition: "all 0.2s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 800 }}>{leg.from} ➔ {leg.to}</div>
                    <div style={{ color: COLORS.textMuted }}>{leg.miles} מייל · כ-{leg.hours} שעות</div>
                  </div>
                  <button onClick={() => toggleCheck(key)} style={{ width: 44, height: 44, borderRadius: 10, border: "none", background: isDone ? COLORS.success : COLORS.slate, color: "#fff", fontSize: 20, cursor: "pointer", transition: "all 0.2s" }}>
                    {isDone ? "✓" : "○"}
                  </button>
                </div>
                <ActionButton href={`https://www.google.com/maps/dir/?api=1&destination=${leg.mapQ}`} icon="🗺️" text="ניווט ליעד" bgColor="#1a73e8" />
              </div>
              {leg.breakAfter && !isDone && (
                <div style={{ textAlign: "center", padding: "10px", color: COLORS.sand, fontSize: 14 }}>☕ זמן לעצירת מנוחה (שעתיים נסיעה)</div>
              )}
            </div>
          );
        })}

        {/* Tip */}
        <div style={{ background: "rgba(232,112,26,0.08)", border: `1px solid ${COLORS.orange}33`, borderRadius: 12, padding: "14px 16px", marginBottom: 20, color: COLORS.sandLight, fontSize: 15 }}>
          {day.tip}
        </div>

        {/* Dining & Lodging */}
        <h3 style={{ color: COLORS.orange, marginTop: 10, marginBottom: 15 }}>🍽️ אוכל ולינה</h3>
        {day.dining.map((d, i) => (
          <div key={i} style={{ background: COLORS.card, padding: 18, borderRadius: 15, marginBottom: 15, border: `1px solid ${COLORS.cardBorder}` }}>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{d.name}</div>
            <StarRating stars={d.stars} reviews={d.reviews} />
            <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
              <ActionButton href={`https://www.google.com/maps/search/${d.mapQ}`} icon="🗺️" text="ניווט" bgColor="#1a73e8" />
              <ActionButton href={`tel:${d.phone}`} icon="📞" text="התקשר" bgColor={COLORS.success} />
            </div>
          </div>
        ))}

        <div style={{ background: COLORS.card, padding: 20, borderRadius: 15, border: `2px solid ${COLORS.orange}`, marginTop: 10 }}>
          <div style={{ color: COLORS.orange, fontWeight: 800, marginBottom: 5 }}>🏨 לינה בסוף היום</div>
          <div style={{ fontSize: 20, fontWeight: 900 }}>{day.lodging.name}</div>
          <StarRating stars={day.lodging.stars} reviews={day.lodging.reviews} />
          <div style={{ fontSize: 18, color: COLORS.success, fontWeight: 800, margin: "10px 0" }}>{day.lodging.price}</div>
          <div style={{ display: "flex", gap: 8, marginTop: 15 }}>
            <ActionButton href={`https://www.google.com/maps/search/${day.lodging.mapQ}`} icon="🗺️" text="ניווט" bgColor="#1a73e8" />
            <ActionButton href={day.lodging.bookUrl} icon="📋" text="הזמנה" bgColor={COLORS.orange} />
          </div>
        </div>
      </div>

      <SOSButton />
    </div>
  );
}