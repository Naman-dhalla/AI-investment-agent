"use client";

import {
  Building2,
  Globe,
  Briefcase,
  User,
  Calendar,
  MapPin,
} from "lucide-react";

interface Props {
  company: string;
  sector: string;
  industry: string;
  ceo: string;
  founded: string;
  headquarters: string;
}

export default function CompanyHeader({
  company,
  sector,
  industry,
  ceo,
  founded,
  headquarters,
}: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/70 backdrop-blur-xl p-8 mb-8">

      <h1 className="text-5xl font-black text-white">
        {company}
      </h1>

      <p className="text-slate-400 mt-2 text-lg">
        AI Powered Investment Analysis
      </p>

      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className="rounded-2xl bg-slate-800/70 border border-slate-700 p-5">
          <Globe className="text-cyan-400 mb-3" size={26} />
          <p className="text-slate-400 text-sm">SECTOR</p>
          <h3 className="text-white font-bold text-lg">
            {sector}
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-800/70 border border-slate-700 p-5">
          <Briefcase className="text-green-400 mb-3" size={26} />
          <p className="text-slate-400 text-sm">INDUSTRY</p>
          <h3 className="text-white font-bold text-lg">
            {industry}
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-800/70 border border-slate-700 p-5">
          <User className="text-yellow-400 mb-3" size={26} />
          <p className="text-slate-400 text-sm">CEO</p>
          <h3 className="text-white font-bold text-lg">
            {ceo}
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-800/70 border border-slate-700 p-5">
          <Calendar className="text-pink-400 mb-3" size={26} />
          <p className="text-slate-400 text-sm">FOUNDED</p>
          <h3 className="text-white font-bold text-lg">
            {founded}
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-800/70 border border-slate-700 p-5 md:col-span-2">
          <MapPin className="text-orange-400 mb-3" size={26} />
          <p className="text-slate-400 text-sm">HEADQUARTERS</p>
          <h3 className="text-white font-bold text-lg">
            {headquarters}
          </h3>
        </div>

      </div>
    </div>
  );
}