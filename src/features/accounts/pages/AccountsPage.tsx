import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wallet, Plus, CreditCard, Building, ArrowUpRight, TrendingUp } from 'lucide-react';

interface Account {
  id: string;
  name: string;
  type: 'Checking' | 'Savings' | 'Credit Card' | 'Investment';
  institution: string;
  accountNumber: string;
  balance: number;
  currency: string;
}

const initialAccounts: Account[] = [
  {
    id: '1',
    name: 'Main Checking',
    type: 'Checking',
    institution: 'Chase Bank',
    accountNumber: '****4829',
    balance: 8450.25,
    currency: 'USD',
  },
  {
    id: '2',
    name: 'High Yield Savings',
    type: 'Savings',
    institution: 'Marcus by Goldman Sachs',
    accountNumber: '****9102',
    balance: 24500.00,
    currency: 'USD',
  },
  {
    id: '3',
    name: 'Sapphire Preferred',
    type: 'Credit Card',
    institution: 'Chase Bank',
    accountNumber: '****3811',
    balance: -1250.75,
    currency: 'USD',
  },
  {
    id: '4',
    name: 'Index Portfolio',
    type: 'Investment',
    institution: 'Vanguard',
    accountNumber: '****7741',
    balance: 12550.50,
    currency: 'USD',
  },
];

export const AccountsPage: React.FC = () => {
  const [accounts] = useState<Account[]>(initialAccounts);

  const totalAssets = accounts
    .filter(acc => acc.balance > 0)
    .reduce((sum, acc) => sum + acc.balance, 0);

  const totalLiabilities = accounts
    .filter(acc => acc.balance < 0)
    .reduce((sum, acc) => sum + Math.abs(acc.balance), 0);

  const netWorth = totalAssets - totalLiabilities;

  return (
    <DashboardLayout 
      title="Accounts" 
      subtitle="Manage and monitor your connected bank accounts and cards" 
      showTopNavbar={true}
    >
      <div className="space-y-6">
        {/* Net Worth & Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-primary" />
                Net Worth
              </CardDescription>
              <CardTitle className="text-2xl font-bold text-primary">
                ${netWorth.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                +4.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Building className="h-4 w-4 text-green-600" />
                Total Assets
              </CardDescription>
              <CardTitle className="text-2xl font-bold text-green-600">
                ${totalAssets.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Across {accounts.filter(a => a.balance > 0).length} accounts</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-destructive" />
                Total Debt / Liabilities
              </CardDescription>
              <CardTitle className="text-2xl font-bold text-destructive">
                ${totalLiabilities.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Across {accounts.filter(a => a.balance < 0).length} credit accounts</p>
            </CardContent>
          </Card>
        </div>

        {/* Account List Header */}
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Your Accounts</h3>
            <p className="text-sm text-muted-foreground">All synced checking, savings, card, and investment accounts</p>
          </div>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Connect Account
          </Button>
        </div>

        {/* Accounts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {accounts.map((account) => (
            <Card key={account.id} className="hover:border-primary/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-secondary text-foreground">
                    {account.type === 'Credit Card' ? <CreditCard className="h-5 w-5" /> : <Building className="h-5 w-5" />}
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">{account.name}</CardTitle>
                    <CardDescription>{account.institution} • {account.accountNumber}</CardDescription>
                  </div>
                </div>
                <Badge variant={account.type === 'Credit Card' ? 'destructive' : 'secondary'}>
                  {account.type}
                </Badge>
              </CardHeader>
              <CardContent className="pt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Current Balance</p>
                  <p className={`text-xl font-bold ${account.balance < 0 ? 'text-destructive' : 'text-foreground'}`}>
                    ${Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="gap-1 text-xs">
                  View Activity
                  <ArrowUpRight className="h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AccountsPage;

