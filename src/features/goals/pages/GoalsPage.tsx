import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Target, Plus, PiggyBank, Plane, ShieldCheck, Car, Calendar } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  icon: 'emergency' | 'vacation' | 'vehicle' | 'savings';
}

const initialGoals: Goal[] = [
  {
    id: '1',
    title: 'Emergency Fund (6 Months)',
    category: 'Security',
    targetAmount: 20000,
    currentAmount: 14500,
    targetDate: 'Dec 2026',
    icon: 'emergency',
  },
  {
    id: '2',
    title: 'Summer Europe Trip',
    category: 'Travel',
    targetAmount: 5000,
    currentAmount: 3750,
    targetDate: 'Jul 2026',
    icon: 'vacation',
  },
  {
    id: '3',
    title: 'Electric Car Down Payment',
    category: 'Transportation',
    targetAmount: 10000,
    currentAmount: 4200,
    targetDate: 'Nov 2026',
    icon: 'vehicle',
  },
  {
    id: '4',
    title: 'Home Renovation',
    category: 'Housing',
    targetAmount: 15000,
    currentAmount: 2800,
    targetDate: 'Mar 2027',
    icon: 'savings',
  },
];

export const GoalsPage: React.FC = () => {
  const [goals] = useState<Goal[]>(initialGoals);

  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const overallProgress = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

  const getGoalIcon = (icon: Goal['icon']) => {
    switch (icon) {
      case 'emergency': return <ShieldCheck className="h-5 w-5 text-emerald-500" />;
      case 'vacation': return <Plane className="h-5 w-5 text-blue-500" />;
      case 'vehicle': return <Car className="h-5 w-5 text-purple-500" />;
      default: return <PiggyBank className="h-5 w-5 text-amber-500" />;
    }
  };

  return (
    <DashboardLayout 
      title="Financial Goals" 
      subtitle="Set, track, and celebrate your savings milestones" 
      showTopNavbar={true}
    >
      <div className="space-y-6">
        {/* Goals Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Active Goals
              </CardDescription>
              <CardTitle className="text-2xl font-bold">{goals.length} Targets</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{goals.filter(g => g.currentAmount >= g.targetAmount).length} completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <PiggyBank className="h-4 w-4 text-green-600" />
                Total Saved
              </CardDescription>
              <CardTitle className="text-2xl font-bold text-green-600">
                ${totalSaved.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Target: ${totalTarget.toLocaleString('en-US')}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Overall Savings Progress</CardDescription>
              <CardTitle className="text-2xl font-bold text-primary">{overallProgress}%</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={overallProgress} className="h-2 mt-1" />
            </CardContent>
          </Card>
        </div>

        {/* Action Header */}
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Your Savings Milestones</h3>
            <p className="text-sm text-muted-foreground">Track monthly contributions and time to reach your goals</p>
          </div>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Create New Goal
          </Button>
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {goals.map((goal) => {
            const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
            const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

            return (
              <Card key={goal.id} className="hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-secondary">
                        {getGoalIcon(goal.icon)}
                      </div>
                      <div>
                        <CardTitle className="text-base font-semibold">{goal.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">{goal.category}</Badge>
                          <span className="flex items-center text-xs text-muted-foreground gap-1">
                            <Calendar className="h-3 w-3" />
                            {goal.targetDate}
                          </span>
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant={progress >= 100 ? "default" : "secondary"}>
                      {progress}%
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={progress} className="h-2.5" />
                  
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="text-xs text-muted-foreground block">Saved</span>
                      <span className="font-semibold text-green-600">${goal.currentAmount.toLocaleString()}</span>
                    </div>
                    <div className="text-center">
                      <span className="text-xs text-muted-foreground block">Remaining</span>
                      <span className="font-medium">${remaining.toLocaleString()}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-muted-foreground block">Target</span>
                      <span className="font-semibold">${goal.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default GoalsPage;

