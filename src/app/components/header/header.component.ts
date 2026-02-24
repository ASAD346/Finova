import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationsComponent } from '../notifications/notifications.component';
import { BankingService } from '../../services/banking.service';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, NotificationsComponent],
    template: `
    <header class="header">
      <div class="search-bar glass">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="Search transactions, cards...">
      </div>

      <div class="actions">
        <button class="action-btn notifications-trigger" (click)="toggleNotifications()">
          <span class="icon">🔔</span>
          <span class="badge">3</span>
        </button>
        <button class="btn-primary" (click)="bankingService.toggleTransferModal()">
          Add Money
        </button>
      </div>

      <app-notifications *ngIf="showNotifications" class="notifications-dropdown"></app-notifications>
    </header>
  `,
    styles: [`
    .header {
      padding: 24px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
    }

    .search-bar {
      width: 400px;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 20px;
      border-radius: 100px;
    }

    .search-icon {
      font-size: 0.875rem;
      color: var(--text-muted);
    }

    .search-bar input {
      background: none;
      border: none;
      outline: none;
      color: white;
      font-family: inherit;
      width: 100%;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .action-btn {
      width: 48px;
      height: 48px;
      border-radius: 100px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      color: white;
    }

    .action-btn:hover {
      background: rgba(255, 255, 255, 0.05);
    }

    .badge {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 16px;
      height: 16px;
      background: var(--accent-blue);
      border-radius: 50%;
      font-size: 0.65rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
    }

    .notifications-dropdown {
      position: absolute;
      top: 80px;
      right: 0;
      z-index: 200;
    }

    @media (max-width: 768px) {
      .search-bar { width: 200px; }
    }
  `]
})
export class HeaderComponent {
    bankingService = inject(BankingService);
    showNotifications = false;

    toggleNotifications() {
        this.showNotifications = !this.showNotifications;
    }
}
