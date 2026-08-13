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
          <span className="text-xl font-bold tracking-tight text-slate-900">
            CareFlow
          </span>
        </div>

        <div className="hidden md:flex gap-8 font-medium text-slate-600">
          <a href="#services" className="hover:text-teal-600 transition-colors">
            Services
          </a>
          <a
            href="#specialists"
            className="hover:text-teal-600 transition-colors"
          >
            Specialists
          </a>
          <a href="#tracking" className="hover:text-teal-600 transition-colors">
            Health Tracking
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            className="text-teal-600 hover:text-teal-700 hover:bg-teal-50 hidden sm:flex"
          >
            Log in
          </Button>

          <Button className="bg-teal-600 text-white hover:bg-teal-700 shadow-md shadow-teal-200 rounded-full px-6">
            Book Consult
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 overflow-hidden md:px-12 lg:px-24">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-blue-50/50 -z-10" />

        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-teal-100/50 rounded-full blur-3xl -z-10" />

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left */}
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-teal-700 bg-teal-100 rounded-full">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full bg-teal-400 rounded-full opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 bg-teal-500 rounded-full" />
              </span>
              24/7 Virtual Care Available
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-slate-900">
              Your health,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">
                anywhere you are.
              </span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Connect with top-rated specialists via secure video consultations,
              track your vital metrics, and manage your health journey—all from
              one beautifully simple platform.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-200/50 rounded-full h-14 px-8 text-lg"
                onClick={() => router.push("/prediction")}
              >
                Find a Doctor
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 rounded-full text-lg border-slate-200 bg-white/50 hover:bg-white hover:text-teal-700 shadow-sm gap-2"
              >
                <Play className="w-5 h-5 fill-teal-600 text-teal-600" />
                See how it works
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                <Image
                  src="/doc_1.png"
                  width={40}
                  height={40}
                  alt="Doctor"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                />

                <Image
                  src="/doc_2.png"
                  width={40}
                  height={40}
                  alt="Doctor"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                />

                <Image
                  src="/doc_3.png"
                  width={40}
                  height={40}
                  alt="Doctor"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                />
              </div>

              <div className="text-sm">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="font-medium text-slate-700">4.9/5</span>{" "}
                <span className="text-slate-500">from 10k+ patients</span>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="relative z-10 lg:pl-10 mt-8 lg:mt-0">
            <div className="relative rounded-[2rem] overflow-hidden bg-white shadow-2xl shadow-teal-900/10 border border-white/40 ring-1 ring-black/5 p-2 backdrop-blur-xl">
              <div className="relative rounded-[1.5rem] overflow-hidden bg-slate-100 aspect-[4/3]">
                <Image
                  src="/hero_video.png"
                  alt="Video Consultation"
                  fill
                  className="object-cover"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  12:45
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                  <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition">
                    <Video className="w-5 h-5" />
                  </button>

                  <button className="w-14 h-14 bg-red-500 hover:bg-red-600 shadow-lg rounded-full flex items-center justify-center text-white transition">
                    <Phone className="w-6 h-6 rotate-[135deg]" />
                  </button>

                  <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition">
                    <Mic className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Diagnosis Badge */}
            <div className="absolute -left-4 md:-left-8 top-1/4 bg-white rounded-2xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 animate-[bounce_3s_infinite] flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Diagnosis
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  Confirmed
                </p>
              </div>
            </div>

            {/* Prescription Badge */}
            <div
              className="absolute -right-4 md:-right-6 bottom-1/4 bg-white rounded-2xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 animate-[bounce_4s_infinite] flex items-center gap-4"
              style={{ animationDelay: "1s" }}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <Shield className="w-6 h-6" />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Prescription
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  Sent to Pharmacy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Complete healthcare, modernized.
          </h2>

          <p className="text-lg text-slate-600">
            Experience a seamless integration of professional consultations and
            daily health monitoring.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Video className="w-6 h-6 text-teal-600" />}
            title="Video Consultations"
            description="High-definition, secure video calls with certified doctors and specialists from the comfort of your home."
            color="bg-teal-50"
          />

          <FeatureCard
            icon={<Calendar className="w-6 h-6 text-blue-600" />}
            title="Instant Scheduling"
            description="Book appointments with zero wait time. Sync directly with your calendar and get automated reminders."
            color="bg-blue-50"
          />

          <FeatureCard
            icon={<Activity className="w-6 h-6 text-emerald-600" />}
            title="Health Tracking"
            description="Monitor vital signs, medications, and symptoms securely. Share data seamlessly with your physician."
            color="bg-emerald-50"
          />
        </div>
      </section>

      {/* Specialists */}
      <section
        id="specialists"
        className="py-24 bg-white border-y border-slate-100 relative overflow-hidden"
      >
        <div className="absolute -left-64 top-1/2 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Meet our top specialists
              </h2>

              <p className="text-lg text-slate-600">
                Our network includes hundreds of board-certified physicians
                across 50+ specialties, ready to provide expert care.
              </p>
            </div>

            <Button
              variant="outline"
              className="rounded-full gap-2 border-slate-200"
            >
              View Directory
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <SpecialistCard
              name="Dr. Sarah Jenkins"
              specialty="Cardiologist"
              hospital="HeartCare Institute"
              rating="4.9"
              reviews="124"
              image="/doc_2.png"
            />

            <SpecialistCard
              name="Dr. Michael Chen"
              specialty="Primary Care"
              hospital="Wellness Clinic"
              rating="5.0"
              reviews="89"
              image="/doc_1.png"
            />

            <SpecialistCard
              name="Dr. Robert Thorne"
              specialty="Neurologist"
              hospital="NeuroHealth Center"
              rating="4.8"
              reviews="210"
              image="/doc_3.png"
            />
          </div>
        </div>
      </section>

      {/* Health Tracking */}
      <section id="tracking" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 bg-teal-500/5 mix-blend-overlay" />

          <Splite
            ratio={0.5}
            className="flex-col lg:flex-row h-auto lg:h-[600px]"
            left={
              <div className="p-12 md:p-16 flex flex-col justify-center h-full relative z-10 text-white">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-md border border-white/10">
                  <Activity className="w-7 h-7 text-teal-400" />
                </div>

                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                  Track your health
                  <br />
                  <span className="text-teal-400">in your pocket.</span>
                </h2>

                <p className="text-lg text-slate-300 mb-10 max-w-md">
                  Download the CareFlow app to continuously monitor your vitals,
                  chat with your doctors, and manage prescriptions on the go.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-white/10 hover:bg-white/20 border border-white/20 transition backdrop-blur-md rounded-xl flex items-center gap-4 px-6 py-3">
                    <AppleIcon className="w-8 h-8" />

                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-wider text-slate-300 font-semibold">
                        Download on the
                      </div>

                      <div className="text-lg font-bold leading-tight">
                        App Store
                      </div>
                    </div>
                  </button>

                  <button className="bg-white/10 hover:bg-white/20 border border-white/20 transition backdrop-blur-md rounded-xl flex items-center gap-4 px-6 py-3">
                    <GooglePlayIcon className="w-8 h-8" />

                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-wider text-slate-300 font-semibold">
                        GET IT ON
                      </div>

                      <div className="text-lg font-bold leading-tight">
                        Google Play
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            }
            right={
              <div className="h-full w-full bg-teal-500/10 flex items-end justify-center pt-16 px-16 relative min-h-[400px]">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 pointer-events-none" />

                <div className="relative z-0 w-full max-w-[280px] aspect-[1/2] rounded-t-[3rem] shadow-2xl overflow-hidden border-x-[8px] border-t-[8px] border-slate-800 bg-white translate-y-[10%] hover:translate-y-0 transition-transform duration-700">
                  <Image
                    src="/app_mockup.png"
                    alt="App Tracking Interface"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* AI Assistant */}
      <section id="ai-assistant" className="w-full">
        <PromptBoxDemo />
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-teal-600" />

            <span className="text-xl font-bold tracking-tight text-slate-900">
              CareFlow
            </span>
          </div>

          <p className="text-slate-500 text-sm">
            © 2026 CareFlow Health Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

/* Feature Card */
function FeatureCard({
  icon,
  title,
  description,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
      <div
        className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>

      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}

/* Specialist Card */
function SpecialistCard({
  name,
  specialty,
  hospital,
  rating,
  reviews,
  image,
}: {
  name: string;
  specialty: string;
  hospital: string;
  rating: string;
  reviews: string;
  image: string;
}) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group cursor-pointer">
      <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm font-semibold text-teal-600 mb-1">
              {specialty}
            </p>

            <h3 className="text-lg font-bold text-slate-900">{name}</h3>

            <p className="text-sm text-slate-500">{hospital}</p>
          </div>

          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />

            <span className="text-sm font-bold text-amber-700">{rating}</span>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full rounded-xl border-slate-200 hover:bg-slate-50 hover:text-teal-700"
        >
          View Profile
        </Button>
      </div>
    </div>
  );
}

/* Phone Icon */
function Phone(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

/* Mic Icon */
function Mic(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </svg>
  );
}

/* Apple Icon */
function AppleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.09 2.31-.86 3.59-.8 1.51.05 2.7.58 3.56 1.6-3.14 1.87-2.61 5.92.51 7.07-1 2.53-2.2 4.08-2.74 4.3z" />
      <path d="M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

/* Google Play Icon */
function GooglePlayIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186c-.161-.137-.282-.321-.361-.531-.079-.21-.118-.436-.118-.666V2.99c0-.214.037-.425.109-.623.072-.198.175-.375.302-.534l.067-.019zm11.233 11.233l4.636 4.636-12.723 7.27a1.48 1.48 0 01-.652.14c-.114.004-.228-.01-.339-.04a1.484 1.484 0 01-1.077-.852l10.155-11.154zm5.556-5.555a1.49 1.49 0 01.378.361c.105.14.184.298.232.467.049.168.074.344.074.52s-.025.352-.074.52a1.48 1.48 0 01-.232.467 1.486 1.486 0 01-.378.361l-3.328-3.328 3.328-3.328c-.12.12-.24.24-.36.36zm-5.556 5.555L4.687.893a1.484 1.484 0 011.077-.852c.11-.03.225-.044.339-.04.225-.002.447.047.652.14l12.723 7.27-4.636 4.636-4.636-4.636z" />
    </svg>
  );
}
