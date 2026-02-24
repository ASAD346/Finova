import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
    selector: 'app-settings',
    standalone: true,
    imports: [CommonModule, SidebarComponent, HeaderComponent],
    template: `
    <div class="dashboard-layout">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <app-header></app-header>
        
        <section class="settings-section">
          <h1>Settings</h1>
          
          <div class="settings-grid">
            <div class="settings-nav glass">
              <ul>
                <li class="active">Profile Information</li>
                <li>Security & Password</li>
                <li>Linked Cards</li>
                <li>Notifications</li>
                <li>Privacy Policy</li>
              </ul>
            </div>

            <div class="settings-content glass">
              <div class="profile-header">
                <div class="avatar-large">AR</div>
                <div class="header-text">
                  <h3>Alex Rivera</h3>
                  <p>Alex.rivera&#64;example.com</p>
                </div>
                <button class="btn-outline">Change Photo</button>
              </div>

              <form class="settings-form">
                <div class="form-row">
                  <div class="form-group">
                    <label>First Name</label>
                    <input type="text" value="Alex">
                  </div>
                  <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" value="Rivera">
                  </div>
                </div>
                <div class="form-group">
                  <label>Email Address</label>
                  <input type="email" value="Alex.rivera&#64;example.com">
                </div>
                <div class="form-group">
                  <label>Phone Number</label>
                  <input type="tel" value="+1 (555) 001-2244">
                </div>
                <div class="form-group">
                  <label>Address</label>
                  <textarea>221B Baker Street, London, NW1 6XE, UK</textarea>
                </div>
                
                <div class="actions">
                  <button type="button" class="btn-outline">Cancel</button>
                  <button type="submit" class="btn-primary">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
    styles: [`
    .dashboard-layout { display: flex; min-height: 100vh; }
    .main-content { flex-grow: 1; margin-left: 280px; padding: 0 48px 48px; }
    
    .settings-section h1 {
      font-size: 2.25rem;
      font-weight: 800;
      padding: 32px 0;
    }

    .settings-grid {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 32px;
    }

    .settings-nav {
      padding: 12px;
      border-radius: var(--radius-lg);
      height: fit-content;
    }

    .settings-nav li {
      padding: 12px 16px;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 500;
      color: var(--text-muted);
      transition: var(--transition);
    }

    .settings-nav li:hover { background: rgba(255,255,255,0.03); color: white; }
    .settings-nav li.active { background: rgba(255,255,255,0.05); color: white; }

    .settings-content {
      padding: 40px;
      border-radius: var(--radius-lg);
    }

    .profile-header {
      display: flex;
      align-items: center;
      gap: 24px;
      margin-bottom: 48px;
    }

    .avatar-large {
      width: 80px;
      height: 80px;
      background: var(--accent-gradient);
      border-radius: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: 800;
    }

    .header-text h3 { font-size: 1.25rem; margin-bottom: 4px; }
    .header-text p { color: var(--text-muted); font-size: 0.875rem; }

    .form-group { margin-bottom: 24px; }
    .form-group label { display: block; font-size: 0.875rem; color: var(--text-muted); margin-bottom: 8px; font-weight: 600; }
    
    input, textarea {
      width: 100%;
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border);
      padding: 12px 16px;
      border-radius: 14px;
      color: white;
      font-family: inherit;
    }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 16px;
      margin-top: 32px;
    }

    @media (max-width: 992px) {
      .settings-grid { grid-template-columns: 1fr; }
      .main-content { margin-left: 80px; }
    }
  `]
})
export class SettingsComponent { }
