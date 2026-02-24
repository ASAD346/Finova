export interface Transaction {
    id: string;
    title: string;
    category: string;
    amount: number;
    date: string;
    type: 'income' | 'expense';
    icon: string;
    status: 'completed' | 'pending' | 'failed';
}

export interface Account {
    id: string;
    type: string;
    balance: number;
    currency: string;
    cardNumber: string;
    color: string;
}

export interface ChartData {
    label: string;
    income: number;
    expense: number;
}
