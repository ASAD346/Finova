import { Injectable, signal } from '@angular/core';
import { Transaction, Account, ChartData } from '../models/banking';

@Injectable({
    providedIn: 'root'
})
export class BankingService {
    accounts = signal<Account[]>([
        {
            id: '1',
            type: 'Personal Account',
            balance: 12450.50,
            currency: 'EUR',
            cardNumber: '**** 4582',
            color: 'linear-gradient(135deg, #2d5cf7 0%, #9d50bb 100%)'
        },
        {
            id: '2',
            type: 'Savings Account',
            balance: 45000.00,
            currency: 'EUR',
            cardNumber: '**** 1120',
            color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
        }
    ]);

    transactions = signal<Transaction[]>([
        {
            id: 't1',
            title: 'Apple Store',
            category: 'Electronics',
            amount: -1299.00,
            date: 'Today, 2:45 PM',
            type: 'expense',
            icon: '📱',
            status: 'completed'
        },
        {
            id: 't2',
            title: 'Salary Deposit',
            category: 'Income',
            amount: 4500.00,
            date: 'Today, 9:00 AM',
            type: 'income',
            icon: '💰',
            status: 'completed'
        },
        {
            id: 't3',
            title: 'Starbucks Coffee',
            category: 'Food & Drink',
            amount: -5.40,
            date: 'Yesterday',
            type: 'expense',
            icon: '☕',
            status: 'completed'
        },
        {
            id: 't4',
            title: 'Monthly Rent',
            category: 'Housing',
            amount: -1200.00,
            date: 'Yesterday',
            type: 'expense',
            icon: '🏠',
            status: 'completed'
        },
        {
            id: 't5',
            title: 'Uber Ride',
            category: 'Transport',
            amount: -32.50,
            date: 'Dec 22, 2025',
            type: 'expense',
            icon: '🚗',
            status: 'completed'
        }
    ]);

    chartData = signal<ChartData[]>([
        { label: 'Mon', income: 4500, expense: 3200 },
        { label: 'Tue', income: 0, expense: 1200 },
        { label: 'Wed', income: 1200, expense: 800 },
        { label: 'Thu', income: 500, expense: 950 },
        { label: 'Fri', income: 2000, expense: 1500 },
        { label: 'Sat', income: 800, expense: 400 },
        { label: 'Sun', income: 400, expense: 200 }
    ]);

    showTransferModal = signal<boolean>(false);

    toggleTransferModal() {
        this.showTransferModal.update(val => !val);
    }

    addTransaction(transaction: Transaction) {
        this.transactions.update(ts => [transaction, ...ts]);
    }
}
