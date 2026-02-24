import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { HeaderComponent } from '../../components/header/header.component';
import { AssetCardComponent } from '../../components/asset-card/asset-card.component';
import { TransactionListComponent } from '../../components/transaction-list/transaction-list.component';
import { BalanceChartComponent } from '../../components/balance-chart/balance-chart.component';
import { TransferModalComponent } from '../../components/transfer-modal/transfer-modal.component';
import { BankingService } from '../../services/banking.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        SidebarComponent,
        HeaderComponent,
        AssetCardComponent,
        TransactionListComponent,
        BalanceChartComponent,
        TransferModalComponent
    ],
    template: `
    <div class="dashboard-layout">
      <app-sidebar></app-sidebar>
      
      <main class="main-content">
        <app-header></app-header>

        <section class="overview-section">
          <div class="section-title">
            <h1>Dashboard</h1>
            <p>Welcome back, Alex. Here's your financial summary.</p>
          </div>

          <div class="account-slider">
            <app-asset-card *ngFor="let acc of bankingService.accounts()" [account]="acc"></app-asset-card>
            <div class="add-card glass">
              <span>➕ Add new account</span>
            </div>
          </div>
        </section>

        <div class="grid-content">
          <div class="transactions-view">
            <app-transaction-list></app-transaction-list>
          </div>
          <div class="stats-view">
            <app-balance-chart></app-balance-chart>
            
            <div class="info-widgets">
              <div class="widget glass">
                <span class="widget-icon">🛡️</span>
                <div class="widget-text">
                  <h5>Premium Protection</h5>
                  <p>Your account is insured up to €100k</p>
                </div>
              </div>
              <div class="widget active-gradient">
                <div class="widget-text">
                  <h5>Upgrade to Metal</h5>
                  <p>Get 1% cashback on all transactions</p>
                </div>
                <button class="btn-primary mini">Get Started</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <app-transfer-modal *ngIf="bankingService.showTransferModal()"></app-transfer-modal>
    </div>
  `,
    styles: [`
    .dashboard-layout {
      display: flex;
      min-height: 100vh;
    }

    .main-content {
      flex-grow: 1;
      margin-left: 280px;
      padding: 0 48px 48px;
    }

    .overview-section {
      padding: 32px 0;
    }

    .section-title h1 {
      font-size: 2.25rem;
      font-weight: 800;
      letter-spacing: -1px;
      margin-bottom: 4px;
    }

    .section-title p {
      color: var(--text-muted);
      font-weight: 500;
    }

    .account-slider {
      display: flex;
      gap: 24px;
      padding: 24px 0;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .account-slider::-webkit-scrollbar {
      display: none;
    }

    .add-card {
      min-width: 320px;
      height: 200px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px dashed var(--border);
      color: var(--text-muted);
      font-weight: 600;
      cursor: pointer;
    }

    .grid-content {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 32px;
    }

    .stats-view {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .info-widgets {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .widget {
      padding: 24px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .widget-icon {
      font-size: 1.5rem;
    }

    .widget h5 {
      font-weight: 700;
      margin-bottom: 4px;
    }

    .widget p {
      font-size: 0.8125rem;
      color: var(--text-muted);
    }

    .active-gradient {
      background: var(--accent-gradient);
      justify-content: space-between;
    }

    .active-gradient p {
      color: rgba(255, 255, 255, 0.8);
    }

    .btn-primary.mini {
      padding: 8px 16px;
      font-size: 0.75rem;
    }

    @media (max-width: 1200px) {
      .grid-content { grid-template-columns: 1fr; }
      .main-content { margin-left: 80px; }
    }
  `]
})
export class DashboardComponent {
    bankingService = inject(BankingService);
}
