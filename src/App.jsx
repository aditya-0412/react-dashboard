import React, { useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import KPI from "./components/KPI";
import OrdersTable from "./components/OrdersTable";
import MenuManager from "./components/MenuManager";
import Reservations from "./components/Reservations";
import KitchenView from "./components/KitchenView";
import Charts from "./components/Charts";
import useDarkMode from "./hooks/useDarkMode";
import { salesByDay } from "./data/mockData";

export default function App() {
  const [isDark, setIsDark] = useDarkMode();
  const [globalSearch, setGlobalSearch] = useState("");
  const [view, setView] = useState("dashboard");
  const kpis = useMemo(() => {
    const total = salesByDay.reduce((s, i) => s + i.sales, 0);
    const orders = salesByDay.reduce((s, i) => s + i.orders, 0);
    const avgOrder = Math.round(total / Math.max(1, orders));
    return { total, orders, avgOrder };
  }, []);

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Sidebar active={view} onNavigate={setView} />
      <div className="flex-1 flex flex-col">
        <Header
          isDark={isDark}
          setIsDark={setIsDark}
          onGlobalSearch={setGlobalSearch}
          globalSearch={globalSearch}
        />
        <main className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <KPI
              title="Weekly Revenue"
              value={`₹${kpis.total.toLocaleString()}`}
              delta={12}
            />
            <KPI title="Total Orders" value={kpis.orders} delta={5} />
            <KPI title="Avg Order Value" value={`₹${kpis.avgOrder}`} />
          </div>

          <div className="mt-6">
            {view === "dashboard" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Charts />
                </div>
                <div className="lg:col-span-1">
                  <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                    <h3 className="text-sm text-slate-500 mb-2">
                      Realtime Feed
                    </h3>
                    <ul className="text-sm space-y-2">
                      <li className="py-2 border-b dark:border-slate-700">
                        New order received - #104
                      </li>
                      <li className="py-2 border-b dark:border-slate-700">
                        Reservation confirmed - R-003
                      </li>
                      <li className="py-2">Inventory low: Tomatoes</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {view === "orders" && <OrdersTable globalSearch={globalSearch} />}
            {view === "menu" && <MenuManager />}
            {view === "reservations" && <Reservations />}
            {view === "kitchen" && <KitchenView />}
          </div>
        </main>
      </div>
    </div>
  );
}
