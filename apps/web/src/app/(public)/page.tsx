"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, Check, ChevronRight, FolderKanban, LayoutDashboard, Search, Sparkles, Users } from "lucide-react";
import { useUdyam } from "@/context/udyam-context";

export default function LandingPage() {
  const { opportunities } = useUdyam();
  const featured = opportunities.slice(0, 3);

  return (
    <div className="overflow-hidden bg-[#0d0b16] text-white">
      <section className="relative isolate">
        <div className="pointer-events-none absolute -left-48 -top-64 -z-10 h-[620px] w-[620px] rounded-full bg-violet-700/25 blur-[130px]" />
        <div className="pointer-events-none absolute right-[-10%] top-24 -z-10 h-[520px] w-[520px] rounded-full bg-indigo-600/20 blur-[130px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:pb-28 lg:pt-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[0.07] px-3.5 py-2 text-xs font-medium tracking-wide text-violet-200">
              <Sparkles className="h-3.5 w-3.5" /> A better way to get things moving
            </div>
            <h1 className="mt-7 text-[2.8rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-6xl xl:text-[4.35rem]">
              Turn your skills into <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">something real.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">Find projects, work with people, and show what you can do. Your next step starts here.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/opportunities" className="inline-flex h-12 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:-translate-y-0.5 hover:bg-violet-500">Explore opportunities <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/register" className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white transition hover:border-violet-300/50 hover:bg-white/[0.08]">Get started <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400" /> Real project experience</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400" /> Clear progress tracking</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto">
            <div className="pointer-events-none absolute inset-8 rounded-[2rem] bg-violet-600/25 blur-3xl" />
            <div className="relative rotate-[1deg] rounded-[1.7rem] border border-white/10 bg-[#171423] p-2 shadow-[0_35px_100px_-35px_rgba(92,50,190,0.7)] sm:p-3">
              <div className="overflow-hidden rounded-[1.2rem] border border-white/[0.07] bg-[#100e19]">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2.5"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600"><LayoutDashboard className="h-4 w-4" /></div><div><p className="text-xs font-semibold">Your workspace</p><p className="text-[10px] text-slate-500">A clear view of what’s next</p></div></div>
                  <div className="flex items-center gap-3 text-slate-400"><Bell className="h-4 w-4" /><div className="h-7 w-7 rounded-full border border-white/10 bg-gradient-to-br from-amber-200 to-rose-400" /></div>
                </div>
                <div className="grid grid-cols-[108px_1fr] sm:grid-cols-[138px_1fr]">
                  <aside className="space-y-1 border-r border-white/[0.07] bg-white/[0.015] p-2.5 sm:p-3">
                    <div className="rounded-lg bg-violet-600/20 px-2.5 py-2 text-[10px] font-semibold text-violet-200 sm:text-xs">⌂ &nbsp; Overview</div>
                    <div className="px-2.5 py-2 text-[10px] text-slate-500 sm:text-xs">▦ &nbsp; Projects</div>
                    <div className="px-2.5 py-2 text-[10px] text-slate-500 sm:text-xs">◎ &nbsp; Opportunities</div>
                    <div className="px-2.5 py-2 text-[10px] text-slate-500 sm:text-xs">♧ &nbsp; My team</div>
                  </aside>
                  <div className="min-w-0 p-3.5 sm:p-5">
                    <div className="flex items-start justify-between gap-2"><div><p className="text-[10px] text-slate-500 sm:text-xs">YOUR WORKSPACE</p><h2 className="mt-1 text-base font-semibold sm:text-xl">Good to see you.</h2><p className="mt-1 text-[10px] text-slate-400 sm:text-xs">Here’s what’s happening with your work.</p></div><span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[9px] text-emerald-300 sm:text-[10px]">Preview</span></div>
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-white/[0.07] bg-[#1b1828] p-3"><div className="flex items-center justify-between"><span className="text-[10px] text-slate-400">My projects</span><FolderKanban className="h-3.5 w-3.5 text-violet-300" /></div><p className="mt-2 text-xl font-semibold">—</p><p className="mt-1 text-[9px] text-emerald-300">Keep the momentum</p></div>
                      <div className="rounded-xl border border-white/[0.07] bg-[#1b1828] p-3"><div className="flex items-center justify-between"><span className="text-[10px] text-slate-400">Team activity</span><Users className="h-3.5 w-3.5 text-cyan-300" /></div><p className="mt-2 text-xl font-semibold">Ready</p><p className="mt-1 text-[9px] text-slate-500">Everyone in sync</p></div>
                    </div>
                    <div className="mt-3 rounded-xl border border-white/[0.07] bg-[#1b1828] p-3.5">
                      <div className="flex items-center justify-between"><p className="text-xs font-semibold">Project progress</p><span className="text-[10px] text-violet-300">View all</span></div>
                      <div className="mt-3 space-y-3">
                        <div><div className="mb-1.5 flex justify-between text-[10px]"><span className="text-slate-300">Your first project</span><span className="text-slate-400">Start here</span></div><div className="h-1.5 rounded-full bg-white/10" /></div>
                        <div><div className="mb-1.5 flex justify-between text-[10px]"><span className="text-slate-300">Team progress</span><span className="text-slate-400">Updates as you work</span></div><div className="h-1.5 rounded-full bg-white/10" /></div>
                      </div>
                    </div>
                    <div className="mt-3 rounded-xl border border-violet-300/15 bg-gradient-to-r from-violet-500/15 to-indigo-500/10 p-3.5"><div className="flex items-center gap-2"><div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-400/15 text-violet-200"><Sparkles className="h-3.5 w-3.5" /></div><div><p className="text-[10px] font-semibold">Your next opportunity is out there</p><p className="mt-0.5 text-[9px] text-slate-400">Explore projects that fit your interests.</p></div><ChevronRight className="ml-auto h-4 w-4 text-violet-200" /></div></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-3 top-8 hidden h-12 w-12 rotate-12 items-center justify-center rounded-2xl border border-violet-200/20 bg-gradient-to-br from-violet-500 to-indigo-600 text-xl shadow-xl sm:flex">✦</div>
            <div className="absolute -bottom-5 -left-5 hidden h-14 w-14 -rotate-12 items-center justify-center rounded-2xl border border-white/10 bg-[#211a35] text-2xl shadow-xl sm:flex">✧</div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-white/[0.07] bg-[#12101c] py-7">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 sm:grid-cols-3 sm:px-8">
          {[["01","Discover","Find a project worth doing."],["02","Collaborate","Build something with others."],["03","Show your work","Keep a record of what you achieve."]].map(([number,title,detail]) => <div key={number} className="flex items-center gap-3"><span className="text-sm font-semibold text-violet-300">{number}</span><div><p className="text-sm font-semibold">{title}</p><p className="mt-0.5 text-xs text-slate-500">{detail}</p></div></div>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">A good place to start</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Find your next project.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">Explore opportunities, discover new challenges, and take the next step at your own pace.</p></div><Link href="/opportunities" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-violet-200">See all opportunities <ArrowRight className="h-4 w-4" /></Link></div>
        {featured.length ? <div className="mt-9 grid gap-4 md:grid-cols-3">{featured.map((item,index) => <Link key={item.id} href={"/opportunities/" + item.id} className="group rounded-2xl border border-white/[0.09] bg-[#171423] p-5 transition duration-200 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-[#1c192b]"><div className="relative mb-4 h-36 overflow-hidden rounded-xl bg-[#211a35]"><img src={index===0 ? "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&auto=format&fit=crop" : index===1 ? "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop" : "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop"} alt="" className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#171423] via-transparent to-transparent" /><span className="absolute bottom-3 left-3 rounded-lg border border-white/15 bg-black/35 px-2.5 py-1 text-[10px] text-white backdrop-blur">Explore project</span></div><div className="mt-5 flex items-center justify-between gap-2"><span className="text-[11px] font-medium text-violet-200">{item.type}</span><ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-violet-300" /></div><h3 className="mt-2 text-base font-semibold leading-snug">{item.title}</h3><p className="mt-2 text-xs text-slate-500">{item.organization} · {item.location}</p><p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-400">{item.summary}</p><div className="mt-5 flex flex-wrap gap-1.5">{item.skills.slice(0,3).map(skill=><span key={skill} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[10px] text-slate-300">{skill}</span>)}</div><div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs"><span className="text-slate-500">{item.workMode}</span><span className="font-medium text-violet-300">View project <ChevronRight className="ml-1 inline h-3.5 w-3.5" /></span></div></Link>)}</div> : <div className="mt-9 rounded-2xl border border-dashed border-white/15 p-8 text-center"><p className="text-sm text-slate-300">New opportunities are on the way.</p></div>}
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:pb-24"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-[1.7rem] border border-violet-300/15 bg-gradient-to-br from-[#21183a] via-[#19152a] to-[#13111d] px-7 py-10 sm:px-11 sm:py-12 md:flex-row md:items-center"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">Ready when you are</p><h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">Your next great project could start with one click.</h2><p className="mt-3 text-sm text-slate-400">Create your workspace and see where your skills can take you.</p></div><Link href="/register" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#24183e] transition hover:bg-violet-100">Create your account <ArrowRight className="h-4 w-4" /></Link></div></section>
    </div>
  );
}
