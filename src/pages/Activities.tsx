import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Users,
  ChevronLeft,
  CalendarDays,
  MapPin,
} from "lucide-react";
import Layout from "../components/Layout";

interface Activity {
  id: string;
  name: string;
  address: string;
  date: string;
  attendees: number;
  image: string;
  status: "Scheduled" | "Launched" | "Draft";
}

const mockActivities: Activity[] = [
  {
    id: "act-1",
    name: "Monsoon Feast in the Park",
    address: "78, MG Road, Indiranagar, Bangalore, Karnataka, 560038",
    date: "May 5, 2026",
    attendees: 245,
    image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=600&auto=format&fit=crop&q=80",
    status: "Scheduled",
  },
  {
    id: "act-2",
    name: "Ganges Sunrise Jog",
    address: "15, Park Street, Kolkata, West Bengal, 700016",
    date: "May 5, 2026",
    attendees: 245,
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop&q=80",
    status: "Scheduled",
  },
  {
    id: "act-3",
    name: "Desi Board Game Fest",
    address: "22, Marine Drive, Mumbai, Maharashtra, 400020",
    date: "May 5, 2026",
    attendees: 245,
    image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&auto=format&fit=crop&q=80",
    status: "Scheduled",
  },
  {
    id: "act-4",
    name: "Sunset Paddle Adventure",
    address: "9, Residency Road, Hyderabad, Telangana, 500082",
    date: "May 5, 2026",
    attendees: 245,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80",
    status: "Scheduled",
  },
  {
    id: "act-5",
    name: "Weekend Wilderness Camp",
    address: "102, Lonavala Valley, Pune, Maharashtra, 410401",
    date: "Jun 12, 2026",
    attendees: 180,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&auto=format&fit=crop&q=80",
    status: "Launched",
  },
  {
    id: "act-6",
    name: "Art and Pottery Class",
    address: "Crafts Studio, Hauz Khas Village, New Delhi, 110016",
    date: "Jun 20, 2026",
    attendees: 45,
    image: "https://images.unsplash.com/photo-1565192647048-f997ded879ab?w=600&auto=format&fit=crop&q=80",
    status: "Draft",
  },
];

export default function ActivitiesPage() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["Scheduled"]);

  const handleTypeChange = (type: string) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const filteredActivities = mockActivities.filter((act) => {
    return selectedTypes.length === 0 || selectedTypes.includes(act.status);
  });

  return (
    <Layout>
      <div className="space-y-8">
        {/* Back Link Header */}
        <div className="flex items-center">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-slate-800 hover:text-slate-900 font-extrabold text-2xl tracking-tight transition duration-150"
          >
            <ChevronLeft className="w-7 h-7 stroke-[3px]" />
            All Activities ({filteredActivities.length})
          </Link>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Left: Filters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Filters</h2>
            </div>

            {/* Activity Date Filter */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-600">
                Activity Date
              </label>
              
              {/* Start Date */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Start Date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#e74728]/20 focus:border-[#e74728] transition text-sm"
                />
                <CalendarDays className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>

              {/* End Date */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="End Date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#e74728]/20 focus:border-[#e74728] transition text-sm"
                />
                <CalendarDays className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Activity Type Checkbox Filter */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-600">
                Activity Type
              </label>
              
              <div className="space-y-2.5">
                {["Scheduled", "Launched", "Draft"].map((type) => {
                  const isChecked = selectedTypes.includes(type);
                  return (
                    <label
                      key={type}
                      className="flex items-center gap-3 cursor-pointer select-none text-sm font-semibold text-slate-700 hover:text-slate-900"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleTypeChange(type)}
                        className="w-5 h-5 rounded-md border-slate-300 text-[#e74728] focus:ring-[#e74728] focus:ring-offset-0 cursor-pointer accent-[#ef7f23] transition-all"
                      />
                      <span>{type}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Cards Grid */}
          <div className="lg:col-span-3">
            {filteredActivities.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-[#FFE3D1]/45 p-8 shadow-sm">
                <p className="text-slate-500 font-medium">No activities match your filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredActivities.map((act) => (
                  <div
                    key={act.id}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg transition duration-200"
                  >
                    {/* Image */}
                    <div className="h-44 w-full overflow-hidden relative">
                      <img
                        src={act.image}
                        alt={act.name}
                        className="w-full h-full object-cover"
                      />
                      {/* Status Tag */}
                      <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold shadow-sm ${
                        act.status === "Scheduled"
                          ? "bg-[#FFF5EE] text-[#e74728]"
                          : act.status === "Launched"
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}>
                        {act.status}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 space-y-3.5">
                      <h3 className="font-extrabold text-slate-800 text-base leading-snug">
                        {act.name}
                      </h3>
                      
                      {/* Address */}
                      <div className="flex items-start gap-1.5 text-slate-500 text-xs leading-relaxed min-h-[36px]">
                        <MapPin className="w-3.5 h-3.5 mt-0.5 text-slate-400 flex-shrink-0" />
                        <span>{act.address}</span>
                      </div>

                      {/* Footer Info */}
                      <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{act.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>{act.attendees} Members Going</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
