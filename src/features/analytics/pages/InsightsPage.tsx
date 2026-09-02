import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAIInsights } from '@/hooks/useAIInsights';
import { 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  Lightbulb, 
  Calendar, 
  CheckCircle2, 
  ArrowRight,
  DollarSign
} from 'lucide-react';

export const InsightsPage: React.FC = () => {
  const { insights, recurringExpenses, predictedSpending, loading } = useAIInsights();

  return (
    <DashboardLayout 
      title="AI Financial Insights" 
      subtitle="Intelligent pattern recognition, predictive budgeting, and automated savings advice" 
      showTopNavbar={true}
    >
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Hero AI Banner */}
        <Card className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white shadow-lg border-0">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Gemini Financial Intelligence
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Smart Analysis Active</h2>
                <p className="text-purple-100 text-sm max-w-xl">
                  AI continuously analyzes your spending history, detected recurring subscriptions, and provides actionable recommendations to optimize your cash flow.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[180px]">
                <span className="text-xs text-purple-200 block uppercase tracking-wider font-medium">Projected Next Month</span>
                <span className="text-3xl font-extrabold block mt-1">
                  ${predictedSpending.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-[11px] text-purple-200 mt-1 block">94% confidence score</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actionable Recommendations Grid */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            <h3 className="text-lg font-semibold">Actionable Recommendations</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {loading ? (
              <div className="col-span-2 p-12 text-center text-muted-foreground">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-3"></div>
                Analyzing financial patterns...
              </div>
            ) : insights.map((insight, index) => (
              <Card key={index} className="hover:border-primary/50 transition-all">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <span className="flex h-2 w-2 rounded-full bg-primary" />
                      {insight.title || `Opportunity #${index + 1}`}
                    </CardTitle>
                    <Badge variant={insight.potentialSavings ? 'default' : 'secondary'}>
                      {insight.potentialSavings ? `Save ~$${insight.potentialSavings}/mo` : 'Efficiency'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{insight.recommendation}</p>
                  <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-primary p-0 h-auto font-medium hover:underline">
                    Apply this recommendation
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recurring Expenses & Subscriptions Detector */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Detected Subscriptions & Recurring Bills
                </CardTitle>
                <CardDescription>Automatically identified recurring debit charges</CardDescription>
              </div>
              <Badge variant="outline">{recurringExpenses.length} Active</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {recurringExpenses.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No recurring expenses detected yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recurringExpenses.map((expense, i) => (
                  <div key={i} className="p-4 rounded-xl border bg-card/60 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">{expense.description}</p>
                      <p className="text-xs text-muted-foreground">Monthly Recurring</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm text-foreground">${expense.amount?.toFixed(2)}</p>
                      <Badge variant="secondary" className="text-[10px] mt-0.5">Auto-detected</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default InsightsPage;

