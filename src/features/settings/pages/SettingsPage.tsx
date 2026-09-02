import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useTheme } from '@/hooks/use-theme';
import { useCurrency } from '@/hooks/useCurrency';
import { useLanguage } from '@/hooks/use-language';
import { 
  Settings as SettingsIcon, 
  User, 
  Moon, 
  Sun, 
  Globe, 
  DollarSign, 
  Bell, 
  Shield, 
  Save 
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { currentCurrency, setCurrency, availableCurrencies } = useCurrency();
  const { currentLanguage, setLanguage, languages } = useLanguage();
  
  const [profile, setProfile] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
  });

  const [notifications, setNotifications] = useState({
    budgetAlerts: true,
    weeklyReport: true,
    aiRecommendations: true,
    statementUploadConfirm: false,
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <DashboardLayout 
      title="Settings" 
      subtitle="Customize preferences, manage profile, and configure application settings" 
      showTopNavbar={true}
    >
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Profile Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Profile Details
            </CardTitle>
            <CardDescription>Update your personal information and email address</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input 
                  id="fullName" 
                  value={profile.name} 
                  onChange={(e) => setProfile(p => ({ ...p, name: e.target.value }))} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={profile.email} 
                  onChange={(e) => setProfile(p => ({ ...p, email: e.target.value }))} 
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preferences Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5 text-primary" />
              Preferences & Localization
            </CardTitle>
            <CardDescription>Set your theme, preferred currency, and language</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base flex items-center gap-2">
                  {theme === 'dark' ? <Moon className="h-4 w-4 text-purple-400" /> : <Sun className="h-4 w-4 text-amber-500" />}
                  Dark Appearance
                </Label>
                <p className="text-xs text-muted-foreground">Toggle dark or light theme interface</p>
              </div>
              <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
            </div>

            {/* Currency Selector */}
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-green-500" />
                  Primary Currency
                </Label>
                <p className="text-xs text-muted-foreground">Select currency symbol and formatting standard</p>
              </div>
              <select
                value={currentCurrency.code}
                onChange={(e) => {
                  const selected = availableCurrencies.find(c => c.code === e.target.value);
                  if (selected) setCurrency(selected);
                }}
                className="p-2 border rounded-md bg-background text-sm font-medium"
              >
                {availableCurrencies.map(c => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol}) - {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Selector */}
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base flex items-center gap-2">
                  <Globe className="h-4 w-4 text-blue-500" />
                  Interface Language
                </Label>
                <p className="text-xs text-muted-foreground">Choose display language</p>
              </div>
              <select
                value={currentLanguage}
                onChange={(e) => setLanguage(e.target.value)}
                className="p-2 border rounded-md bg-background text-sm font-medium"
              >
                {languages.map(l => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.name})
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Notifications Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Notification Settings
            </CardTitle>
            <CardDescription>Control which alerts and insights you receive</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="budgetAlerts" className="cursor-pointer">Budget Overspending Alerts</Label>
              <Switch 
                id="budgetAlerts" 
                checked={notifications.budgetAlerts} 
                onCheckedChange={(val) => setNotifications(n => ({ ...n, budgetAlerts: val }))} 
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="weeklyReport" className="cursor-pointer">Weekly Financial Digests</Label>
              <Switch 
                id="weeklyReport" 
                checked={notifications.weeklyReport} 
                onCheckedChange={(val) => setNotifications(n => ({ ...n, weeklyReport: val }))} 
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="aiRecommendations" className="cursor-pointer">AI Optimization Insights</Label>
              <Switch 
                id="aiRecommendations" 
                checked={notifications.aiRecommendations} 
                onCheckedChange={(val) => setNotifications(n => ({ ...n, aiRecommendations: val }))} 
              />
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            {saved ? 'Saved Successfully!' : 'Save Preferences'}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;

