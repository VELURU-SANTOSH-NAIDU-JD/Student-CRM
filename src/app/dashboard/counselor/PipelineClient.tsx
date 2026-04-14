"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const STAGES = [
  { id: "NEW_LEAD", label: "New Lead", color: "bg-blue-100 text-blue-800 border-blue-200" },
  { id: "INTERESTED", label: "Interested", color: "bg-amber-100 text-amber-800 border-amber-200" },
  { id: "APPLIED", label: "Applied", color: "bg-purple-100 text-purple-800 border-purple-200" },
  { id: "OFFER", label: "Offer", color: "bg-green-100 text-green-800 border-green-200" },
  { id: "VISA", label: "Visa", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
  { id: "ENROLLED", label: "Enrolled", color: "bg-teal-100 text-teal-800 border-teal-200" },
]

export default function PipelineClient({ initialLeads }: { initialLeads: any[] }) {
  const [isMounted, setIsMounted] = useState(false);
  const [leads, setLeads] = useState<any[]>([]);

  const loadLeads = () => {
    let storedLeads: any[] = [];
    const storedStr = localStorage.getItem("counselor_leads");
    if (storedStr) {
      storedLeads = JSON.parse(storedStr);
    }

    // Merge any new leads from database that aren't in local storage yet
    const storedIds = new Set(storedLeads.map((l) => l.id));
    const newLeads = initialLeads.filter((l) => !storedIds.has(l.id));

    if (newLeads.length > 0) {
      storedLeads = [...storedLeads, ...newLeads];
      localStorage.setItem("counselor_leads", JSON.stringify(storedLeads));
      window.dispatchEvent(new Event("counselor_leads_updated"));
    }

    if (storedLeads.length === 0 && initialLeads.length > 0) {
      localStorage.setItem("counselor_leads", JSON.stringify(initialLeads));
      storedLeads = initialLeads;
      window.dispatchEvent(new Event("counselor_leads_updated"));
    }

    setLeads(storedLeads);
  };

  useEffect(() => {
    setIsMounted(true);
    loadLeads();

    // Listen to custom event for local storage updates in same window
    window.addEventListener("counselor_leads_updated", loadLeads);
    // Listen to window focus to refresh router cache staleness
    window.addEventListener("focus", loadLeads);
    
    return () => {
      window.removeEventListener("counselor_leads_updated", loadLeads);
      window.removeEventListener("focus", loadLeads);
    };
  }, [initialLeads]);

  // Run load manually on every render to bust Next.js client router cache if possible
  // we do a quick check to see if storage changed without triggering loops
  useEffect(() => {
    if (isMounted) {
      const stored = localStorage.getItem("counselor_leads");
      if (stored && stored !== JSON.stringify(leads)) {
        setLeads(JSON.parse(stored));
      }
    }
  });

  if (!isMounted) return <div className="p-8 text-center text-gray-500 animate-pulse">Loading pipeline...</div>;

  return (
    <div className="space-y-6 h-full flex flex-col max-w-5xl mx-auto w-full">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Student Pipeline</h1>
        <p className="text-sm text-gray-500">Manage your assigned prospects and update stages.</p>
      </div>

      <div className="flex flex-col gap-4 flex-1 py-2">
        {STAGES.map((stage) => {
          const stageLeads = leads.filter((l) => l.stage === stage.id);
          return (
            <Link
              href={`/dashboard/counselor/leads?stage=${stage.id}`}
              key={stage.id}
              className="flex items-center justify-between p-4 sm:p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all hover:border-blue-300 group"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <div className={`w-2 sm:w-3 h-10 sm:h-12 rounded-full ${stage.color.split(" ")[0]}`}></div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{stage.label}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">View students currently in this stage</p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-8 pr-2">
                <div className="flex flex-col items-center sm:items-end">
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900 leading-none">{stageLeads.length}</span>
                </div>
                <div className="p-2 sm:p-3 bg-gray-50 border border-gray-100 rounded-full group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors shadow-sm group-hover:shadow">
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
