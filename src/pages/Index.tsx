import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Users,
  Activity,
  TrendingUp,
  FileStack,
  Flame,
  AlertCircle,
  ChevronRight,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const engagementData = [
  { name: "Mon", active: 120, inactive: 30 },
  { name: "Tue", active: 145, inactive: 25 },
  { name: "Wed", active: 168, inactive: 20 },
  { name: "Thu", active: 195, inactive: 18 },
  { name: "Fri", active: 220, inactive: 15 },
  { name: "Sat", active: 245, inactive: 12 },
  { name: "Sun", active: 210, inactive: 25 },
];

const growthData = [
  { name: "Week 1", value: 245 },
  { name: "Week 2", value: 312 },
  { name: "Week 3", value: 428 },
  { name: "Week 4", value: 587 },
  { name: "Week 5", value: 756 },
  { name: "Week 6", value: 892 },
];

const flockStatusData = [
  { name: "Active", value: 68, color: "#e74728" },
  { name: "Inactive", value: 22, color: "#a0aec0" },
  { name: "Growing", value: 10, color: "#0ea5e9" },
];

const recentActivities = [
  {
    id: 1,
    flock: "Tech Enthusiasts Delhi",
    organizer: "Rajesh Kumar",
    activity: "3 new members joined",
    time: "2 hours ago",
    type: "member",
  },
  {
    id: 2,
    flock: "Weekend Hikers Mumbai",
    organizer: "Priya Sharma",
    activity: "12 photos uploaded",
    time: "4 hours ago",
    type: "upload",
  },
  {
    id: 3,
    flock: "Book Club Bangalore",
    organizer: "Amit Patel",
    activity: "New activity created",
    time: "6 hours ago",
    type: "activity",
  },
  {
    id: 4,
    flock: "Startup Network Pune",
    organizer: "Sneha Gupta",
    activity: "Flock setup completed",
    time: "1 day ago",
    type: "setup",
  },
];

const topFlocks = [
  {
    id: 1,
    name: "Tech Enthusiasts Delhi",
    members: 2847,
    activities: 156,
    uploads: 842,
    growth: "+28%",
  },
  {
    id: 2,
    name: "Weekend Hikers Mumbai",
    members: 1923,
    activities: 98,
    uploads: 1203,
    growth: "+15%",
  },
  {
    id: 3,
    name: "Startup Network Pune",
    members: 1567,
    activities: 205,
    uploads: 456,
    growth: "+42%",
  },
];

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome Section & Buttons Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
              Hi Ankit, Good Morning
            </h1>
            <p className="text-slate-500 font-medium mt-2">
              Manage your flocks and activities
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-2.5 border border-[#e74728] text-[#e74728] font-bold text-sm rounded-full hover:bg-[#FFF5EE] transition duration-150 active:scale-95">
              Create Flock
            </button>
            <button className="px-6 py-2.5 bg-gradient-to-r from-[#e74728] to-[#ef7f23] text-white font-bold text-sm rounded-full shadow-md shadow-orange-500/10 hover:opacity-90 transition duration-150 active:scale-95">
              Create Activity
            </button>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            title="Total Members"
            value="369"
            trend="+25 this month"
            icon={<Users className="w-5 h-5 text-[#e74728]" />}
          />
          <MetricCard
            title="Total Activities"
            value="14"
            trend="+2 this month"
            icon={<Activity className="w-5 h-5 text-[#e74728]" />}
          />
          <MetricCard
            title="Active Flocks"
            value="10"
            trend="+2 this month"
            icon={<Flame className="w-5 h-5 text-[#e74728]" />}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Engagement Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#FFE3D1]/45 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4">
              Weekly Active vs Inactive Flocks
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f8fafc" />
                <XAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #ffe3d1",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="active"
                  stroke="#e74728"
                  strokeWidth={3}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="inactive"
                  stroke="#cbd5e1"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Flock Status Pie */}
          <div className="bg-white rounded-2xl border border-[#FFE3D1]/45 p-6 shadow-sm flex flex-col justify-between">
            <h3 className="text-lg font-bold text-slate-800 mb-2">
              Flock Status Distribution
            </h3>
            <div className="flex-1 flex items-center justify-center min-h-[220px]">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={flockStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {flockStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-slate-50 pt-4 mt-2">
              {flockStatusData.map((item) => (
                <div key={item.name} className="text-center">
                  <div className="flex items-center justify-center gap-1 text-[11px] text-slate-500 mb-0.5">
                    <span
                      className="w-2 h-2 rounded-full inline-block"
                      style={{ backgroundColor: item.color }}
                    ></span>
                    <span className="truncate">{item.name}</span>
                  </div>
                  <p className="font-bold text-slate-800 text-sm">{item.value}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Growth & Activity Lists */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* New Flock Onboarding */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#FFE3D1]/45 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4">
              New Flock Onboarding Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f8fafc" />
                <XAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #ffe3d1",
                    borderRadius: "12px",
                  }}
                />
                <Bar dataKey="value" fill="#ef7f23" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity List */}
          <div className="bg-white rounded-2xl border border-[#FFE3D1]/45 p-6 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800">
                Recent Activities
              </h3>
              <Link to="/activities" className="text-xs font-bold text-[#e74728] hover:underline">
                View All &gt;
              </Link>
            </div>
            <div className="space-y-4 flex-1 overflow-y-auto max-h-[300px] pr-1">
              {recentActivities.map((act) => (
                <div
                  key={act.id}
                  className="flex gap-3 p-3 rounded-xl bg-slate-50/50 border border-slate-100/70 hover:bg-slate-50 transition"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF5EE] flex items-center justify-center flex-shrink-0 text-[#e74728]">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-800 truncate">{act.flock}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed truncate">
                      <span className="font-semibold text-slate-700">{act.organizer}</span> — {act.activity}
                    </p>
                    <span className="text-[9px] text-slate-400 font-medium mt-1.5 inline-block">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Performing Flocks */}
        <div className="bg-white rounded-2xl border border-[#FFE3D1]/45 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">
              Top Performing Flocks
            </h3>
            <Link to="/flocks" className="text-xs font-bold text-[#e74728] hover:underline">
              View All &gt;
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-[#FFE3D1]/45 text-left">
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Flock Name
                  </th>
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Members
                  </th>
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Activities
                  </th>
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Uploads
                  </th>
                  <th className="py-3 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Growth
                  </th>
                </tr>
              </thead>
              <tbody>
                {topFlocks.map((flock) => (
                  <tr
                    key={flock.id}
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition duration-150"
                  >
                    <td className="py-4 px-4 font-bold text-slate-800">
                      {flock.name}
                    </td>
                    <td className="py-4 px-4 text-slate-600 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-slate-400" />
                        {flock.members.toLocaleString()}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-600 text-sm">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-slate-400" />
                        {flock.activities}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-600 text-sm">
                      <div className="flex items-center gap-2">
                        <FileStack className="w-4 h-4 text-slate-400" />
                        {flock.uploads}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold">
                        <TrendingUp className="w-3 h-3" />
                        {flock.growth}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}

interface MetricCardProps {
  title: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
}

function MetricCard({ title, value, trend, icon }: MetricCardProps) {
  return (
    <div className="relative overflow-hidden bg-[#fff8f5] rounded-2xl border border-[#ffe3d1]/50 p-6 shadow-sm hover:shadow-md transition duration-200 flex items-center gap-5">
      {/* Abstract background circular graphic */}
      <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-[#e74728]/5 rounded-full pointer-events-none"></div>

      {/* Icon block */}
      <div className="w-12 h-12 bg-[#ffe3d1]/60 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
        {icon}
      </div>

      {/* Stats block */}
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{title}</p>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-3xl font-extrabold text-slate-800 leading-none">{value}</span>
          <span className="text-xs font-bold text-[#e74728] leading-none">{trend}</span>
        </div>
      </div>
    </div>
  );
}
