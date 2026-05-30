import { useState } from "react";
import {
  Users,
  Activity,
  MessageSquare,
  Search as SearchIcon,
} from "lucide-react";
import Layout from "../components/Layout";

interface SearchResult {
  id: string;
  type: "user" | "flock" | "activity";
  name: string;
  description: string;
  meta: string;
  icon: React.ReactNode;
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Mock data for search
  const mockSearchData: SearchResult[] = [
    // Users
    {
      id: "u1",
      type: "user",
      name: "Rajesh Kumar",
      description: "Organiser • Tech Enthusiasts Delhi",
      meta: "+91 98765 43210",
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: "u2",
      type: "user",
      name: "Priya Sharma",
      description: "Organiser • Weekend Hikers Mumbai",
      meta: "+91 87654 32109",
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: "u3",
      type: "user",
      name: "Amit Patel",
      description: "Member • Book Club Bangalore",
      meta: "+91 76543 21098",
      icon: <Users className="w-5 h-5" />,
    },
    // Flocks
    {
      id: "f1",
      type: "flock",
      name: "Tech Enthusiasts Delhi",
      description: "2,847 members • 156 activities",
      meta: "Active • Created 6 months ago",
      icon: <Activity className="w-5 h-5" />,
    },
    {
      id: "f2",
      type: "flock",
      name: "Weekend Hikers Mumbai",
      description: "1,923 members • 98 activities",
      meta: "Active • Created 8 months ago",
      icon: <Activity className="w-5 h-5" />,
    },
    {
      id: "f3",
      type: "flock",
      name: "Book Club Bangalore",
      description: "456 members • 34 activities",
      meta: "Inactive • Created 12 months ago",
      icon: <Activity className="w-5 h-5" />,
    },
    // Activities
    {
      id: "a1",
      type: "activity",
      name: "React Workshop",
      description: "Tech Enthusiasts Delhi • 124 attendees",
      meta: "2 hours ago • 15 comments",
      icon: <MessageSquare className="w-5 h-5" />,
    },
    {
      id: "a2",
      type: "activity",
      name: "Mountain Trek - Himalayas",
      description: "Weekend Hikers Mumbai • 87 attendees",
      meta: "1 day ago • 42 comments",
      icon: <MessageSquare className="w-5 h-5" />,
    },
    {
      id: "a3",
      type: "activity",
      name: "Classic Literature Discussion",
      description: "Book Club Bangalore • 23 attendees",
      meta: "3 days ago • 8 comments",
      icon: <MessageSquare className="w-5 h-5" />,
    },
  ];

  const handleSearch = () => {
    setHasSearched(true);
    if (searchQuery.trim()) {
      const filtered = mockSearchData.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.meta.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "user":
        return "from-blue-50 to-blue-100/50";
      case "flock":
        return "from-[#FFF5EE] to-[#FFFFFF]";
      case "activity":
        return "from-cyan-50 to-cyan-100/50";
      default:
        return "from-slate-50 to-slate-100/50";
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "user":
        return "bg-blue-50 text-blue-700";
      case "flock":
        return "bg-[#FFF5EE] text-[#e74728]";
      case "activity":
        return "bg-cyan-50 text-cyan-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Universal Search
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Search users, flocks, activities, or mobile numbers across the portal
          </p>
        </div>

        {/* Search Input Card */}
        <div className="bg-white rounded-2xl border border-[#FFE3D1]/45 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                placeholder="Enter search term (e.g. 'Hikers', 'Rajesh', '+91')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#e74728]/20 focus:border-[#e74728] transition text-sm"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-6 py-3 bg-gradient-to-r from-[#e74728] to-[#ef7f23] text-white font-bold rounded-xl shadow-md shadow-orange-500/10 hover:opacity-95 transition duration-150 active:scale-95 text-sm"
            >
              Search
            </button>
          </div>
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800">
              Results ({searchResults.length})
            </h2>

            {searchResults.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-[#FFE3D1]/45 p-8 shadow-sm">
                <p className="text-slate-500 font-medium">No results found for "{searchQuery}"</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-gradient-to-br ${getTypeColor(
                      item.type
                    )} p-6 rounded-2xl border border-[#FFE3D1]/30 shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between h-48`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 bg-white/80 rounded-xl text-[#e74728] shadow-sm flex items-center justify-center">
                          {item.icon}
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getTypeBadgeColor(
                          item.type
                        )}`}>
                          {item.type}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-slate-800 text-base leading-snug truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold mt-1 truncate">
                        {item.description}
                      </p>
                    </div>
                    <div className="text-[10px] text-slate-400 font-semibold border-t border-slate-100/50 pt-3">
                      {item.meta}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
