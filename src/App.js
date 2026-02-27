import { Navbar } from './Navbar.js';

export function App() {
    return `
    <div class="app-container">
      ${Navbar()}
      
      <main class="landing-page">
        <!-- Hero Section -->
        <section class="hero-section glass-card" id="home">
          <h1>Supporting <span class="highlight">Neurodivergent</span> Minds</h1>
          <p class="subtitle">A supportive platform designed specifically for individuals with autism, ADHD, and dyslexia. Organize tasks, manage time, and access resources tailored to your unique needs.</p>
          <div class="hero-actions">
            <button class="cta-btn primary">Get Started &rarr;</button>
            <button class="cta-btn secondary">Learn More</button>
          </div>
        </section>

        <!-- Features Card -->
        <section class="approach-section" id="features">
          <div class="grid-layout">
            <div class="glass-card feature-tile">
              <span class="tile-icon">📋</span>
              <h3>Task Management</h3>
              <p>Organize your day with visual schedules and reminders.</p>
            </div>
            <div class="glass-card feature-tile">
              <span class="tile-icon">📚</span>
              <h3>Resource Library</h3>
              <p>Access specialized content for autism, ADHD, and dyslexia.</p>
            </div>
            <div class="glass-card feature-tile">
              <span class="tile-icon">�</span>
              <h3>Support Community</h3>
              <p>Connect with others who understand your experiences.</p>
            </div>
          </div>
        </section>

        <!-- Support / Contact Section -->
        <section class="support-section glass-card" id="support">
          <h2>Support Community</h2>
          <p class="subtitle" style="text-align: center; margin-bottom: 2.5rem; opacity: 0.8;">Our team is here to help you navigate your journey. Reach out to us anytime for support, guidance, or just to chat.</p>
          
          <div class="grid-layout" style="align-items: start;">
            <div class="contact-info">
              <h3>Contact Our Team</h3>
              <ul class="contact-list">
                <li><span class="icon" style="background: rgba(107, 138, 240, 0.15); padding: 10px; border-radius: 50%;">📞</span> <div><strong>Ishita</strong><br/>9067110122</div></li>
                <li><span class="icon" style="background: rgba(107, 138, 240, 0.15); padding: 10px; border-radius: 50%;">📞</span> <div><strong>Ismaeel</strong><br/>8169347887</div></li>
                <li><span class="icon" style="background: rgba(107, 138, 240, 0.15); padding: 10px; border-radius: 50%;">📞</span> <div><strong>Rehan</strong><br/>8291057033</div></li>
              </ul>
            </div>
            
            <div class="feedback-form-container" id="feedback">
              <h3>Send Us Feedback</h3>
              <form id="feedbackForm" class="feedback-form">
                <div class="form-group">
                  <label for="name">Name</label>
                  <input type="text" id="name" required placeholder="Your name" />
                </div>
                <div class="form-group">
                  <label for="email">Email</label>
                  <input type="email" id="email" required placeholder="your@email.com" />
                </div>
                <div class="form-group">
                  <label for="message">Message</label>
                  <textarea id="message" rows="4" required placeholder="Your feedback or questions..."></textarea>
                </div>
                <button type="submit" class="cta-btn primary w-full">Send Feedback 🚀</button>
              </form>
              <div id="feedbackSuccess" style="display: none; background: rgba(107, 138, 240, 0.1); padding: 1.5rem; border-radius: var(--radius-md); text-align: center; color: var(--accent); font-weight: 500;">
                <p style="font-size: 1.2rem; margin-bottom: 0.5rem;">Thank you for your feedback!</p>
                <p style="font-size: 0.95rem; color: var(--text-muted);">We appreciate your input and will use it to improve our services.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- Footer -->
      <footer class="glass-footer">
        <p>&copy; 2026 NeuroDiverse. All rights reserved.</p>
        <div class="footer-links" style="margin-top: 1rem;">
          <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a> | <a href="#support">Contact Us</a>
        </div>
      </footer>
    </div>
  `;
}
