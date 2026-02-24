import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BankingService } from '../../services/banking.service';

@Component({
    selector: 'app-balance-chart',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="chart-container">
      <div class="header">
        <div class="title-group">
          <h3>Activity Analysis</h3>
          <span class="subtitle">Income vs Expenses (Weekly)</span>
        </div>
        <div class="legend">
          <div class="legend-item"><span class="dot income"></span> Income</div>
          <div class="legend-item"><span class="dot expense"></span> Expense</div>
        </div>
      </div>

      <div class="chart-view">
        <div class="bars">
          <div class="bar-column" *ngFor="let data of bankingService.chartData()">
            <div class="bar-group">
              <div class="bar expense" [style.height.%]="data.expense / 50"></div>
              <div class="bar income" [style.height.%]="data.income / 50"></div>
            </div>
            <span class="label">{{ data.label }}</span>
          </div>
        </div>
        
        <div class="y-axis">
          <span>5k</span>
          <span>2.5k</span>
          <span>0</span>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .chart-container {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      padding: 24px;
      border: 1px solid var(--border);
      height: 300px;
      display: flex;
      flex-direction: column;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
    }

    .title-group h3 {
      font-size: 1.125rem;
      font-weight: 700;
    }

    .subtitle {
      font-size: 0.8125rem;
      color: var(--text-muted);
    }

    .legend {
      display: flex;
      gap: 16px;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.75rem;
      color: var(--text-muted);
      font-weight: 600;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }

    .dot.income { background: var(--success); }
    .dot.expense { background: var(--accent-blue); }

    .chart-view {
      flex-grow: 1;
      position: relative;
      display: flex;
      padding-right: 40px;
    }

    .bars {
      flex-grow: 1;
      display: flex;
      justify-content: space-around;
      align-items: flex-end;
      padding: 0 10px;
      gap: 10px;
    }

    .bar-column {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      height: 100%;
      justify-content: flex-end;
    }

    .bar-group {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: 4px;
    }

    .bar {
      width: 8px;
      border-radius: 4px;
      min-height: 4px;
      transition: var(--transition);
    }

    .bar.income { background: var(--success); }
    .bar.expense { background: var(--accent-blue); }

    .bar-column:hover .bar {
      width: 10px;
      filter: brightness(1.2);
    }

    .label {
      font-size: 0.75rem;
      color: var(--text-muted);
      font-weight: 500;
    }

    .y-axis {
      position: absolute;
      right: 0;
      top: 0;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding-bottom: 25px;
      font-size: 0.625rem;
      color: var(--text-muted);
      text-align: right;
    }
  `]
})
export class BalanceChartComponent {
    bankingService = inject(BankingService);
}
