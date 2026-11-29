"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Video,
  Calendar,
  Activity,
  Star,
  Play,
  HeartPulse,
  CheckCircle2,
  Shield,
  ArrowRight,
  Phone,
  Mic,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Splite } from "@/components/ui/splite";
import { PromptBoxDemo } from "@/components/ui/demo";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-teal-200 scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="flex items-center gap-2">
          <HeartPulse className="w-8 h-8 text-teal-600" />
          <span className="text-xl font-bold tracking-tight text-slate-900">CareFlow</span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-slate-600">
          <a href="#services" className="hover:text-teal-600 transition-colors">Services</a>
          <a href="#specialists" className="hover:text-teal-600 transition-colors">Specialists</a>
          <a href="#tracking" className="hover:text-teal-600 transition-colors">Health Tracking</a>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-teal-600 hover:text-teal-700 hover:bg-teal-50 hidden sm:flex" onClick={() => router.push("/login")}>Log in</Button>
          <Button className="bg-teal-600 text-white hover:bg-teal-700 shadow-md shadow-teal-200 rounded-full px-6" onClick={() => router.push("/prediction")}>Book Consult</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 overflow-hidden md:px-12 lg:px-24">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-blue-50/50 -z-10" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-teal-100/50 rounded-full blur-3xl -z-10" />
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-teal-700 bg-teal-100 rounded-full">
              <span className="relative flex w-2 h-2"><span className="absolute inline-flex w-full h-full bg-teal-400 rounded-full opacity-75 animate-ping" /><span className="relative inline-flex w-2 h-2 bg-teal-500 rounded-full" /></span>
              24/7 Virtual Care Available
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-slate-900">Your health,<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">anywhere you are.</span></h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">Connect with top-rated specialists via secure video consultations, track your vital metrics, and manage your health journey—all from one beautifully simple platform.</p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-200/50 rounded-full h-14 px-8 text-lg" onClick={() => router.push("/prediction")}>Find a Doctor</Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg border-slate-200 bg-white/50 hover:bg-white hover:text-teal-700 shadow-sm gap-2" onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}><Play className="w-5 h-5 fill-teal-600 text-teal-600" />See how it works</Button>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                <Image src="/doc_1.png" width={40} height={40} alt="Doctor" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" />
                <Image src="/doc_2.png" width={40} height={40} alt="Doctor" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" />
                <Image src="/doc_3.png" width={40} height={40} alt="Doctor" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" />
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-amber-500">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}</div>
                <span className="font-medium text-slate-700">4.9/5</span>{" "}<span className="text-slate-500">from 10k+ patients</span>
              </div>
            </div>
          </div>
          <div className="relative z-10 lg:pl-10 mt-8 lg:mt-0">
            <div className="relative rounded-[2rem] overflow-hidden bg-white shadow-2xl shadow-teal-900/10 border border-white/40 ring-1 ring-black/5 p-2 backdrop-blur-xl">
              <div className="relative rounded-[1.5rem] overflow-hidden bg-slate-100 aspect-[4/3]">
                <Image src="/hero_video.png" alt="Video Consultation" fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2"><span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />12:45</div>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                  <button type="button" aria-label="Video preview" className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition"><Video className="w-5 h-5" /></button>
                  <button type="button" aria-label="End call preview" className="w-14 h-14 bg-red-500 hover:bg-red-600 shadow-lg rounded-full flex items-center justify-center text-white transition"><Phone className="w-6 h-6 rotate-[135deg]" /></button>
                  <button type="button" aria-label="Microphone preview" className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition"><Mic className="w-5 h-5" /></button>
                </div>
              </div>
            </div>
            <div className="absolute -left-4 md:-left-8 top-1/4 bg-white rounded-2xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 animate-[bounce_3s_infinite] flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600"><CheckCircle2 className="w-6 h-6" /></div>
              <div><p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Diagnosis</p><p className="text-sm font-semibold text-slate-900">Confirmed</p></div>
            </div>
            <div className="absolute -right-4 md:-right-6 bottom-1/4 bg-white rounded-2xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 animate-[bounce_4s_infinite] flex items-center gap-4" style={{ animationDelay: "1s" }}>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600"><Shield className="w-6 h-6" /></div>
              <div><p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Prescription</p><p className="text-sm font-semibold text-slate-900">Sent to Pharmacy</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16"><h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Complete healthcare, modernized.</h2><p className="text-lg text-slate-600">Experience a seamless integration of professional consultations and daily health monitoring.</p></div>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard icon={<Video className="w-6 h-6 text-teal-600" />} title="Video Consultations" description="High-definition, secure video calls with certified doctors and specialists from the comfort of your home." color="bg-teal-50" />
          <FeatureCard icon={<Calendar className="w-6 h-6 text-blue-600" />} title="Instant Scheduling" description="Book appointments with zero wait time. Sync directly with your calendar and get automated reminders." color="bg-blue-50" />
          <FeatureCard icon={<Activity className="w-6 h-6 text-emerald-600" />} title="Health Tracking" description="Monitor vital signs, medications, and symptoms securely. Share data seamlessly with your physician." color="bg-emerald-50" />
        </div>
      </section>

      <section id="specialists" className="py-24 bg-white border-y border-slate-100 relative overflow-hidden">
        <div className="absolute -left-64 top-1/2 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"><div className="max-w-2xl"><h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Meet our top specialists</h2><p className="text-lg text-slate-600">Our network includes hundreds of board-certified physicians across 50+ specialties, ready to provide expert care.</p></div><Button variant="outline" className="rounded-full gap-2 border-slate-200" onClick={() => router.push("/prediction")}>View Directory<ArrowRight className="w-4 h-4" /></Button></div>
          <div className="grid md:grid-cols-3 gap-8">
            <SpecialistCard name="Dr. Sarah Jenkins" specialty="Cardiologist" hospital="HeartCare Institute" rating="4.9" reviews="124" image="/doc_2.png" />
            <SpecialistCard name="Dr. Michael Chen" specialty="Primary Care" hospital="Wellness Clinic" rating="5.0" reviews="89" image="/doc_1.png" />
            <SpecialistCard name="Dr. Robert Thorne" specialty="Neurologist" hospital="NeuroHealth Center" rating="4.8" reviews="210" image="/doc_3.png" />
          </div>
        </div>
      </section>

      <section id="tracking" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 bg-teal-500/5 mix-blend-overlay" />
          <Splite ratio={0.5} className="flex-col lg:flex-row h-auto lg:h-[600px]" left={<div className="p-12 md:p-16 flex flex-col justify-center h-full relative z-10 text-white"><div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-md border border-white/10"><Activity className="w-7 h-7 text-teal-400" /></div><h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Track your health<br /><span className="text-teal-400">in your pocket.</span></h2><p className="text-lg text-slate-300 mb-10 max-w-md">Download the CareFlow app to continuously monitor your vitals, chat with your doctors, and manage prescriptions on the go.</p><Button className="w-fit bg-teal-500 hover:bg-teal-600" onClick={() => router.push("/prediction")}>Explore health tools<ArrowRight className="ml-2 h-4 w-4" /></Button></div>} right={<div className="flex h-full items-center justify-center p-10 text-white"><div className="text-center"><HeartPulse className="mx-auto h-20 w-20 text-teal-400" /><p className="mt-4 text-xl font-semibold">Your health, in one place</p><p className="mt-2 text-sm text-slate-300">Start with the symptom checker</p></div></div>} />
        </div>
      </section>

      <section id="prediction" className="bg-white py-12"><PromptBoxDemo /></section>
      <footer className="border-t border-slate-200 bg-white px-6 py-8 text-center text-sm text-slate-500"><p>CareFlow is an informational tool and does not provide medical diagnosis. Consult a qualified healthcare professional.</p></footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) {
  return <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm"><div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl ${color}`}>{icon}</div><h3 className="mb-3 text-xl font-bold text-slate-900">{title}</h3><p className="leading-relaxed text-slate-600">{description}</p></div>;
}

function SpecialistCard({ name, specialty, hospital, rating, reviews, image }: { name: string; specialty: string; hospital: string; rating: string; reviews: string; image: string }) {
  return <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"><Image src={image} width={600} height={420} alt={name} className="h-56 w-full object-cover" /><div className="p-6"><h3 className="text-lg font-bold text-slate-900">{name}</h3><p className="mt-1 text-sm text-teal-700">{specialty}</p><p className="mt-2 text-sm text-slate-500">{hospital}</p><div className="mt-4 flex items-center gap-2 text-sm"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /><span className="font-semibold">{rating}</span><span className="text-slate-400">({reviews} reviews)</span></div></div></div>;
}
