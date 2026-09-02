import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCategories } from '@/hooks/useCategories';
import { exportCategoriesToExcelWithStyle } from '@/utils/exportToExcel';
import { exportCategoriesToPDF } from '@/utils/exportCategoriesToPdf';
import { 
  BarChart3, 
  FileSpreadsheet, 
  FileText, 
  Download, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  DollarSign 
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { categories } = useCategories();
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'quarter' | 'year'>('month');

  const categoryTotals = categories.map((cat) => ({
    name: cat.title,
    total: cat.subcategories.reduce(
      (sum, sub) => sum + (parseFloat(sub.value) || 0),
      0
    ),
    subCount: cat.subcategories.length
  }));

  const grandTotal = categoryTotals.reduce((sum, c) => sum + c.total, 0);

  const handleExportExcel = () => {
    exportCategoriesToExcelWithStyle(categories);
  };

  const handleExportPDF = () => {
    exportCategoriesToPDF(categories);
  };

  return (
    <DashboardLayout 
      title="Financial Reports" 
      subtitle="Comprehensive breakdown, analytics, and exportable financial summaries" 
      showTopNavbar={true}
    >
      <div className="space-y-6">
        {/* Export Action Card */}
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Download className="h-5 w-5" />
                Export Financial Statement
              </h3>
              <p className="text-blue-100 text-sm mt-1">
                Download styled Excel spreadsheet or professional PDF reports of your category budgets
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button 
                onClick={handleExportExcel}
                variant="secondary" 
                className="bg-white text-blue-700 hover:bg-blue-50 font-semibold gap-2"
              >
                <FileSpreadsheet className="h-4 w-4 text-green-600" />
                Export Excel
              </Button>
              <Button 
                onClick={handleExportPDF}
                variant="secondary" 
                className="bg-white/20 hover:bg-white/30 text-white font-semibold gap-2"
              >
                <FileText className="h-4 w-4" />
                Export PDF
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Metric Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-primary" />
                Total Budgeted Expense
              </CardDescription>
              <CardTitle className="text-2xl font-bold text-primary">
                ${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Across {categories.length} major spending categories</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                Average / Category
              </CardDescription>
              <CardTitle className="text-2xl font-bold">
                ${categories.length > 0 ? (grandTotal / categories.length).toFixed(2) : '0.00'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Monthly benchmark</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-amber-500" />
                Reporting Cycle
              </CardDescription>
              <CardTitle className="text-2xl font-bold capitalize">{selectedPeriod}ly</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mt-1">
                {(['month', 'quarter', 'year'] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`text-xs px-2.5 py-1 rounded-md transition-colors ${
                      selectedPeriod === period
                        ? 'bg-primary text-primary-foreground font-medium'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Breakdown Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Category Budget Breakdown
            </CardTitle>
            <CardDescription>Detailed summary table of active categories and subcategory counts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-muted-foreground text-left">
                    <th className="pb-3 font-medium">Category</th>
                    <th className="pb-3 font-medium">Subcategories</th>
                    <th className="pb-3 font-medium text-right">Total Allocated</th>
                    <th className="pb-3 font-medium text-right">Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {categoryTotals.map((cat, idx) => {
                    const share = grandTotal > 0 ? ((cat.total / grandTotal) * 100).toFixed(1) : '0';
                    return (
                      <tr key={idx} className="hover:bg-muted/30 transition-colors">
                        <td className="py-3.5 font-medium">{cat.name}</td>
                        <td className="py-3.5 text-muted-foreground">{cat.subCount} items</td>
                        <td className="py-3.5 font-semibold text-right">${cat.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                        <td className="py-3.5 text-right text-muted-foreground">{share}%</td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t font-bold">
                    <td className="pt-4">Total</td>
                    <td className="pt-4 text-muted-foreground">{categoryTotals.reduce((s, c) => s + c.subCount, 0)} items</td>
                    <td className="pt-4 text-right text-primary">${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                    <td className="pt-4 text-right">100%</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ReportsPage;

