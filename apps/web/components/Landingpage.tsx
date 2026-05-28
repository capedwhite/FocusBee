'use client';
import './landing.css';
import TopNavbar from './topnavbar';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path fillRule="evenodd" clipRule="evenodd" d="M13.3659 4.2344C13.6782 4.5468 13.6782 5.0532 13.3659 5.3656L6.96593 11.7656C6.65353 12.0779 6.14713 12.0779 5.83473 11.7656L2.63473 8.5656C2.33155 8.25169 2.33588 7.75273 2.64447 7.44414C2.95306 7.13556 3.45202 7.13122 3.76593 7.4344L6.40033 10.0688L12.2347 4.2344C12.5471 3.92209 13.0535 3.92209 13.3659 4.2344Z" fill="#71B8FF" />
  </svg>
);

export default function LandingPage() {
  return (
    <div>
      <TopNavbar />

      {/* ── HERO SECTION ── */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2.5375 4.13765C3.7871 2.88842 5.8127 2.88842 7.0623 4.13765L7.9999 5.07445L8.9375 4.13765C9.74094 3.30579 10.9307 2.97217 12.0495 3.26502C13.1683 3.55786 14.0421 4.43161 14.3349 5.55042C14.6278 6.66924 14.2942 7.85901 13.4623 8.66245L7.9999 14.1256L2.5375 8.66245C1.28828 7.41285 1.28828 5.38725 2.5375 4.13765Z" fill="#71B8FF" />
              </svg>
              <span className="hero-badge-text">Built for ADHD brains.</span>
            </div>

            <div className="hero-heading-group">
              <h1 className="hero-heading-dark">Focus better.<br />Stress less.</h1>
              <div className="hero-heading-blue-row">
                <span className="hero-heading-blue">Get more done.</span>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="hero-star-icon">
                  <path d="M16.0003 2.6665L19.2003 12.2665H29.3337L21.2003 18.1332L24.267 27.9998L16.0003 21.9998L7.73366 27.9998L10.8003 18.1332L2.66699 12.2665H12.8003L16.0003 2.6665Z" fill="#BFDBFE" />
                </svg>
              </div>
            </div>

            <p className="hero-subtitle">
              StudyFlow is your all-in-one productivity companion. Plan tasks, focus with smart tools, and build habits that actually stick.
            </p>

            <div className="hero-cta-row">
              <button className="btn-primary-hero">Start Free – No Credit Card</button>
              <button className="btn-secondary-hero">
                <div className="play-icon-wrapper">
                  <div className="play-triangle"></div>
                </div>
                Watch Demo
              </button>
            </div>

            <div className="hero-trust-badges">
              <div className="trust-badge-item">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 10L9.16667 11.6667L12.5 8.33333M17.5 10C17.5 14.1394 14.1394 17.5 10 17.5C5.86064 17.5 2.5 14.1394 2.5 10C2.5 5.86064 5.86064 2.5 10 2.5C14.1394 2.5 17.5 5.86064 17.5 10H7.5" stroke="#93C5FD" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="trust-badge-label">ADHD-friendly</span>
              </div>
              <div className="trust-badge-item">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M8.0525 14.1667H11.9467M10 2.5V3.33333M15.3033 4.69667L14.7142 5.28583M17.5 10H16.6667M3.33333 10H2.5M5.28583 5.28583L4.69667 4.69667M7.05333 12.9467C5.42646 11.3194 5.4267 8.68138 7.05385 7.05437C8.68101 5.42736 11.319 5.42736 12.9461 7.05437C14.5733 8.68138 14.5735 11.3194 12.9467 12.9467L12.49 13.4025C11.9627 13.9299 11.6666 14.6451 11.6667 15.3908V15.8333C11.6667 16.7532 10.9199 17.5 10 17.5C9.08014 17.5 8.33333 16.7532 8.33333 15.8333V15.3908C8.33333 14.645 8.03667 13.9292 7.51 13.4025L7.05333 12.9467Z" stroke="#93C5FD" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="trust-badge-label">Backed by science</span>
              </div>
              <div className="trust-badge-item">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3.17212 5.17194C4.73412 3.61041 7.26612 3.61041 8.82812 5.17194L10.0001 6.34294L11.1721 5.17194C12.1764 4.13211 13.6636 3.71509 15.0622 4.08115C16.4607 4.44721 17.5528 5.53939 17.9189 6.93791C18.285 8.33642 17.8679 9.82364 16.8281 10.8279L10.0001 17.6569L3.17212 10.8279C1.61059 9.26594 1.61059 6.73393 3.17212 5.17194Z" fill="#93C5FD" />
                </svg>
                <span className="trust-badge-label">Loved by 10,000+ students</span>
              </div>
            </div>
          </div>

          <div className="hero-image-group">
            <img
              src="/student1.png"
              alt="Students studying"
              className="hero-img-main"
            />
                 <img
              src="/student2.png"
              alt="Students studying"
              className="hero-img-main"
            />
                     <img
              src="/student3.png"
              alt="Students studying"
              className="hero-img-main"
            />
            <img
              src="/topbrain.png"
              alt="Brain mascot with book"
              className="hero-img-mascot"
            />
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/0998bb7bca0174b9a25486e8bc4b740e3bd23da9?width=352"
              alt="Study session popup"
              className="hero-popup-card"
            />
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <section className="social-proof-section">
        <p className="social-proof-label">Trusted by students from</p>
        <div className="university-list">
          <span className="university-name">Stanford University</span>
          <span className="university-name">Berkeley</span>
          <span className="university-name">UNIVERSITY of CHICAGO</span>
          <span className="university-name">UCLA</span>
          <span className="university-name">NYU</span>
          <span className="university-name">MIT</span>
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section className="features-section" id="features">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Everything you need to thrive with ADHD</h2>
            <div className="section-underline"></div>
          </div>

          <div className="features-grid">
            {/* Card 1 – Plan Without Overwhelm */}
            <div className="feature-card">
              <div className="feature-icon-box feature-icon-blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 5H7C5.89617 5 5 5.89617 5 7V19C5 20.1038 5.89617 21 7 21H17C18.1038 21 19 20.1038 19 19V7C19 5.89617 18.1038 5 17 5H15M9 5C9 6.10383 9.89617 7 11 7H13C14.1038 7 15 6.10383 15 5M9 5C9 3.89617 9.89617 3 11 3H13C14.1038 3 15 3.89617 15 5M9 14L11 16L15 12" stroke="#71B8FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="feature-card-title">Plan Without Overwhelm</h3>
              <p className="feature-card-desc">Break tasks down, prioritize with ease, and stay on track.</p>
              <div className="feature-card-preview">
                <div className="feature-task-row">
                  <div className="feature-task-label">
                    <div className="task-dot task-dot-blue"></div>
                    <span className="task-row-text">To Do</span>
                  </div>
                  <span className="task-count">6</span>
                </div>
                <div className="feature-task-row">
                  <div className="feature-task-label">
                    <div className="task-dot task-dot-yellow"></div>
                    <span className="task-row-text">In Progress</span>
                  </div>
                  <span className="task-count">3</span>
                </div>
                <div className="feature-task-row">
                  <div className="feature-task-label">
                    <div className="task-dot task-dot-green"></div>
                    <span className="task-row-text">Done</span>
                  </div>
                  <span className="task-count">9</span>
                </div>
              </div>
            </div>

            {/* Card 2 – Focus That Works */}
            <div className="feature-card">
              <div className="feature-icon-box feature-icon-green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 8V12L15 15M21 12C21 16.9672 16.9672 21 12 21C7.03276 21 3 16.9672 3 12C3 7.03276 7.03276 3 12 3C16.9672 3 21 7.03276 21 12Z" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="feature-card-title">Focus That Works</h3>
              <p className="feature-card-desc">Smart timers, distraction-free modes, and ADHD-friendly techniques.</p>
              <div className="pomodoro-preview">
                <span className="pomodoro-label">Pomodoro</span>
                <span className="pomodoro-time">25:00</span>
                <div className="pomodoro-play-btn">
                  <div className="pomodoro-play-triangle"></div>
                </div>
              </div>
            </div>

            {/* Card 3 – Stay Motivated */}
            <div className="feature-card">
              <div className="feature-icon-box feature-icon-orange">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M13 10V3L4 14H11V21L20 10H13Z" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="feature-card-title">Stay Motivated</h3>
              <p className="feature-card-desc">Track progress, build streaks, and celebrate small wins.</p>
              <div className="streak-preview">
                <span className="streak-label">Current Streak</span>
                <div className="streak-row">
                  <span className="streak-days">12 days</span>
                  <span className="streak-emoji">🔥</span>
                </div>
                <div className="streak-bar-track">
                  <div className="streak-bar-fill"></div>
                </div>
              </div>
            </div>

            {/* Card 4 – Study Together */}
            <div className="feature-card">
              <div className="feature-icon-box feature-icon-purple">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 4.35393C13.1004 3.10639 14.8581 2.67013 16.4141 3.25833C17.9702 3.84654 18.9998 5.33641 18.9998 6.99993C18.9998 8.66345 17.9702 10.1533 16.4141 10.7415C14.8581 11.3297 13.1004 10.8935 12 9.64593M15 20.9999H3V19.9999C3 16.6884 5.68851 13.9999 9 13.9999C12.3115 13.9999 15 16.6884 15 19.9999V20.9999ZM13 6.99993C13 9.20759 11.2077 10.9999 9 10.9999C6.79234 10.9999 5 9.20759 5 6.99993C5 4.79227 6.79234 2.99993 9 2.99993C11.2077 2.99993 13 4.79227 13 6.99993Z" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="feature-card-title">Study Together</h3>
              <p className="feature-card-desc">Join study rooms, body doubling sessions, and focus with others.</p>
              <div className="avatar-stack">

                <div className="avatar-stack-more">
                  <span className="avatar-stack-more-text">+12</span>
                </div>
              </div>
            </div>

            {/* Card 5 – Tools Built for ADHD */}
            <div className="feature-card">
              <div className="feature-icon-box feature-icon-indigo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M11 4C11 2.89617 11.8962 2 13 2C14.1038 2 15 2.89617 15 4V5C15 6.10457 14.1046 7 13 7H3C1.89617 7 1 6.10383 1 5V4C1 2.89617 1.89617 2 3 2C4.10383 2 5 2.89617 5 4V5C5 6.10457 5.89543 7 7 7H11C12.1038 7 13 6.10383 13 5V4H11" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="feature-card-title">Tools Built for ADHD</h3>
              <p className="feature-card-desc">Notes, flashcards, soundscapes, quizzes, polls and more – all in one place.</p>
              <div className="tools-icon-row">
                <div className="tool-icon-chip tool-chip-blue">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6.00065 8H10.0007M6.00065 10.6667H10.0007M11.334 14H4.66732C3.93143 14 3.33398 13.4026 3.33398 12.6667V3.33333C3.33398 2.59745 3.93143 2 4.66732 2H8.39132C8.56811 2 8.73766 2.0703 8.86265 2.19533L12.472 5.80467C12.597 5.92966 12.6673 6.0992 12.6673 6.276V12.6667C12.6673 13.4026 12.0699 14 11.334 14Z" stroke="#71B8FF" strokeWidth="0.666667" />
                  </svg>
                </div>
                <div className="tool-icon-chip tool-chip-purple">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M10.3573 5.64259C10.9826 6.26774 11.334 7.11572 11.334 7.99992C11.334 8.88413 10.9826 9.73211 10.3573 10.3573M12.2427 3.75726C13.3679 4.88248 14.0001 6.40861 14.0001 7.99992C14.0001 9.59123 13.3679 11.1174 12.2427 12.2426M3.724 9.99992H2.66667C2.29872 9.99992 2 9.7012 2 9.33326V6.66659C2 6.29865 2.29872 5.99992 2.66667 5.99992H3.724L6.862 2.86192C7.282 2.44192 8 2.73926 8 3.33326V12.6666C8 13.2606 7.282 13.5579 6.862 13.1379L3.724 9.99992Z" stroke="#9333EA" strokeWidth="0.666667" />
                  </svg>
                </div>
                <div className="tool-icon-chip tool-chip-green">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M5.33268 4.66667V10C5.33268 10.7359 5.93013 11.3333 6.66602 11.3333H10.666M5.33268 4.66667V3.33333C5.33268 2.59745 5.93013 2 6.66602 2H9.72335C9.90015 2 10.0697 2.0703 10.1947 2.19533L13.1373 5.138C13.2624 5.263 13.3326 5.43254 13.3327 5.60933V10C13.3327 10.7359 12.7352 11.3333 11.9993 11.3333H10.666M5.33268 4.66667H3.99935C3.26346 4.66667 2.66602 5.26411 2.66602 6V12.6667C2.66602 13.4026 3.26346 14 3.99935 14H9.33268C10.0686 14 10.666 13.4026 10.666 12.6667V11.3333" stroke="#16A34A" strokeWidth="0.666667" />
                  </svg>
                </div>
                <div className="tool-icon-chip tool-chip-quiz">?</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="process-section" id="how-it-works">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">How StudyFlow works</h2>
            <div className="section-underline"></div>
          </div>

          <div className="process-grid">
            <div className="process-step">
              <div className="process-step-number">1</div>
              <img
                src="/grow.png"
                alt="Plan Your Day"
                className="process-step-img"
              />
              <h3 className="process-step-title">Plan Your Day</h3>
              <p className="process-step-desc">Add tasks, set priorities, and organize with ease.</p>
            </div>

            <div className="process-step">
              <div className="process-step-number">2</div>
              <img
                src="/checklist.png"
                alt="Plan Your Day"
                className="process-step-img"
              />
              <h3 className="process-step-title">Focus Deeply</h3>
              <p className="process-step-desc">Use timers, sounds, and modes that fit your brain.</p>
            </div>

            <div className="process-step">
              <div className="process-step-number">3</div>
              <img
                src="/clock.png"
                alt="Track Progress"
                className="process-step-img"
              />
              <h3 className="process-step-title">Track Progress</h3>
              <p className="process-step-desc">See your progress, build streaks, and stay motivated.</p>
            </div>

            <div className="process-step">
              <div className="process-step-number">4</div>
               <img
                src="/brain3.png"
                alt="Plan Your Day"
                className="process-step-img"
              />
              <h3 className="process-step-title">Achieve More</h3>
              <p className="process-step-desc">Build habits that last and feel proud every day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUE PROP SECTION ── */}
      <section className="value-prop-section">
        <div className="value-prop-container">
          <div className="value-prop-visual">
            <img
              src="mobilephone.png"
              alt="StudyFlow App"
              className="app-mockup-img"
            />
            <div className="value-prop-quote-card">
              <p className="value-prop-quote-text">
                Study Flow understands challenges and helps your work with your brain
              </p>
              <span className="value-prop-quote-emphasis">Not against It</span>
            </div>
          </div>

          <div className="value-prop-content">
            <h2 className="value-prop-title">
              Your ADHD companion,<br />
              <span className="value-prop-title-blue">built with care.</span>
            </h2>

            <div className="value-prop-features">
              <div className="value-prop-feature-item">
                <div className="value-prop-feature-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7.5 10L9.16667 11.6667L12.5 8.33333M17.5 10C17.5 14.1394 14.1394 17.5 10 17.5C5.86064 17.5 2.5 14.1394 2.5 10C2.5 5.86064 5.86064 2.5 10 2.5C14.1394 2.5 17.5 5.86064 17.5 10Z" stroke="#71B8FF" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="value-prop-feature-text">
                  <h4>ADHD-friendly by design</h4>
                  <p>Clean interface, clear layout, and easy to use.</p>
                </div>
              </div>

              <div className="value-prop-feature-item">
                <div className="value-prop-feature-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M8.0525 14.1667H11.9467M10 2.5V3.33333M15.3033 4.69667L14.7142 5.28583M17.5 10H16.6667M3.33333 10H2.5M5.28583 5.28583L4.69667 4.69667M7.05333 12.9467C5.42646 11.3194 5.4267 8.68138 7.05385 7.05437C8.68101 5.42736 11.319 5.42736 12.9461 7.05437C14.5733 8.68138 14.5735 11.3194 12.9467 12.9467L12.49 13.4025C11.9627 13.9299 11.6666 14.6451 11.6667 15.3908V15.8333C11.6667 16.7532 10.9199 17.5 10 17.5C9.08014 17.5 8.33333 16.7532 8.33333 15.8333V15.3908C8.33333 14.645 8.03667 13.9292 7.51 13.4025L7.05333 12.9467Z" stroke="#71B8FF" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="value-prop-feature-text">
                  <h4>Science-backed techniques</h4>
                  <p>Pomodoro, body doubling, and task breakdown methods.</p>
                </div>
              </div>

              <div className="value-prop-feature-item">
                <div className="value-prop-feature-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10.833 8.33333V2.5L3.33301 11.6667H9.16634V17.5L16.6663 8.33333H10.833Z" stroke="#71B8FF" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="value-prop-feature-text">
                  <h4>Flexible &amp; customizable</h4>
                  <p>Adapt it to your flow, your pace, your way.</p>
                </div>
              </div>

              <div className="value-prop-feature-item">
                <div className="value-prop-feature-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3.17212 5.17194C4.73412 3.61041 7.26612 3.61041 8.82812 5.17194L10.0001 6.34294L11.1721 5.17194C12.1764 4.13211 13.6636 3.71509 15.0622 4.08115C16.4607 4.44721 17.5528 5.53939 17.9189 6.93791C18.285 8.33642 17.8679 9.82364 16.8281 10.8279L10.0001 17.6569L3.17212 10.8279C1.61059 9.26594 1.61059 6.73393 3.17212 5.17194Z" fill="#71B8FF" />
                  </svg>
                </div>
                <div className="value-prop-feature-text">
                  <h4>Compassionate by design</h4>
                  <p>Progress over perfection, always.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="testimonials-section" id="testimonials">
        <div className="section-header">
          <h2 className="section-title">Loved by students with ADHD 💙</h2>
          <div className="section-underline-sm"></div>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-quote-mark">"</div>
            <p className="testimonial-text">
              StudyFlow changed how I study. The focus timer and body doubling sessions keep me accountable in a way nothing else has.
            </p>
            <div className="testimonial-author">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/13b0395981fa6014ec3012fa691e55e9e7b24080?width=96" alt="Riya S." className="testimonial-avatar" />
              <div>
                <div className="testimonial-author-name">Riya S.</div>
                <div className="testimonial-author-school">University of Toronto</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-quote-mark">"</div>
            <p className="testimonial-text">
              I finally feel organized without feeling overwhelmed. Everything I need is in one place!
            </p>
            <div className="testimonial-author">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/3d8808d7db36a7e12fab588ce36270a25c70ea66?width=96" alt="Arjun M." className="testimonial-avatar" />
              <div>
                <div className="testimonial-author-name">Arjun M.</div>
                <div className="testimonial-author-school">UC Berkeley</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-quote-mark">"</div>
            <p className="testimonial-text">
              The sounds, timers, and task breakdowns make such a huge difference. I actually enjoy studying now.
            </p>
            <div className="testimonial-author">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/c1e7ee32dfbce42608e70d8a6518653adc39071f?width=96" alt="Mehak P." className="testimonial-avatar" />
              <div>
                <div className="testimonial-author-name">Mehak P.</div>
                <div className="testimonial-author-school">NYU</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-quote-mark">"</div>
            <p className="testimonial-text">
              The sounds, timers, and task breakdowns make such a huge difference. I actually enjoy studying now.
            </p>
            <div className="testimonial-author">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/c1e7ee32dfbce42608e70d8a6518653adc39071f?width=96" alt="Mehak P." className="testimonial-avatar" />
              <div>
                <div className="testimonial-author-name">Mehak P.</div>
                <div className="testimonial-author-school">NYU</div>
              </div>
            </div>
          </div>
        </div>

        <div className="testimonials-dots">
          <div className="dot-active"></div>
          <div className="dot-inactive"></div>
          <div className="dot-inactive"></div>
          <div className="dot-inactive"></div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="pricing-section" id="pricing">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Start for pricing. Powerful impact.</h2>
            <p className="pricing-subtitle">Upgrade anytime</p>
          </div>

          <div className="pricing-grid">
            {/* Free Plan */}
            <div className="pricing-card">
              <h3 className="pricing-plan-name">Free</h3>
              <div className="pricing-price-row">
                <span className="pricing-amount">$0</span>
              </div>
              <div className="pricing-features-list">
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Unlimited tasks</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Focus timer (Pomodoro)</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Basic sounds</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Study rooms (limited)</span>
                </div>
              </div>
              <button className="btn-pricing-outline">Get Started</button>
            </div>

            {/* Team Plan */}
            <div className="pricing-card">
              <h3 className="pricing-plan-name">Team</h3>
              <div className="pricing-price-row">
                <span className="pricing-amount">$2.99</span>
                <span className="pricing-period">/ user / month</span>
              </div>
              <div className="pricing-features-list">
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Everything in Pro</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Team study rooms</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Shared tasks &amp; notes</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Priority support</span>
                </div>
              </div>
              <button className="btn-pricing-outline">Learn More</button>
            </div>

            {/* Pro Plan */}
            <div className="pricing-card pricing-card-pro">
              <div className="popular-badge">Most Popular</div>
              <h3 className="pricing-plan-name pricing-plan-name-pro">Pro</h3>
              <div className="pricing-price-row">
                <span className="pricing-amount">$4.99</span>
                <span className="pricing-period">/ month</span>
              </div>
              <div className="pricing-features-list">
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Everything in Free</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Advanced focus modes</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Unlimited study rooms</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Flashcards &amp; quizzes</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Progress analytics</span>
                </div>
                <div className="pricing-feature-item">
                  <CheckIcon />
                  <span className="pricing-feature-text">Custom themes</span>
                </div>
              </div>
              <button className="btn-pricing-primary">Start Free Trial</button>
            </div>

    
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="final-cta-section">
        <div className="cta-decoration-top"></div>
        <div className="cta-decoration-bottom"></div>
        <div className="cta-inner">
          <h2 className="cta-heading">Ready to take control of your day?</h2>
          <p className="cta-subtitle">
            Join thousands of students improving focus and achieving more with StudyFlow.
          </p>
          <a href="/signup" className="btn-cta-white">
            Start Your Free Journey
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M11.6667 4.16669L17.5 10M17.5 10L11.6667 15.8334M17.5 10H2.5" stroke="#71B8FF" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <p className="cta-fine-print">No credit card required. Forever free plan available. 💙</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-grid">
          {/* Brand column */}
          <div className="footer-brand-col">
            <div className="footer-brand-row">
              <div className="brand-icon-wrapper">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10.833 8.33333V2.5L3.33301 11.6667H9.16634V17.5L16.6663 8.33333H10.833Z" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="footer-brand-name">StudyFlow</span>
            </div>
            <p className="footer-brand-desc">The all-in-one productivity companion for people with ADHD.</p>
            <div className="footer-social-row">
              <a href="#" className="footer-social-link" aria-label="Twitter">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M16 3.038C15.411 3.299 14.779 3.475 14.115 3.555C14.793 3.149 15.313 2.505 15.558 1.739C14.924 2.115 14.221 2.388 13.473 2.535C12.875 1.897 12.021 1.499 11.077 1.499C8.958 1.499 7.401 3.476 7.879 5.529C5.152 5.392 2.733 4.085 1.114 2.099C0.254 3.575 0.668 5.505 2.129 6.482C1.592 6.465 1.085 6.317 0.643 6.071C0.607 7.592 1.697 9.015 3.276 9.331C2.814 9.457 2.308 9.486 1.793 9.387C2.211 10.691 3.423 11.64 4.86 11.667C3.48 12.749 1.741 13.232 0 13.027C1.453 13.958 3.179 14.501 5.032 14.501C11.127 14.501 14.57 9.354 14.362 4.737C15.003 4.274 15.56 3.696 16 3.038Z" fill="#9CA3AF" />
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1.442C10.136 1.442 10.389 1.45 11.233 1.489C13.401 1.587 14.414 2.616 14.513 4.768C14.551 5.611 14.559 5.865 14.559 8.001C14.559 10.137 14.551 10.39 14.513 11.233C14.413 13.383 13.403 14.414 11.233 14.513C10.389 14.551 10.137 14.559 8 14.559C5.864 14.559 5.611 14.551 4.767 14.513C2.594 14.413 1.587 13.38 1.488 11.233C1.449 10.389 1.441 10.137 1.441 8C1.441 5.864 1.45 5.611 1.488 4.767C1.587 2.616 2.597 1.587 4.767 1.488C5.611 1.45 5.864 1.442 8 1.442ZM8 0C5.827 0 5.555 0.009 4.702 0.048C1.797 0.181 0.182 1.793 0.049 4.701C0.009 5.555 0 5.827 0 8C0 10.173 0.009 10.445 0.048 11.299C0.181 14.204 1.793 15.819 4.701 15.952C5.555 15.991 5.827 16 8 16C10.173 16 10.445 15.991 11.299 15.952C14.201 15.819 15.82 14.207 15.951 11.299C15.991 10.445 16 10.173 16 8C16 5.827 15.991 5.555 15.952 4.702C15.821 1.799 14.207 0.182 11.299 0.049C10.445 0.009 10.173 0 8 0ZM8 3.892C5.731 3.892 3.892 5.731 3.892 8C3.892 10.269 5.731 12.108 8 12.108C10.269 12.108 12.108 10.269 12.108 8C12.108 5.731 10.269 3.892 8 3.892ZM8 10.667C6.527 10.667 5.333 9.473 5.333 8C5.333 6.527 6.527 5.333 8 5.333C9.473 5.333 10.667 6.527 10.667 8C10.667 9.473 9.473 10.667 8 10.667ZM12.271 2.77C11.74 2.77 11.31 3.2 11.31 3.73C11.31 4.26 11.74 4.69 12.271 4.69C12.801 4.69 13.23 4.26 13.23 3.73C13.23 3.2 12.801 2.77 12.271 2.77Z" fill="#9CA3AF" />
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13.077 2.123C10.674 1.959 5.323 1.959 2.923 2.123C0.325 2.3 0.019 3.869 0 8C0.019 12.123 0.323 13.699 2.923 13.877C5.323 14.041 10.674 14.041 13.077 13.877C15.675 13.7 15.981 12.131 16 8C15.981 3.877 15.677 2.301 13.077 2.123ZM6 10.667V5.333L11.333 7.995L6 10.667Z" fill="#9CA3AF" />
                </svg>
              </a>
            </div>
          </div>

          {/* Product column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Product</h4>
            <ul className="footer-link-list">
              <li><a href="#" className="footer-link">Features</a></li>
              <li><a href="#" className="footer-link">How It Works</a></li>
              <li><a href="#" className="footer-link">For ADHD</a></li>
              <li><a href="#" className="footer-link">Pricing</a></li>
              <li><a href="#" className="footer-link">Changelog</a></li>
            </ul>
          </div>

          {/* Resources column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Resources</h4>
            <ul className="footer-link-list">
              <li><a href="#" className="footer-link">Blog</a></li>
              <li><a href="#" className="footer-link">Guides</a></li>
              <li><a href="#" className="footer-link">ADHD Newsletter</a></li>
              <li><a href="#" className="footer-link">Help Center</a></li>
              <li><a href="#" className="footer-link">Community</a></li>
            </ul>
          </div>

          {/* Newsletter column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Stay in the Loop</h4>
            <p className="footer-newsletter-desc">ADHD-friendly strategies straight to your inbox.</p>
            <div className="footer-email-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="footer-email-input"
              />
              <button className="btn-footer-subscribe">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copyright">© 2025 StudyFlow. All rights reserved.</span>
          <div className="footer-legal-links">
            <a href="#" className="footer-legal-link">About Us</a>
            <a href="#" className="footer-legal-link">Careers</a>
            <a href="#" className="footer-legal-link">Contact</a>
            <a href="#" className="footer-legal-link">Privacy Policy</a>
            <a href="#" className="footer-legal-link">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
