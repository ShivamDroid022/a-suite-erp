import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Terminal, 
  Users, 
  CalendarCheck, 
  Layers, 
  Database,
  Code2,
  Cpu,
  Fingerprint
} from "lucide-react";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-slate-50 px-6 py-16 text-slate-900 selection:bg-indigo-500 selection:text-white dark:bg-slate-950 dark:text-slate-100 md:py-24">
      
      {/* Structural Engineering Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]" />

      {/* Decorative Blur Ambient Elements */}
      <div className="absolute top-0 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-200/40 blur-[120px] dark:bg-indigo-900/20" />
      <div className="absolute bottom-10 left-1/4 -z-10 h-[300px] w-[400px] rounded-full bg-violet-200/30 blur-[100px] dark:bg-violet-900/10" />

      <main className="relative w-full max-w-5xl space-y-10">
        
        {/* Main Project Status Block */}
        <section className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-8 shadow-xl backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80 sm:p-12">
          
          {/* Status Badges */}
          <div className="flex flex-wrap gap-2 items-center">
            <Badge 
              variant="outline" 
              className="border-indigo-200 bg-indigo-50/50 px-3.5 py-1 text-xs font-semibold tracking-[0.25em] text-indigo-600 uppercase dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-400"
            >
              A-Suite ERP
            </Badge>
            <Badge 
              variant="secondary"
              className="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/50 flex items-center gap-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Environment Setup Complete
            </Badge>
          </div>
          
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-balance">
            Enterprise Management{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
              workspace initialized
            </span>{" "}
            and ready for development.
          </h1>
          
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300 antialiased">
            The project repository infrastructure, base layouts, routing trees, and shadcn/ui custom design tokens are fully configured on Vercel. Feature logic and database integrations are ready to scale within this clean staging frame.
          </p>
        </section>

        {/* System Deployment Status Overview */}
        <div className="w-full rounded-2xl border border-slate-200/60 bg-white/40 p-4 shadow-lg backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/40">
          
          {/* Environment Terminal Header */}
          <div className="flex items-center justify-between border-b border-slate-200/60 pb-3 dark:border-slate-800/60">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-rose-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono text-xs font-medium text-slate-400 select-none">a-suite-erp-staging</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 border border-slate-200/40 dark:border-slate-700/40">
                Production Pipeline
              </span>
              <Terminal className="h-4 w-4 text-slate-400" />
            </div>
          </div>
          
          {/* Target Module Milestones */}
          <div className="mt-4 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            {[
              { title: "Staff & Onboarding", value: "Staged", icon: Users, desc: "Dynamic route configurations and folder structures created." },
              { title: "Time & Attendance", value: "Staged", icon: CalendarCheck, desc: "Database entity layouts mapped out for schema building." },
              { title: "RBAC Security", value: "Configured", icon: Fingerprint, desc: "Role-Based Access Control hooks ready for API middleware." }
            ].map((item, i) => (
              <Card key={i} className="border border-slate-200/50 bg-white/60 dark:border-slate-800/50 dark:bg-slate-950/40 shadow-sm select-none">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{item.title}</span>
                    <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      <item.icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="font-mono text-xl font-bold tracking-tight">{item.value}</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  </div>
                  <p className="mt-2 text-xs leading-normal text-slate-500 dark:text-slate-400">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Infrastructure Technology Specs Footer */}
          <div className="mt-4 pt-3 border-t border-slate-200/40 dark:border-slate-800/40 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-slate-400 select-none">
            <div className="flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5 text-sky-500" /> 
              <span>Framework: <strong className="text-slate-600 dark:text-slate-300">Next.js App Router</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-indigo-500" /> 
              <span>Primitives: <strong className="text-slate-600 dark:text-slate-300">shadcn/ui + Radix</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-emerald-500" /> 
              <span>Architecture: <strong className="text-slate-600 dark:text-slate-300">Modular ERP Mono</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-amber-500" /> 
              <span>Target Pipeline: <strong className="text-slate-600 dark:text-slate-300">Vercel Automated</strong></span>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}