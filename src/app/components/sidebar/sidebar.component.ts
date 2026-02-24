import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <aside class="sidebar">
      <div class="logo">
        <div class="logo-icon">F</div>
        <span class="logo-text">Finova</span>
      </div>

      <nav class="nav-menu">
        <ul class="nav-list">
          <li class="nav-item">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
              <span class="icon">🏠</span>
              <span class="label">Home</span>
            </a>
          </li>
          <li class="nav-item">
            <a routerLink="/transactions" routerLinkActive="active">
              <span class="icon">💸</span>
              <span class="label">Transactions</span>
            </a>
          </li>
          <li class="nav-item">
            <a routerLink="/cards" routerLinkActive="active">
              <span class="icon">💳</span>
              <span class="label">Cards</span>
            </a>
          </li>
          <li class="nav-item">
            <a routerLink="/savings" routerLinkActive="active">
              <span class="icon">📈</span>
              <span class="label">Savings</span>
            </a>
          </li>
          <li class="nav-item">
            <a routerLink="/settings" routerLinkActive="active">
              <span class="icon">⚙️</span>
              <span class="label">Settings</span>
            </a>
          </li>
        </ul>
      </nav>

      <div class="sidebar-footer">
        <div class="user-profile">
          <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1974&auto=format&fit=crop" alt="User Avatar" class="avatar">
          <div class="user-info">
            <span class="user-name">Alex Rivera</span>
            <span class="user-role">Premium Plan</span>
          </div>
        </div>
        <button class="logout-btn">
          <span>🚪</span>
        </button>
      </div>
    </aside>
  `,
    styles: [`
    .sidebar {
      width: 280px;
      height: 100vh;
      background: var(--bg-card);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      padding: 32px 24px;
      position: fixed;
      left: 0;
      top: 0;
      z-index: 100;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 48px;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background: var(--accent-gradient);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 800;
      font-size: 1.25rem;
    }

    .logo-text {
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: -1px;
    }

    .nav-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .nav-item a {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 16px;
      border-radius: 14px;
      color: var(--text-muted);
      font-weight: 600;
      font-size: 0.9375rem;
    }

    .nav-item a:hover {
      background: rgba(255, 255, 255, 0.03);
      color: white;
    }

    .nav-item a.active {
      background: rgba(255, 255, 255, 0.05);
      color: white;
      box-shadow: var(--shadow-sm);
    }

    .nav-item .icon {
      font-size: 1.25rem;
    }

    .sidebar-footer {
      margin-top: auto;
      padding-top: 32px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .avatar {
      width: 44px;
      height: 44px;
      border-radius: 14px;
      object-fit: cover;
    }

    .user-info {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-weight: 700;
      font-size: 0.9375rem;
    }

    .user-role {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .logout-btn {
      color: var(--text-muted);
      font-size: 1.25rem;
    }

    .logout-btn:hover {
      color: var(--danger);
    }

    @media (max-width: 992px) {
      .sidebar {
        width: 80px;
        padding: 24px 16px;
      }
      .logo-text, .label, .user-info {
        display: none;
      }
      .sidebar-footer {
        flex-direction: column;
        gap: 20px;
      }
    }
  `]
})
export class SidebarComponent { }
