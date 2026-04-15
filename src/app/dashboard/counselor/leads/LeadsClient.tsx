"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Phone, ExternalLink, ArrowRightCircle } from "lucide-react";

const STAGES = {
  NEW_LEAD: { label: "New Lead", color: "bg-blue-100 text-blue-800 border-blue-200" },
  INTERESTED: { label: "Interested", color: "bg-amber-100 text-amber-800 border-amber-200" },
  APPLIED: { label: "Applied", color: "bg-purple-100 text-purple-800 border-purple-200" },
  OFFER: { label: "Offer", color: "bg-green-100 text-green-800 border-green-200" },
  VISA: { label: "Visa", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
  ENROLLED: { label: "Enrolled", color: "bg-teal-100 text-teal-800 border-teal-200" },
};

const STAGES_ORDER = ["NEW_LEAD", "INTERESTED", "APPLIED", "OFFER", "VISA", "ENROLLED"];

export default function LeadsClient({ initialLeads, currentStage }: { initialLeads: any[], currentStage: string }) {
  const [isMounted, setIsMounted] = useState(false);
  const [allLeads, setAllLeads] = useState<any[]>([]);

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

    setAllLeads(storedLeads);
  };

  useEffect(() => {
    setIsMounted(true);
    loadLeads();

    window.addEventListener("counselor_leads_updated", loadLeads);
    return () => window.removeEventListener("counselor_leads_updated", loadLeads);
  }, [initialLeads]);

  useEffect(() => {
    if (isMounted) {
      const stored = localStorage.getItem("counselor_leads");
      if (stored && stored !== JSON.stringify(allLeads)) {
        setAllLeads(JSON.parse(stored));
      }
    }
  });

  const pushToNextStage = (leadId: string) => {
    setAllLeads((prevLeads) => {
      const updatedLeads = prevLeads.map((lead) => {
        if (lead.id === leadId) {
          const currentIndex = STAGES_ORDER.indexOf(lead.stage);
          if (currentIndex !== -1 && currentIndex < STAGES_ORDER.length - 1) {
            return { ...lead, stage: STAGES_ORDER[currentIndex + 1] };
          }
        }
        return lead;
      });
      localStorage.setItem("counselor_leads", JSON.stringify(updatedLeads));
      window.dispatchEvent(new Event("counselor_leads_updated"));
      return updatedLeads;
    });
  };

  if (!isMounted) return <div className="p-8 text-center text-gray-500 animate-pulse">Loading leads...</div>;

  const stageInfo = STAGES[currentStage as keyof typeof STAGES] || STAGES.NEW_LEAD;
  const filteredLeads = allLeads.filter((l) => l.stage === currentStage);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard/counselor"
          className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors bg-white text-gray-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">{stageInfo.label} Students</h1>
            <span className={`text-xs uppercase font-bold px-3 py-1 rounded-full border ${stageInfo.color}`}>
              {filteredLeads.length} Total
            </span>
          </div>
          <p className="text-sm text-gray-500">Showing all students currently in the {stageInfo.label} stage.</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex-1 pb-10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Source
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <p className="text-lg font-medium text-gray-600">No students found.</p>
                      <p className="mt-1 text-gray-400">There are no students currently in this stage.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const currentIdx = STAGES_ORDER.indexOf(lead.stage);
                  const isLastStage = currentIdx === STAGES_ORDER.length - 1;

                  return (
                    <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                            {lead.name.charAt(0)}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{lead.name}</div>
                            <div className="text-xs text-gray-500">Added {new Date(lead.createdAt).toLocaleDateString()}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex flex-col space-y-1">
                          <span className="flex items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-gray-400" /> {lead.email}
                          </span>
                          {lead.phone && (
                            <span className="flex items-center gap-2">
                              <Phone className="w-3.5 h-3.5 text-gray-400" /> {lead.phone}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md border border-gray-200">
                          {lead.source || "N/A"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-gray-700">{lead.score}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-3">
                          <Link href={`/dashboard/counselor/leads/${lead.id}`} className="text-slate-600 hover:text-slate-900 flex items-center gap-1 font-semibold transition-colors">
                            <ExternalLink className="h-4 w-4" />
                            Profile
                          </Link>
                          
                          {!isLastStage && (
                            <button
                              onClick={() => pushToNextStage(lead.id)}
                              className="text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-md flex items-center gap-1.5 font-medium transition-colors shadow-sm"
                            >
                              Push to Next
                              <ArrowRightCircle className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
