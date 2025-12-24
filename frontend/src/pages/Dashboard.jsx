import React from "react";
import TabNavigation from "../components/TabNavigation";
import DashboardTab from "../components/tabs/DashboardTab";
import TransactionsTab from "../components/tabs/TransactionsTab";
import BudgetTab from "../components/tabs/BudgetTab";
import RecurringTab from "../components/tabs/RecurringTab";

import { useData } from "../contexts/DataContext";

const TABS = {
  DASHBOARD: "Dashboard",
  INCOME: "Income",
  EXPENSE: "Expense",
  INVESTMENT: "Investment",
  BUDGET: "Budget",
  RECURRING: "Recurring",
};

const Dashboard = () => {
  const { activeTab } = useData();

  const renderTab = () => {
    switch (activeTab) {
      case TABS.DASHBOARD:
        return <DashboardTab />;
      case TABS.INCOME:
        return <TransactionsTab type="income" />;
      case TABS.EXPENSE:
        return <TransactionsTab type="expense" />;
      case TABS.INVESTMENT:
        return <TransactionsTab type="investment" />;
      case TABS.BUDGET:
        return <BudgetTab />;
      case TABS.RECURRING:
        return <RecurringTab />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center gap-y-2 py-4 background text-txt">
      <TabNavigation tabs={Object.values(TABS).map(name => ({ name, link: "#" }))} />
      <div className="w-5/6 md:w-4/5 text-center">
        {renderTab()}
      </div>
    </div>
  );
};

export default Dashboard;
