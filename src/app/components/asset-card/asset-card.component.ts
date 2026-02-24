import { Component, Input } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Account } from '../../models/banking';

@Component({
    selector: 'app-asset-card',
    standalone: true,
    imports: [CommonModule, CurrencyPipe],
    template: `
    <div class="card" [style.background]="account.color">
      <div class="card-top">
        <span class="type">{{ account.type }}</span>
        <div class="logo-chip">
          <div class="circle large"></div>
          <div class="circle small"></div>
        </div>
      </div>
      
      <div class="balance-section">
        <span class="label">Total Balance</span>
        <h2 class="balance">{{ account.balance | currency:account.currency:'symbol':'1.2-2' }}</h2>
      </div>

      <div class="card-bottom">
        <span class="card-number">{{ account.cardNumber }}</span>
        <span class="expiry">09/28</span>
      </div>

      <div class="patterns">
        <div class="pattern p1"></div>
        <div class="pattern p2"></div>
      </div>
    </div>
  `,
    styles: [`
    .card {
      min-width: 320px;
      height: 200px;
      border-radius: var(--radius-lg);
      padding: 30px;
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
      cursor: pointer;
      transition: var(--transition);
    }

    .card:hover {
      transform: translateY(-8px) scale(1.02);
    }

    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      z-index: 10;
    }

    .type {
      font-size: 0.875rem;
      font-weight: 500;
      opacity: 0.8;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .logo-chip {
      position: relative;
      width: 45px;
      height: 30px;
    }

    .circle {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.4);
    }

    .circle.large {
      width: 30px;
      height: 30px;
      left: 0;
    }

    .circle.small {
      width: 30px;
      height: 30px;
      right: 0;
      background: rgba(255, 255, 255, 0.2);
    }

    .balance-section {
      position: relative;
      z-index: 10;
    }

    .label {
      font-size: 0.75rem;
      opacity: 0.8;
      margin-bottom: 4px;
      display: block;
    }

    .balance {
      font-size: 1.875rem;
      font-weight: 800;
      letter-spacing: -0.5px;
    }

    .card-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      z-index: 10;
    }

    .card-number {
      font-family: 'Courier New', Courier, monospace;
      font-size: 1.125rem;
      letter-spacing: 2px;
    }

    .expiry {
      font-size: 0.875rem;
      font-weight: 600;
    }

    .patterns {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100%;
    }

    .pattern {
      position: absolute;
      border-radius: 50%;
      background: white;
      filter: blur(50px);
      opacity: 0.1;
    }

    .p1 {
      width: 150px;
      height: 150px;
      top: -50px;
      right: -50px;
    }

    .p2 {
      width: 100px;
      height: 100px;
      bottom: -20px;
      left: 50px;
    }
  `]
})
export class AssetCardComponent {
    @Input({ required: true }) account!: Account;
}
