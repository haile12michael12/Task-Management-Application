import React from 'react';
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import TransactionParser from "../components/TransactionParser";

const TransactionsPage = () => {
  return (
    <DashboardLayout title="Transaction Parser" subtitle="Upload and analyze your bank statements" showTopNavbar={true}>
      <TransactionParser />
    </DashboardLayout>
  );
};

export default TransactionsPage;
