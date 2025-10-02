import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";
import { fetchSales } from "../utils/api";

export default function Charts() {
  const [data, setData] = useState([]);
  useEffect(() => {
    let mounted = true;
    fetchSales().then((res) => {
      if (!mounted) return;
      setData(res);
    });
    return () => {
      mounted = false;
    };
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm h-64">
        <h3 className="text-sm text-slate-500 mb-2">Weekly Sales</h3>
        <ResponsiveContainer width="100%" height="86%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm h-64">
        <h3 className="text-sm text-slate-500 mb-2">Orders</h3>
        <ResponsiveContainer width="100%" height="86%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="orders" barSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
