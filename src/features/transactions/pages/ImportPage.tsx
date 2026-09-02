import React from 'react';
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import TransactionParser from "@/components/transaction-parser/TransactionParser";

export const ImportPage: React.FC = () => {
  return (
    <DashboardLayout 
      title="Import Transactions" 
      subtitle="Upload PDF bank statements or CSV files to auto-extract transactions" 
      showTopNavbar={true}
    >
      <TransactionParser />
    </DashboardLayout>
  );
};

export default ImportPage;

