import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { BankingService } from '../../services/banking.service';

@Component({
    selector: 'app-transaction-list',
    standalone: true,
    imports: [CommonModule, CurrencyPipe],
    template: `
    <div class="transaction-container">
      <div class="list-header">
        <h3>Recent Transactions</h3>
        <button class="see-all">See All</button>
      </div>

      <div class="list">
        <div class="transaction-item" *ngFor="let t of bankingService.transactions()">
          <div class="item-left">
            <div class="icon-box" [class.income]="t.type === 'income'" [class.expense]="t.type === 'expense'">
              {{ t.icon }}
            </div>
            <div class="details">
              <span class="title">{{ t.title }}</span>
              <span class="category">{{ t.category }} • {{ t.date }}</span>
            </div>
          </div>
          <div class="item-right">
            <span class="amount" [class.negative]="t.type === 'expense'" [class.positive]="t.type === 'income'">
              {{ t.type === 'expense' ? '-' : '+' }} {{ Math.abs(t.amount) | currency:'EUR':'symbol':'1.2-2' }}
            </span>
            <span class="status-badge" [class]="t.status">{{ t.status }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .transaction-container {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      padding: 24px;
      border: 1px solid var(--border);
    }

    .list-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .list-header h3 {
      font-size: 1.125rem;
      font-weight: 700;
    }

    .see-all {
      color: var(--accent-blue);
      font-size: 0.875rem;
      font-weight: 600;
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .transaction-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }

    .transaction-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .item-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .icon-box {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      background: rgba(255, 255, 255, 0.05);
    }

    .icon-box.income { background: rgba(16, 185, 129, 0.1); }
    .icon-box.expense { background: rgba(239, 68, 68, 0.1); }

    .details {
      display: flex;
      flex-direction: column;
    }

    .title {
      font-weight: 600;
      color: white;
      font-size: 0.9375rem;
    }

    .category {
      font-size: 0.8125rem;
      color: var(--text-muted);
    }

    .item-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
    }

    .amount {
      font-weight: 700;
      font-size: 1rem;
    }

    .positive { color: var(--success); }
    .negative { color: white; }

    .status-badge {
      font-size: 0.625rem;
      text-transform: uppercase;
      font-weight: 700;
      letter-spacing: 0.5px;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-muted);
    }

    .status-badge.completed { color: var(--success); background: rgba(16, 185, 129, 0.1); }
  `]
})
export class TransactionListComponent {
    bankingService = inject(BankingService);
    Math = Math;
}
