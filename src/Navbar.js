export function Navbar() {
    return `
    <nav class="glass-navbar">
      <div class="nav-content">
        <div class="logo">
          <span class="logo-icon" style="background: var(--accent); color: white; padding: 4px 10px; border-radius: 8px;">N</span>
          <span class="logo-text">NeuroDiverse</span>
        </div>
        <div class="nav-links">
          <a href="#support">Contact Us</a>
          <a href="#feedback">Feedback</a>
        </div>
        <div class="nav-actions">
          <button class="btn-signin">Login</button>
        </div>
      </div>
    </nav>
  `;
}
