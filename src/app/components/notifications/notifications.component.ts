import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-notifications',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="notifications-panel glass">
      <div class="panel-header">
        <h4>Notifications</h4>
        <button class="mark-read">Mark all as read</button>
      </div>
      <div class="notification-list">
        <div class="notification-item unread">
          <div class="notif-icon safe">🔒</div>
          <div class="notif-content">
            <p class="notif-text">Security alert: New login from London, UK</p>
            <span class="notif-time">2 mins ago</span>
          </div>
        </div>
        <div class="notification-item unread">
          <div class="notif-icon cash">💰</div>
          <div class="notif-content">
            <p class="notif-text">You received €4,500.00 from Wealth Corp</p>
            <span class="notif-time">1 hour ago</span>
          </div>
        </div>
        <div class="notification-item">
          <div class="notif-icon card">💳</div>
          <div class="notif-content">
            <p class="notif-text">Your new premium card is ready for delivery</p>
            <span class="notif-time">Yesterday</span>
          </div>
        </div>
      </div>
      <div class="panel-footer">
        <button class="view-all">View all notifications</button>
      </div>
    </div>
  `,
    styles: [`
    .notifications-panel {
      width: 360px;
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    }

    .panel-header {
      padding: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--border);
    }

    .panel-header h4 {
      font-weight: 700;
      font-size: 1rem;
    }

    .mark-read {
      font-size: 0.75rem;
      color: var(--accent-blue);
      font-weight: 600;
    }

    .notification-list {
      max-height: 400px;
      overflow-y: auto;
    }

    .notification-item {
      padding: 16px 20px;
      display: flex;
      gap: 16px;
      border-bottom: 1px solid var(--border);
      transition: var(--transition);
      cursor: pointer;
    }

    .notification-item:hover {
      background: rgba(255, 255, 255, 0.03);
    }

    .notification-item.unread {
      background: rgba(45, 92, 247, 0.05);
    }

    .notif-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.125rem;
    }

    .notif-content {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .notif-text {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.4;
    }

    .notif-time {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .panel-footer {
      padding: 16px;
      text-align: center;
    }

    .view-all {
      width: 100%;
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--text-muted);
    }
  `]
})
export class NotificationsComponent { }
