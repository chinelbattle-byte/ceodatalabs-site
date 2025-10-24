import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Check, LineChart, BrainCircuit, Shield, Rocket, Sparkles, Building2, BarChart2, Cog, ArrowRight, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-slate-900 text-[17px] md:text-[18px] leading-relaxed">
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 shadow-sm" />
            <span className="font-semibold tracking-tight">CEO Data Labs •</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:text-emerald-700" href="#solutions">Solutions</a>
            <a className="hover:text-emerald-700" href="#how">How it works</a>
            <a className="hover:text-emerald-700" href="#pricing">Pricing</a>
            <a className="hover:text-emerald-700" href="#about">About</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden sm:inline-flex">Sign in</Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">Book a demo</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Build clear, useful software your executive team will actually use.
            </motion.h1>
            <p className="mt-5 text-lg text-slate-700 max-w-xl">
              CEO Data Labs builds clear, useful software for leaders. We ship dashboards, workflows, and AI copilots that help you make decisions faster.
            </p>
            <form className="mt-8 flex w-full max-w-md items-center gap-3">
              <Input placeholder="Work email" className="h-11" />
              <Button className="h-11 bg-emerald-600 hover:bg-emerald-700">Get early access</Button>
            </form>
            <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
              <Shield className="h-4 w-4" /> SOC2-ready approach • Private cloud deploy • SSO
            </div>
          </div>
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.7, delay:0.1}} className="relative">
            <div className="aspect-[4/3] rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="h-10 border-b border-slate-200 bg-slate-50 flex items-center px-3 text-xs text-slate-500">Executive overview</div>
              <div className="p-4 grid grid-cols-3 gap-4">
                {[
                  { title: "MRR", value: "$482k", icon: <BarChart2 className="h-4 w-4"/> },
                  { title: "NPS", value: "62", icon: <Users className="h-4 w-4"/> },
                  { title: "Runway", value: "19 mos", icon: <Rocket className="h-4 w-4"/> },
                ].map((k, i) => (
                  <Card key={i} className="rounded-xl shadow-none border-slate-200">
                    <CardHeader className="pb-2 flex flex-row items-center justify-between">
                      <CardTitle className="text-xs font-medium text-slate-500">{k.title}</CardTitle>
                      {k.icon}
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl font-semibold">{k.value}</div>
                      <div className="mt-1 text-xs text-emerald-600 flex items-center gap-1"><ArrowRight className="h-3 w-3"/> Updated now</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="px-4 pb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="rounded-xl shadow-none border-slate-200">
                  <CardHeader className="pb-2"><CardTitle className="text-sm">Revenue trajectory</CardTitle></CardHeader>
                  <CardContent>
                    <div className="h-40 rounded-lg bg-gradient-to-tr from-emerald-100 to-emerald-200"/>
                  </CardContent>
                </Card>
                <Card className="rounded-xl shadow-none border-slate-200">
                  <CardHeader className="pb-2"><CardTitle className="text-sm">Operational efficiency</CardTitle></CardHeader>
                  <CardContent>
                    <div className="h-40 rounded-lg bg-gradient-to-tr from-slate-100 to-slate-200"/>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block">
              <div className="rounded-2xl border bg-white shadow-lg p-3 flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-emerald-100 flex items-center justify-center"><Sparkles className="h-5 w-5 text-emerald-700"/></div>
                <div>
                  <div className="text-sm font-medium">AI Copilot</div>
                  <div className="text-xs text-slate-500">“Summarize Q3 risks by BU.”</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Flagship properties */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h3 className="text-2xl font-bold">Flagship properties</h3>
            <p className="text-slate-700">Products built and operated by CEO Data Labs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[ 
              { name: "Prize Insights", desc: "Market & pricing intelligence powered by AI. One-click briefs that reveal where to win—categories, cohorts, and channels.", color: "from-indigo-200 to-indigo-400" },
              { name: "Workspace Today", desc: "Persona‑based workplace analytics that ties space decisions to well‑being and performance—without surveying employees.", color: "from-emerald-200 to-emerald-400" },
              { name: "Wingman", desc: "An AI-guided communication assistant that helps teams craft messages, call talk tracks, and sales scripts with clarity and confidence.", color: "from-rose-200 to-rose-400" },
            ].map((app, i) => (
              <Card key={i} className="rounded-2xl border-slate-200">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${app.color}`} />
                    <CardTitle className="text-xl">{app.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 text-sm max-w-prose">{app.desc}</p>
                  <div className="mt-4 flex items-center gap-3 text-sm">
                    <Check className="h-4 w-4 text-emerald-600"/> Built by CEO Data Labs
                  </div>
                  <div className="mt-6">
                    <Button variant="secondary">Learn more</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Remaining sections remain the same */}
    </div>
  );
}
