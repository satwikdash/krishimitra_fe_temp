import { useState, useRef, useEffect } from 'react'
import './App.css'
import soilNormal from './soil_normal.svg'
import clouds from './clouds.svg'
import rainDrops from './placidplace-drops-13474.gif'
import navbarBottomBorder from './navbar-bottom-border.svg'
import pond from './pond.svg'

function App() {
  const today = new Date().getDate();
  const [selectedDate, setSelectedDate] = useState(today);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const sliderRef = useRef(null);
  const isUserScrolling = useRef(false);
  const scrollTimeout = useRef(null);

  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

  const fullText = "Hello! I am your KrishiBot. Your soil moisture is stable at 42%, and light rain is expected today. How can I assist with your irrigation or harvest planning?";

  // Triple the array so we can scroll infinitely in both directions
  const dates = Array.from({ length: daysInMonth * 3 }, (_, i) => (i % daysInMonth) + 1);

  // Auto-scroll to today's date on mount
  useEffect(() => {
    if (sliderRef.current) {
      const items = sliderRef.current.querySelectorAll('.date-item');
      // Scroll to the middle repetition of today's date
      const targetIndex = daysInMonth + today - 1;
      if (items[targetIndex]) {
        // Use auto behavior instead of smooth so it jumps instantly without animation
        items[targetIndex].scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'center' });
      }
    }
  }, [today, daysInMonth]);

  // Typewriter effect for Chatbot
  useEffect(() => {
    if (isChatOpen) {
      let i = 0;
      setDisplayText('');
      const interval = setInterval(() => {
        setDisplayText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }
  }, [isChatOpen]);

  // Scroll the date at the given 1-based date number into center
  const scrollToDate = (date) => {
    if (!sliderRef.current) return;
    const items = sliderRef.current.querySelectorAll('.date-item');
    const targetIndex = daysInMonth + date - 1; // use the 2nd repetition
    if (items[targetIndex]) {
      isUserScrolling.current = false;
      items[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  // Only fire when user is manually scrolling (not from programmatic scroll)
  const handleScroll = () => {
    if (!sliderRef.current) return;

    // Mark that a user scroll is happening; clear after it settles
    isUserScrolling.current = true;
    clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      isUserScrolling.current = false;
    }, 150);

    const slider = sliderRef.current;
    const sliderRect = slider.getBoundingClientRect();
    const sliderCenter = sliderRect.left + sliderRect.width / 2;

    const items = slider.querySelectorAll('.date-item');
    let closestDate = selectedDate;
    let minDistance = Infinity;

    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      const itemCenter = rect.left + rect.width / 2;
      const distance = Math.abs(itemCenter - sliderCenter);

      if (distance < minDistance) {
        minDistance = distance;
        const dateNum = parseInt(item.querySelector('.date-number').innerText);
        closestDate = dateNum;
      }
    });

    if (closestDate !== selectedDate) {
      setSelectedDate(closestDate);
    }
  };

  const handleDateClick = (date, index) => {
    setSelectedDate(date);
    // Scroll the exact clicked item into center
    if (sliderRef.current) {
      const items = sliderRef.current.querySelectorAll('.date-item');
      if (items[index]) {
        items[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  return (
    <>
      <div className="navbar">
        <div className="brand-logo">
          <div className="brand-text">
            <span className="brand-krishi">Krishi</span><span className="brand-mitra">Mitra</span>
          </div>
        </div>
        <div className="hamburger">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <line x1="5" y1="7" x2="19" y2="7"></line>
            <line x1="5" y1="12" x2="15" y2="12"></line>
            <line x1="5" y1="17" x2="19" y2="17"></line>
          </svg>
        </div>
      </div>
      <img src={navbarBottomBorder} alt="navbar bottom border" className="navbar-bottom-border" />
      <main className="dashboard-content">
        <section className="hero-section">
          <div className="hero">
            {/* Layer 1: Rain - behind everything */}
            <img src={rainDrops} alt="rain" className="rain-gif" />
            {/* Layer 2: Clouds - above rain */}
            <img src={clouds} alt="clouds" className="clouds-img" />
            {/* Layer 3: Soil - at the very bottom, above rain */}
            <img src={soilNormal} alt="soil" className="soil-img" />

            {/* Hero Overlays: Weather & Soil Widgets */}
            <div className="hero-widget weather-widget">
              <div className="widget-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e65100" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path>
                  <path d="M11.5 7v6"></path>
                  <circle cx="11.5" cy="16.5" r="1.5"></circle>
                </svg>
              </div>
              <div className="widget-info">
                <div className="widget-val">24°C</div>
                <div className="widget-label">Continuous Rain</div>
              </div>
            </div>

            <div className="hero-widget soil-widget">
              <div className="widget-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2e7d32" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                </svg>
              </div>
              <div className="widget-info">
                <div className="widget-val">42%</div>
                <div className="widget-label">Moist • 18°C</div>
              </div>
            </div>
          </div>
        </section>

        <section className="timeline-section">
          <div className="section-divider"></div>
          <div className="date-slider-wrapper">
            <div className="date-slider-header">
              <div className="month-year">{now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
              <div className="slider-hint">Pick a date to view past conditions</div>
            </div>
            <div className="date-slider" ref={sliderRef} onScroll={handleScroll}>
              {dates.map((date, index) => {
                const dayName = new Date(now.getFullYear(), now.getMonth(), date).toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
                const isToday = date === today && index >= daysInMonth && index < daysInMonth * 2;

                let distance = Math.abs(selectedDate - date);
                if (distance > daysInMonth / 2) distance = daysInMonth - distance;

                let className = "date-item";
                if (distance === 0) className += " active-date";
                else if (distance === 1) className += " near-date";
                else className += " far-date";

                return (
                  <div
                    key={`${date}-${index}`}
                    className={className}
                    onClick={() => handleDateClick(date, index)}
                  >
                    <div className="day-label">{dayName}</div>
                    <div className="date-number">{date}</div>
                    {isToday && <div className="today-marker">TODAY</div>}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="section-divider"></div>
        </section>

        <section className="insights-section">
          <div className="section-header">
            <h2 className="section-title">Farm Insights</h2>
            <p className="section-subtitle">Real-time status & metrics</p>
          </div>
          <div className="updates">
            <div className="update-heading">Recent Activity</div>

            <div className="card card-weather">
              <div className="card-top">
                <div className="card-label"><span className="card-dot dot-blue"></span> Weather Forecast</div>
                <span className="card-badge badge-rain">🌧 Rain</span>
              </div>
              <div className="card-metric">24°C</div>
              <div className="card-desc">Light showers expected throughout today. Wind from North-East.</div>
              <div className="card-row">
                <div className="card-chip">💧 Humidity 82%</div>
                <div className="card-chip">🌬 Wind 12 km/h</div>
              </div>
            </div>

            <div className="card card-soil">
              <div className="card-top">
                <div className="card-label"><span className="card-dot dot-green"></span> Soil Health</div>
                <span className="card-badge badge-good">✅ Good</span>
              </div>
              <div className="card-metric">pH 6.8</div>
              <div className="card-desc">Soil moisture at optimal levels for current crop stage</div>
              <div className="card-row">
                <div className="card-chip">💧 Moisture 42%</div>
                <div className="card-chip">🌡 Temp 28°C</div>
              </div>
            </div>

            <div className="card card-advisory">
              <div className="card-top">
                <div className="card-label"><span className="card-dot dot-amber"></span> Advisory</div>
                <span className="card-badge badge-action">⚡ Action</span>
              </div>
              <div className="card-metric">Irrigate</div>
              <div className="card-desc">Your wheat crop needs irrigation in the next 24 hours</div>
              <div className="card-row">
                <div className="card-chip">📅 Fertilise: 3 days</div>
                <div className="card-chip">🌾 Wheat stage 3</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <img src={pond} className="footer-pond" alt="pond" />
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand-krishi">Krishi</span><span className="brand-mitra">Mitra</span>
          </div>
          <div className="footer-links">
            <a href="#about" className="footer-link">About</a>
            <a href="#privacy" className="footer-link">Privacy</a>
            <a href="#terms" className="footer-link">Terms</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>
          <div className="footer-copyright">
            © 2026 KrishiMitra. Empowering Indian Farmers.
          </div>
        </div>
      </footer>

      {/* Chatbot FAB & Plants Container */}
      {!isChatOpen && (
        <div className="chatbot-container">
          {/* Plants are siblings to the button so they can be layered BEHIND it using z-index */}
          <div className="chatbot-plant plant-1">
            <div className="plant-stem"></div>
            <div className="plant-flower">🌸</div>
          </div>
          <div className="chatbot-plant plant-2">
            <div className="plant-stem"></div>
            <div className="plant-flower">🌻</div>
          </div>
          <div className="chatbot-plant plant-3">
            <div className="plant-stem"></div>
            <div className="plant-flower">🌷</div>
          </div>

          <button className="chatbot-fab" title="Chat with KrishiBot" onClick={() => setIsChatOpen(true)}>
            <div className="chatbot-fab-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8V4H8"></path>
                <rect width="16" height="12" x="4" y="8" rx="2"></rect>
                <path d="M2 14h2"></path>
                <path d="M20 14h2"></path>
                <path d="M15 13v2"></path>
                <path d="M9 13v2"></path>
              </svg>
            </div>
          </button>
        </div>
      )}

      {/* Voice Chat Overlay */}
      {isChatOpen && (
        <div className="voice-chat-overlay">
          <button className="close-chat" onClick={() => setIsChatOpen(false)}>×</button>

          <div className="voice-visualizer">
            <div className="nebula-blob"></div>
            <div className="frequency-bars">
              {[...Array(9)].map((_, i) => (
                <div key={i} className={`freq-bar bar-${i + 1}`}></div>
              ))}
            </div>
          </div>

          <div className="chat-text-container">
            <div className="flowing-text">{displayText}<span className="cursor">|</span></div>
          </div>

          <div className="bot-status">
            <span className="status-dot"></span> KrishiBot is listening...
          </div>
        </div>
      )}
    </>
  )
}

export default App
