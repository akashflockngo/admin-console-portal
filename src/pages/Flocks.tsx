import { useState } from "react";
import {
  Users,
  Activity,
  FileStack,
  Eye,
  ChevronDown,
  Filter,
  TrendingUp,
} from "lucide-react";
import Layout from "../components/Layout";

interface Flock {
  id: string;
  name: string;
  organizer: string;
  members: number;
  activities: number;
  uploads: number;
  status: "active" | "inactive" | "growing";
  growth: string;
  createdAt: string;
  engagement: number;
}

const mockFlocks: Flock[] = [
  {
    id: "f1",
    name: "Tech Enthusiasts Delhi",
    organizer: "Rajesh Kumar",
    members: 2847,
    activities: 156,
    uploads: 842,
    status: "active",
    growth: "+28%",
    createdAt: "6 months ago",
    engagement: 85,
  },
  {
    id: "f2",
    name: "Weekend Hikers Mumbai",
    organizer: "Priya Sharma",
    members: 1923,
    activities: 98,
    uploads: 1203,
    status: "active",
    growth: "+15%",
    createdAt: "8 months ago",
    engagement: 72,
  },
  {
    id: "f3",
    name: "Startup Network Pune",
    organizer: "Sneha Gupta",
    members: 1567,
    activities: 205,
    uploads: 456,
    status: "growing",
    growth: "+42%",
    createdAt: "4 months ago",
    engagement: 88,
  },
  {
    id: "f4",
    name: "Book Club Bangalore",
    organizer: "Amit Patel",
    members: 456,
    activities: 34,
    uploads: 123,
    status: "inactive",
    growth: "-5%",
    createdAt: "12 months ago",
    engagement: 32,
  },
  {
    id: "f5",
    name: "Photography Society Chennai",
    organizer: "Deepa Nair",
    members: 892,
    activities: 67,
    uploads: 2156,
    status: "active",
    growth: "+18%",
    createdAt: "7 months ago",
    engagement: 76,
  },
  {
    id: "f6",
    name: "Fitness & Wellness Group Kolkata",
    organizer: "Rahul Singh",
    members: 1234,
    activities: 89,
    uploads: 345,
    status: "active",
    growth: "+12%",
    createdAt: "5 months ago",
    engagement: 68,
  },
];

export default function FlocksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("members");

  // Filter and search flocks
  let filteredFlocks = mockFlocks.filter((flock) => {
    const matchesSearch = flock.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || flock.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Sort flocks
  filteredFlocks = [...filteredFlocks].sort((a, b) => {
    switch (sortBy) {
      case "members":
        return b.members - a.members;
      case "activities":
        return b.activities - a.activities;
      case "engagement":
        return b.engagement - a.engagement;
      case "growth":
        return parseFloat(b.growth) - parseFloat(a.growth);
      default:
        return 0;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-50 text-green-700";
      case "growing":
        return "bg-blue-50 text-blue-700";
      case "inactive":
        return "bg-amber-50 text-amber-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getEngagementColor = (engagement: number) => {
    if (engagement >= 80) return "text-green-600";
    if (engagement >= 60) return "text-blue-600";
    return "text-amber-600";
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Flock Management
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Monitor all flocks, engagement metrics, and organiser success
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white rounded-2xl border border-[#FFE3D1]/45 p-6 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search flocks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#e74728]/20 focus:border-[#e74728] transition text-sm"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#e74728]/20 focus:border-[#e74728] transition text-sm appearance-none"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="growing">Growing</option>
                <option value="inactive">Inactive</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>

            {/* Sort By */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#e74728]/20 focus:border-[#e74728] transition text-sm appearance-none"
              >
                <option value="members">Sort by Members</option>
                <option value="activities">Sort by Activities</option>
                <option value="engagement">Sort by Engagement</option>
                <option value="growth">Sort by Growth</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Flocks Table Card */}
        <div className="bg-white rounded-2xl border border-[#FFE3D1]/45 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-[#FFE3D1]/45 text-left bg-slate-50/50">
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Flock Name
                  </th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Organiser
                  </th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
                    Members
                  </th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
                    Activities
                  </th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
                    Uploads
                  </th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
                    Engagement
                  </th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
                    Growth
                  </th>
                  <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredFlocks.map((flock) => (
                  <tr
                    key={flock.id}
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition duration-150"
                  >
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-bold text-slate-800">{flock.name}</p>
                        <p className="text-[10px] text-slate-400 font-semibold mt-1">
                          Created {flock.createdAt}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-700 font-semibold text-sm">
                      {flock.organizer}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-2 text-slate-600 text-sm">
                        <Users className="w-4 h-4 text-slate-400" />
                        <span className="font-semibold">
                          {flock.members.toLocaleString()}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-2 text-slate-600 text-sm">
                        <Activity className="w-4 h-4 text-slate-400" />
                        <span className="font-semibold">{flock.activities}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-2 text-slate-600 text-sm">
                        <FileStack className="w-4 h-4 text-slate-400" />
                        <span className="font-semibold">{flock.uploads}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`font-bold text-sm ${getEngagementColor(flock.engagement)}`}>
                        {flock.engagement}%
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold ${getStatusColor(flock.status)}`}>
                        {flock.status.charAt(0).toUpperCase() + flock.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`font-bold text-sm ${
                        flock.growth.startsWith("+") ? "text-green-600" : "text-amber-600"
                      }`}>
                        {flock.growth}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button className="p-2 rounded-lg hover:bg-slate-100 transition inline-block">
                        <Eye className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* No results */}
          {filteredFlocks.length === 0 && (
            <div className="text-center py-12 p-8">
              <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 font-medium">No flocks match your filters</p>
            </div>
          )}
        </div>

        {/* Results summary */}
        <div className="text-xs text-slate-400 font-semibold">
          Showing <span className="text-slate-600 font-bold">{filteredFlocks.length}</span> of{" "}
          <span className="text-slate-600 font-bold">{mockFlocks.length}</span> flocks
        </div>
      </div>
    </Layout>
  );
}
