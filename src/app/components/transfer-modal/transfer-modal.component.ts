import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BankingService } from '../../services/banking.service';

@Component({
    selector: 'app-transfer-modal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="modal-overlay" (click)="bankingService.toggleTransferModal()">
      <div class="modal-content glass" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>Send Money</h3>
          <button class="close-btn" (click)="bankingService.toggleTransferModal()">✕</button>
        </div>

        <form class="transfer-form" (ngSubmit)="sendMoney()">
          <div class="form-group">
            <label>Recipient</label>
            <div class="recipient-input">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" class="avatar">
              <input type="text" placeholder="Name, Email or Card Number" [(ngModel)]="recipient" name="recipient">
            </div>
          </div>

          <div class="form-group">
            <label>Amount</label>
            <div class="amount-input">
              <span class="currency">€</span>
              <input type="number" placeholder="0.00" [(ngModel)]="amount" name="amount">
            </div>
          </div>

          <div class="quick-amounts">
            <button type="button" (click)="amount = 50">€50</button>
            <button type="button" (click)="amount = 100">€100</button>
            <button type="button" (click)="amount = 500">€500</button>
          </div>

          <div class="form-group">
            <label>Note (Optional)</label>
            <textarea placeholder="What's this for?" [(ngModel)]="note" name="note"></textarea>
          </div>

          <button type="submit" class="btn-primary submit-btn">Send Now</button>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(8px);
    }

    .modal-content {
      width: 450px;
      padding: 32px;
      border-radius: var(--radius-lg);
      box-shadow: 0 40px 100px rgba(0,0,0,0.5);
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }

    .modal-header h3 {
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: -0.5px;
    }

    .close-btn {
      color: var(--text-muted);
      font-size: 1.25rem;
    }

    .form-group {
      margin-bottom: 24px;
    }

    .form-group label {
      display: block;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-muted);
      margin-bottom: 8px;
    }

    .recipient-input {
      display: flex;
      align-items: center;
      gap: 12px;
      background: rgba(255, 255, 255, 0.05);
      padding: 12px 16px;
      border-radius: 16px;
      border: 1px solid var(--border);
    }

    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
    }

    .amount-input {
      display: flex;
      align-items: center;
      gap: 12px;
      background: rgba(255, 255, 255, 0.05);
      padding: 16px 20px;
      border-radius: 16px;
      border: 1px solid var(--border);
    }

    .currency {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--accent-blue);
    }

    input, textarea {
      background: none;
      border: none;
      outline: none;
      color: white;
      font-family: inherit;
      width: 100%;
      font-size: 1rem;
    }

    .amount-input input {
      font-size: 1.5rem;
      font-weight: 800;
    }

    .quick-amounts {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
    }

    .quick-amounts button {
      flex: 1;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
      color: white;
      padding: 8px;
      border-radius: 10px;
      font-weight: 600;
      font-size: 0.8125rem;
    }

    .quick-amounts button:hover {
      background: var(--accent-blue);
      border-color: var(--accent-blue);
    }

    textarea {
      min-height: 100px;
      background: rgba(255, 255, 255, 0.05);
      padding: 12px 16px;
      border-radius: 16px;
      border: 1px solid var(--border);
      resize: none;
    }

    .submit-btn {
      width: 100%;
      padding: 16px;
      font-size: 1rem;
    }
  `]
})
export class TransferModalComponent {
    bankingService = inject(BankingService);
    recipient = '';
    amount = 0;
    note = '';

    sendMoney() {
        if (this.amount > 0) {
            this.bankingService.addTransaction({
                id: 't-new',
                title: this.recipient || 'Transfer',
                category: 'Transfer',
                amount: -this.amount,
                date: 'Just now',
                type: 'expense',
                icon: '💸',
                status: 'completed'
            });
            alert(`Sent €${this.amount} successfully!`);
            this.bankingService.toggleTransferModal();
        }
    }
}
