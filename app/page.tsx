"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formData: form }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No output received.");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className={"text-3xl font-bold mb-2 text-cyan-400"}>AI Hair Transformation Plan</h1>
        <p className="text-gray-400 mb-8">Generate hair color and style transformation roadmaps</p>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div className="space-y-3">
          <textarea placeholder="e.g. Dark brown, medium length, wavy, previously colored" value={form.currentHair || ""} onChange={e => setForm(f => ({...f, currentHair: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          <textarea placeholder="e.g. Ash blonde balayage, vivid fashion colors, natural highlights" value={form.desiredLook || ""} onChange={e => setForm(f => ({...f, desiredLook: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          <select value={form.skinTone || ""} onChange={e => setForm(f => ({...f, skinTone: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"><option value=""></option><option value="">Skin Tone</option><option value="fair">Fair</option><option value="light">Light</option><option value="medium">Medium</option><option value="tan">Tan</option><option value="dark">Dark</option></select>
          <select value={form.maintenanceTolerance || ""} onChange={e => setForm(f => ({...f, maintenanceTolerance: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"><option value=""></option><option value="">Maintenance Tolerance</option><option value="low">Low (I want it to last)</option><option value="moderate">Moderate (touch-ups every 6-8 weeks OK)</option><option value="high">High (frequent salon visits)</option></select>
          <select value={form.budget || ""} onChange={e => setForm(f => ({...f, budget: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"><option value=""></option><option value="">Budget</option><option value="budget">Budget ($100-$300/session)</option><option value="mid">Mid-Range ($300-$600/session)</option><option value="luxury">Luxury ($600+/session)</option></select>
          <select value={form.lifestyle || ""} onChange={e => setForm(f => ({...f, lifestyle: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white"><option value=""></option><option value="">Lifestyle / Activity Level</option><option value="active">Active / Works out daily</option><option value="normal">Normal Activity</option><option value="sedentary">Sedentary / Office</option><option value="outdoor">Heavy Outdoor Exposure</option></select>
          <textarea placeholder="e.g. wedding in 3 months, job interview next month" value={form.upcomingEvents || ""} onChange={e => setForm(f => ({...f, upcomingEvents: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          <textarea placeholder="e.g. Highlights in 2023, bleached in 2024, box dye used" value={form.colorHistory || ""} onChange={e => setForm(f => ({...f, colorHistory: e.target.value}))} className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 h-20" />
          </div>
          <button type="submit" disabled={loading}
            className={"w-full py-3 px-6 rounded-lg font-semibold bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white transition"}>
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>
        {error && <div className="p-4 rounded-lg bg-red-900/50 text-red-300">{error}</div>}
        {output && <div className="p-6 rounded-lg bg-gray-800 whitespace-pre-wrap text-gray-200 font-mono text-sm border border-gray-700">{output}</div>}
      </div>
    </div>
  );
}
