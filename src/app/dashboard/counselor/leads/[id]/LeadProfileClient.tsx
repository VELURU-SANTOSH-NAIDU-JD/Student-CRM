"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Phone, Calendar, User, MapPin, Target, Activity, FileText } from "lucide-react";

const STAGES = {
  NEW_LEAD: { label: "New Lead", color: "bg-blue-100 text-blue-800 border-blue-200" },
  INTERESTED: { label: "Interested", color: "bg-amber-100 text-amber-800 border-amber-200" },
  APPLIED: { label: "Applied", color: "bg-purple-100 text-purple-800 border-purple-200" },
  OFFER: { label: "Offer", color: "bg-green-100 text-green-800 border-green-200" },
  VISA: { label: "Visa", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
  ENROLLED: { label: "Enrolled", color: "bg-teal-100 text-teal-800 border-teal-200" },
};

export default function LeadProfileClient({ initialLead, leadId }: { initialLead: any, leadId: string }) {
  const [isMounted, setIsMounted] = useState(false);
  const [lead, setLead] = useState<any>(initialLead);

  useEffect(() => {
    setIsMounted(true);
    
    // Check local storage for the most fresh version of this lead
    const storedStr = localStorage.getItem("counselor_leads");
    if (storedStr) {
      const storedLeads = JSON.parse(storedStr);
      const foundLead = storedLeads.find((l: any) => l.id === leadId);
      if (foundLead) {
        setLead(foundLead);
      }
    }
  }, [leadId]);

  if (!isMounted) return <div className="p-8 text-center text-gray-500 animate-pulse">Loading profile...</div>;

  if (!lead) return (
    <div className="p-12 flex flex-col items-center justify-center text-center max-w-lg mx-auto">
      <div className="bg-red-50 text-red-600 rounded-full w-16 h-16 flex items-center justify-center mb-4">
        <User size={32} />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Student Not Found</h2>
      <p className="text-gray-500 mb-6">We couldn't locate this student's profile in the pipeline. It might have been deleted or never existed.</p>
      <Link href="/dashboard/counselor" className="bg-blue-600 text-white rounded-lg px-6 py-2.5 font-medium hover:bg-blue-700 transition">
        Return to Pipeline
      </Link>
    </div>
  );

  const stageInfo = STAGES[lead.stage as keyof typeof STAGES] || STAGES.NEW_LEAD;

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 w-full h-full flex flex-col pt-2">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href={`/dashboard/counselor/leads?stage=${lead.stage}`}
            className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors bg-white text-gray-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">{lead.name}</h1>
            <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
              <Calendar className="w-4 h-4" /> Added {new Date(lead.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        
        <div className={`px-4 py-1.5 rounded-full border text-sm font-bold flex items-center gap-2 shadow-sm ${stageInfo.color}`}>
          <div className={`w-2 h-2 rounded-full ${stageInfo.color.split(" ")[1].replace('text-', 'bg-')}`}></div>
          {stageInfo.label} Stage
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Contact Details */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 font-semibold text-gray-700 flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              Contact Info
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" /> Email
                </label>
                <div className="text-gray-900 font-medium">
                  {lead.email}
                </div>
              </div>
              
              {lead.phone && (
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> Phone
                  </label>
                  <div className="text-gray-900 font-medium">
                    {lead.phone}
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5" /> Source
                </label>
                <div className="inline-block mt-1 bg-gray-100 text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-md border border-gray-200">
                  {lead.source || "Direct"}
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 font-semibold text-gray-700 flex items-center gap-2">
              <Activity className="w-4 h-4 text-gray-400" />
              Engagement
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-medium">Lead Score</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2.5">
                    <div className={`${lead.score > 70 ? 'bg-green-500' : lead.score > 40 ? 'bg-amber-500' : 'bg-red-500'} h-2.5 rounded-full`} style={{ width: `${Math.min(100, Math.max(0, lead.score))}%` }}></div>
                  </div>
                  <span className="text-lg font-bold text-gray-900 w-8 text-right">{lead.score}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Content/Notes */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden h-full flex flex-col">
            <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 font-semibold text-gray-700 flex items-center gap-2 justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-gray-400" />
                Counselor Notes
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              {lead.notes ? (
                <div className="whitespace-pre-wrap text-gray-700 text-sm leading-relaxed p-4 bg-yellow-50/50 rounded-lg border border-yellow-100">
                  {lead.notes}
                </div>
              ) : (
                <div className="flex flex-col flex-1 items-center justify-center text-center py-12">
                  <FileText className="w-12 h-12 text-gray-200 mb-3" />
                  <h3 className="text-gray-900 font-medium">No notes available</h3>
                  <p className="text-sm text-gray-500 mt-1 max-w-xs">There are currently no internal notes recorded for this student.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
