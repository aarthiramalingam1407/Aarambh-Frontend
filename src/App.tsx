import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, Route, Router, Switch, useLocation, useRoute } from 'wouter';
import {
  ArrowRight, Award, BarChart3, BookOpen, Bookmark, BookmarkCheck, BrainCircuit, Check,
  ChevronRight, CircleHelp, Cloud, Code2, Compass, Database, Flame, Flag, GraduationCap,
  LayoutDashboard, Lightbulb, Menu, Play, Plus, Search, Sparkles, Target, TrendingUp,
  Trophy, X, Zap,
} from 'lucide-react';
import { AarambhProvider, useAarambh } from '@/hooks/use-aarambh';
import { assessmentForStep, COURSES, INTERESTS, MENTOR_TIPS, QUIZZES, ROADMAPS, type Career, type Course, type Quiz } from '@/lib/data';

const icons = { Data: Database, AI: BrainCircuit, Cloud, Backend: Code2, Frontend: Code2, Design: Compass, Business: BarChart3, Security: Target, Sustainability: TrendingUp, Writing: BookOpen };

function Icon({ name, size = 18 }: { name?: string; size?: number }) {
  const C = icons[name as keyof typeof icons] || Sparkles;
  return <C size={size} strokeWidth={1.8} />;
}

function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { state, flash, currentStreak } = useAarambh();
  const links = [
    { href: '/', label: 'Overview', icon: LayoutDashboard },
    { href: '/career', label: 'Career paths', icon: Compass },
    { href: '/roadmap', label: 'My roadmap', icon: Target },
    { href: '/learn', label: 'Learn', icon: BookOpen },
    { href: '/practice', label: 'Practice', icon: CircleHelp },
    { href: '/progress', label: 'Progress', icon: BarChart3 },
  ];
  return <div className="app-shell">
    <aside className="side-rail fixed inset-y-0 left-0 z-40 hidden w-[246px] flex-col px-5 py-7 lg:flex">
      <Brand />
      <div className="mt-14 mb-3 px-3 eyebrow text-white/45">Your workspace</div>
      <nav className="space-y-1">
        {links.map(({ href, label, icon: NavIcon }) => <Link key={href} href={href} data-testid={`link-${label.toLowerCase().replaceAll(' ', '-')}`} className={`side-link flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold ${location === href ? 'active' : ''}`}><NavIcon size={18} />{label}</Link>)}
      </nav>
      <div className="mt-auto rounded-2xl border border-white/10 bg-white/[.07] p-4">
        <div className="mb-3 flex items-center gap-2 text-[12px] font-semibold text-white/80"><Flame size={15} className="text-[#e8a04b]" /> {currentStreak} day learning streak</div>
        <div className="progress-track bg-white/15"><div className="progress-fill gold" style={{ width: `${Math.min(currentStreak * 18, 100)}%` }} /></div>
        <p className="mt-3 text-[11px] leading-5 text-white/45">Small steps are adding up, {state.profile.name.split(' ')[0]}.</p>
      </div>
      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
        <Avatar />
        <div className="min-w-0"><p className="truncate text-xs font-bold">{state.profile.name}</p><p className="mt-0.5 truncate text-[10px] text-white/45">{state.profile.degree}</p></div>
      </div>
    </aside>
    <div className="lg:pl-[246px]">
      <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/.9)] px-5 backdrop-blur-xl md:px-9">
        <div className="flex items-center gap-3 lg:hidden"><button className="ghost-button rounded-lg p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Open menu" data-testid="button-open-menu"><Menu size={20} /></button><Brand compact /></div>
        <div className="hidden text-[12px] text-[hsl(var(--muted-foreground))] md:block">{location === '/' ? 'Monday, 14 October 2024' : `Aarambh / ${links.find((link) => link.href === location)?.label || 'Workspace'}`}</div>
        <div className="flex items-center gap-2"><button className="ghost-button rounded-full p-2.5 text-[hsl(var(--muted-foreground))]" aria-label="Search" data-testid="button-global-search"><Search size={18} /></button><div className="hidden h-7 w-px bg-[hsl(var(--border))] sm:block" /><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8a04b] text-xs font-extrabold text-[#183b31] lg:hidden">{state.profile.name.split(' ').map((s) => s[0]).join('')}</div></div>
      </header>
      {mobileOpen && <div className="fixed inset-0 z-50 bg-[hsl(var(--primary))] p-6 text-white lg:hidden"><div className="flex items-center justify-between"><Brand /><button onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button></div><nav className="mt-14 space-y-2">{links.map(({ href, label, icon: NavIcon }) => <Link onClick={() => setMobileOpen(false)} key={href} href={href} className={`flex items-center gap-4 rounded-xl px-4 py-4 text-base ${location === href ? 'bg-white/10 text-[#e8a04b]' : 'text-white/70'}`}><NavIcon size={19} />{label}</Link>)}</nav></div>}
      <main className="page-enter mx-auto max-w-[1360px] px-5 py-8 pb-28 md:px-9 md:py-11 lg:pb-12">{children}</main>
    </div>
    <nav className="mobile-bar fixed inset-x-0 bottom-0 z-40 flex items-center justify-around px-2 py-2 lg:hidden">{links.slice(0, 5).map(({ href, label, icon: NavIcon }) => <Link key={href} href={href} className={`flex min-w-[52px] flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[9px] font-bold ${location === href ? 'text-[hsl(var(--primary))]' : 'text-[hsl(var(--muted-foreground))]'}`}><NavIcon size={18} /><span>{label === 'Career paths' ? 'Career' : label.replace('My ', '')}</span></Link>)}</nav>
    {flash && <div className="toast-in fixed bottom-20 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[hsl(var(--primary))] px-5 py-3 text-xs font-semibold text-[hsl(var(--primary-foreground))] shadow-xl lg:bottom-8"><Check size={15} className="text-[#e8a04b]" />{flash}</div>}
  </div>;
}

function Brand({ compact = false }: { compact?: boolean }) { return <Link href="/" className="flex items-center gap-2.5 text-[hsl(var(--primary-foreground))]" data-testid="link-brand"><span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#e8a04b] font-black text-[#183b31]">a</span><span className={`font-extrabold tracking-[-.04em] ${compact ? 'text-lg' : 'text-xl'}`}>aarambh<span className="text-[#e8a04b]">.</span></span></Link>; }
function Avatar() { const { state } = useAarambh(); return <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#e8a04b] bg-[#286653] text-[11px] font-extrabold text-white">{state.profile.name.split(' ').map((s) => s[0]).join('')}</div>; }
function SectionTitle({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) { return <div className="mb-5 flex items-end justify-between gap-5"><div><p className="eyebrow mb-2 text-[hsl(var(--secondary))]">{eyebrow}</p><h2 className="display text-2xl text-[hsl(var(--foreground))] md:text-[28px]">{title}</h2>{description && <p className="mt-2 max-w-2xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">{description}</p>}</div>{action}</div>; }
function Progress({ value, gold = false }: { value: number; gold?: boolean }) { return <div className="progress-track"><div className={`progress-fill ${gold ? 'gold' : ''}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>; }
function Badge({ children, tone = 'green' }: { children: ReactNode; tone?: 'green' | 'gold' | 'lavender' }) { return <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${tone === 'gold' ? 'bg-[#f4dfb2] text-[#7d541d]' : tone === 'lavender' ? 'bg-[#e4e4f4] text-[#56548a]' : 'bg-[#dcebe0] text-[#27604d]'}`}>{children}</span>; }


function Dashboard() {
  const {
    state,
    careers,
    getCareer,
    toggleInterest,
    updateProfile,
    currentStreak,
    match,
    getActiveRoadmapStep,
    notify,
    beginRoadmapPractice,
  } = useAarambh();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileDraft, setProfileDraft] = useState(state.profile);

  const saved = state.savedCareerIds.map(getCareer).filter(Boolean) as Career[];
  const primary = getCareer(state.primaryCareerId);
  const activeStep = primary ? getActiveRoadmapStep(primary.id) : undefined;
  const next = COURSES.find((course) => course.id === activeStep?.courseId) || COURSES[0];

  const continueHref = activeStep
    ? `/learn?topic=${encodeURIComponent(activeStep.id)}${activeStep.courseId ? `&course=${encodeURIComponent(activeStep.courseId)}` : ''}`
    : '/roadmap';

  return (
    <div className="stagger space-y-10">
      <section className="grid gap-5 xl:grid-cols-[1.45fr_.72fr]">
        <div className="dark-panel mentor-shimmer relative overflow-hidden rounded-[24px] p-7 md:p-9">
          <div className="relative z-10 max-w-xl">
            <p className="eyebrow mb-4 text-[#a9cdbd]">Your personal workspace</p>
            <h1 className="display max-w-lg text-3xl leading-[1.08] text-[#f6f4ea] md:text-[46px]">
              Good morning, {state.profile.name.split(' ')[0]}
              <span className="text-[#e8a04b]">.</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#c4d6cb]">
              You’re building a future one curious question at a time. Here’s where your path stands today.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/roadmap" className="accent-button inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold" data-testid="link-hero-roadmap">
                Open my roadmap <ArrowRight size={15} />
              </Link>
              <Link href="/career" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-xs font-bold text-white/80 transition hover:bg-white/10" data-testid="link-hero-careers">
                Explore paths
              </Link>
            </div>
          </div>
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[26px] border-[#e8a04b]/20" />
          <div className="absolute -bottom-28 right-16 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute right-10 top-9 hidden text-right md:block">
            <p className="font-mono-a text-[10px] text-[#a9cdbd]">CURRENT FOCUS</p>
            <p className="mt-2 text-2xl font-bold text-[#f6f4ea]">Data + AI</p>
          </div>
        </div>

        <div className="surface rounded-[24px] p-6 md:p-7">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f4dfb2] text-[#7d541d]">
              <Flame size={22} />
            </div>
            <span className="eyebrow text-[hsl(var(--muted-foreground))]">This week</span>
          </div>
          <p className="mt-8 text-4xl font-extrabold tracking-[-.06em]">
            {currentStreak}
            <span className="ml-2 text-xl font-bold text-[hsl(var(--muted-foreground))]">days</span>
          </p>
          <p className="mt-1 text-sm font-semibold">Learning streak</p>
          <p className="mt-3 text-xs leading-5 text-[hsl(var(--muted-foreground))]">
            Showing up is a skill too. Keep your rhythm gentle and consistent.
          </p>
          <div className="mt-6 flex gap-1.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className={`h-8 flex-1 rounded-md ${i < Math.min(currentStreak + 2, 7) ? 'bg-[#3d8065]' : 'bg-[#e6ebe3]'}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.05fr_1fr]">
        <div className="surface rounded-[22px] p-6 md:p-7">
          <SectionTitle
            eyebrow="Profile"
            title="A little more about you"
            description="Your interests shape the paths and lessons Aarambh brings forward."
          />

          <div className="flex items-center justify-between gap-3 border-b border-[hsl(var(--border))] pb-5">
            <div className="flex items-center gap-4">
              <Avatar />
              <div>
                <p className="font-bold">{state.profile.name}</p>
                <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                  {state.profile.degree} · {state.profile.year}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setProfileDraft(state.profile);
                setIsEditingProfile(!isEditingProfile);
              }}
              className="outline-button rounded-xl px-3 py-2 text-xs font-bold"
            >
              {isEditingProfile ? 'Cancel' : 'Edit profile'}
            </button>
          </div>

          {isEditingProfile && (
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold">Full name</label>
                <input
                  value={profileDraft.name}
                  onChange={(e) => setProfileDraft({ ...profileDraft, name: e.target.value })}
                  className="w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">Degree</label>
                <input
                  value={profileDraft.degree}
                  onChange={(e) => setProfileDraft({ ...profileDraft, degree: e.target.value })}
                  className="w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm"
                  placeholder="Enter your degree"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">Year of study</label>
                <input
                  value={profileDraft.year}
                  onChange={(e) => setProfileDraft({ ...profileDraft, year: e.target.value })}
                  className="w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm"
                  placeholder="Enter your year"
                />
              </div>
              <button
                onClick={() => {
                  updateProfile({
                    name: profileDraft.name.trim(),
                    degree: profileDraft.degree.trim(),
                    year: profileDraft.year.trim(),
                  });
                  setIsEditingProfile(false);
                  notify('Profile updated successfully');
                }}
                disabled={!profileDraft.name.trim() || !profileDraft.degree.trim() || !profileDraft.year.trim()}
                className="solid-button rounded-xl px-4 py-2.5 text-xs font-bold disabled:opacity-50"
              >
                Save changes
              </button>
            </div>
          )}

          <p className="mb-3 mt-5 text-xs font-bold text-[hsl(var(--muted-foreground))]">
            I’m curious about
          </p>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((interest) => (
              <button
                key={interest}
                onClick={() => {
                  toggleInterest(interest);
                  notify(`${interest} ${state.profile.interests.includes(interest) ? 'removed' : 'added'} to your interests`);
                }}
                className={`chip inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-bold ${state.profile.interests.includes(interest) ? 'selected' : ''}`}
                data-testid={`button-interest-${interest.toLowerCase()}`}
              >
                <Icon name={interest} size={13} />
                {interest}
              </button>
            ))}
          </div>
        </div>

        <div className="surface rounded-[22px] p-6 md:p-7">
          <SectionTitle
            eyebrow="Keep going"
            title="Continue learning"
            action={
              <Link href="/learn" className="text-xs font-bold text-[hsl(var(--secondary))]" data-testid="link-see-all-courses">
                See all <ChevronRight className="inline" size={14} />
              </Link>
            }
          />
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl" style={{ background: next.accent }}>
              <Icon name={next.category} size={23} />
            </div>
            <div className="min-w-0 flex-1">
              <Badge>{next.category}</Badge>
              <h3 className="mt-2 font-bold">{activeStep?.title || next.title}</h3>
              <p className="mt-1 text-xs leading-5 text-[hsl(var(--muted-foreground))]">{next.description}</p>
              <div className="mt-4 flex items-center gap-3">
                <Progress value={activeStep?.courseId ? state.courseProgress[next.id] || 0 : 0} />
                <span className="font-mono-a text-[10px] text-[hsl(var(--muted-foreground))]">
                  {activeStep?.courseId ? state.courseProgress[next.id] || 0 : 0}%
                </span>
              </div>
            </div>
          </div>
          <Link
            href={continueHref}
            onClick={() => {
              if (primary && activeStep) beginRoadmapPractice(primary.id, activeStep.id, assessmentForStep(activeStep));
            }}
            className="solid-button mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold"
            data-testid={`button-continue-${next.id}`}
          >
            <Play size={14} fill="currentColor" /> Continue lesson
          </Link>
        </div>
      </section>

      <section>
        <SectionTitle
          eyebrow="Your direction"
          title="Careers you’re exploring"
          action={
            <Link href="/career" className="outline-button inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold" data-testid="link-explore-careers">
              Explore careers <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {saved.slice(0, 3).map((career) => (
            <CareerCard key={career.id} career={career} compact />
          ))}
          {saved.length === 0 && (
            <EmptyState
              title="Your career shelf is waiting."
              description="Save a role that feels interesting and we’ll map the way there."
              action={
                <Link href="/career" className="solid-button rounded-xl px-4 py-3 text-xs font-bold" data-testid="link-empty-career">
                  Discover paths
                </Link>
              }
            />
          )}
        </div>
        {primary && (
          <div className="mt-5 flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
            <Flag size={15} className="text-[#d58d39]" />
            Primary goal: <strong className="text-[hsl(var(--foreground))]">{primary.title}</strong>
            <Link href="/roadmap" className="ml-2 font-bold text-[hsl(var(--secondary))]" data-testid="link-primary-roadmap">
              View roadmap <ArrowRight className="inline" size={13} />
            </Link>
          </div>
        )}
      </section>

      <Mentor context="dashboard" />
    </div>
  );
}


function CareerCard({ career, compact = false, onOpen }: { career: Career; compact?: boolean; onOpen?: () => void }) {
  const { state, match, toggleSavedCareer, notify } = useAarambh(); const saved = state.savedCareerIds.includes(career.id);
  return <article className="surface group relative cursor-pointer rounded-[20px] p-5 transition duration-300 hover:-translate-y-1" onClick={onOpen} data-testid={`card-career-${career.id}`}><div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e1ede3] text-[hsl(var(--secondary))]"><Icon name={career.tags[0]} size={22} /></div><button onClick={(e) => { e.stopPropagation(); toggleSavedCareer(career.id); notify(saved ? 'Career removed from your shelf' : 'Career saved to your shelf'); }} className={`ghost-button rounded-full p-2 ${saved ? 'text-[#d58d39]' : 'text-[hsl(var(--muted-foreground))]'}`} aria-label={saved ? 'Remove saved career' : 'Save career'} data-testid={`button-save-career-${career.id}`}>{saved ? <BookmarkCheck size={18} fill="currentColor" /> : <Bookmark size={18} />}</button></div><div className="mt-5 flex items-center justify-between gap-2"><h3 className="font-bold">{career.title}</h3>{career.section === 'future' ? <Badge tone="gold">Emerging</Badge> : <Badge>{match(career)}% match</Badge>}</div>{!compact && <p className="mt-2 text-xs leading-5 text-[hsl(var(--muted-foreground))]">{career.description}</p>}<div className="mt-4 flex flex-wrap gap-1.5">{career.skills.map((skill) => <span key={skill} className="rounded-md bg-[hsl(var(--muted))] px-2 py-1 text-[10px] font-semibold text-[hsl(var(--muted-foreground))]">{skill}</span>)}</div></article>;
}

function CareerPage() {
  const { state, careers, suggestCareer, notify } = useAarambh(); const [query, setQuery] = useState(''); const [selected, setSelected] = useState<Career | null>(null); const [suggestOpen, setSuggestOpen] = useState(false); const [suggestion, setSuggestion] = useState('');
  const filter = (career: Career) => !query || [career.title, ...career.tags, ...career.skills].join(' ').toLowerCase().includes(query.toLowerCase());
  const recommended = careers.filter((c) => c.section === 'recommended' && filter(c)).sort((a, b) => (state.profile.interests.filter((i) => b.tags.includes(i)).length - state.profile.interests.filter((i) => a.tags.includes(i)).length));
  const future = careers.filter((c) => c.section === 'future' && filter(c));
  return <div className="stagger space-y-10"><section className="max-w-3xl"><p className="eyebrow mb-4 text-[hsl(var(--secondary))]">Career discovery</p><h1 className="display text-4xl md:text-[54px]">Find a direction<br /><span className="text-[hsl(var(--secondary))]">worth exploring.</span></h1><p className="mt-5 max-w-xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">Not a final answer. Just a few promising places to begin, shaped around how you think and what you want to learn.</p><div className="relative mt-7 max-w-2xl"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} className="search-input w-full rounded-2xl py-4 pl-12 pr-5 text-sm" placeholder="Search careers, skills, or industries..." data-testid="input-career-search" /></div><button onClick={() => setSuggestOpen(true)} className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[hsl(var(--secondary))]" data-testid="button-suggest-career"><Lightbulb size={15} /> Canâ€™t find it? Suggest a career</button></section><section><SectionTitle eyebrow="Based on your interests" title="Recommended for you" description={`Matched to ${state.profile.interests.join(', ') || 'your curiosity'}. Save what you want to keep close.`} /><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{recommended.map((career) => <CareerCard key={career.id} career={career} onOpen={() => setSelected(career)} />)}{!recommended.length && <EmptyState title="No close matches yet." description="Try a broader search or add another interest to your profile." />}</div></section><section><SectionTitle eyebrow="Looking ahead" title="Future-oriented roles" description="Emerging work for people who want to shape what comes next." /><div className="grid gap-4 md:grid-cols-2">{future.map((career) => <CareerCard key={career.id} career={career} onOpen={() => setSelected(career)} />)}</div></section>{state.suggestedCareers.length > 0 && <section><SectionTitle eyebrow="Your notes" title="Suggested careers" /><div className="space-y-2">{state.suggestedCareers.map((item) => <div key={item} className="surface flex items-center justify-between rounded-xl px-4 py-3 text-sm"><span className="flex items-center gap-2 font-semibold"><Lightbulb size={15} className="text-[#d58d39]" />{item}</span><Badge tone="gold">Under review</Badge></div>)}</div></section>}{selected && <CareerModal career={selected} onClose={() => setSelected(null)} />}{suggestOpen && <Modal title="Suggest a career" onClose={() => setSuggestOpen(false)}><p className="text-sm leading-6 text-[hsl(var(--muted-foreground))]">Tell Aarambh about a role youâ€™d like to see in your workspace.</p><input value={suggestion} onChange={(e) => setSuggestion(e.target.value)} className="search-input mt-5 w-full rounded-xl px-4 py-3 text-sm" placeholder="e.g. Research Engineer" autoFocus data-testid="input-suggest-career" /><button disabled={!suggestion.trim()} onClick={() => { suggestCareer(suggestion.trim()); setSuggestion(''); setSuggestOpen(false); notify('Your suggestion is on the list'); }} className="solid-button mt-4 w-full rounded-xl px-4 py-3 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40" data-testid="button-submit-suggestion">Add suggestion</button></Modal>}</div>;
}

function CareerModal({ career, onClose }: { career: Career; onClose: () => void }) { const { state, match, setPrimaryCareer, toggleSavedCareer, notify } = useAarambh(); const saved = state.savedCareerIds.includes(career.id); return <Modal title={career.title} onClose={onClose}><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e1ede3] text-[hsl(var(--secondary))]"><Icon name={career.tags[0]} size={23} /></div><div><Badge>{match(career)}% match</Badge><p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">{career.tags.join(' Â· ')}</p></div></div><p className="mt-6 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{career.description}</p><div className="mt-5 flex flex-wrap gap-2">{career.skills.map((skill) => <span key={skill} className="rounded-lg bg-[hsl(var(--muted))] px-3 py-2 text-xs font-bold">{skill}</span>)}</div><div className="mt-7 grid grid-cols-2 gap-3"><button onClick={() => { toggleSavedCareer(career.id); notify(saved ? 'Career removed from your shelf' : 'Career saved'); }} className="outline-button rounded-xl px-3 py-3 text-xs font-bold" data-testid="button-modal-save">{saved ? 'Saved career' : 'Save career'}</button><button onClick={() => { setPrimaryCareer(career.id); notify('Primary goal updated'); onClose(); }} className="solid-button rounded-xl px-3 py-3 text-xs font-bold" data-testid="button-modal-primary">Make primary goal</button></div></Modal>; }

function RoadmapPage() { const { state, getCareer, getCompletedRoadmapSteps, getActiveRoadmapStep, beginRoadmapPractice, beginRoadmapAssessment, setPrimaryCareer, notify } = useAarambh(); const saved = state.savedCareerIds.map(getCareer).filter(Boolean) as Career[]; const [active, setActive] = useState(state.primaryCareerId); const career = getCareer(active) || saved[0]; if (!career) return <EmptyState title="Your roadmap starts with a saved career." description="Explore the career library and save a role to generate your first path." action={<Link href="/career" className="solid-button rounded-xl px-4 py-3 text-xs font-bold" data-testid="link-roadmap-careers">Explore careers</Link>} />; const steps = ROADMAPS[career.id] || []; const done = getCompletedRoadmapSteps(career.id); const activeStep = getActiveRoadmapStep(career.id); const pct = Math.round((done.length / steps.length) * 100); return <div className="stagger space-y-8"><section><p className="eyebrow mb-4 text-[hsl(var(--secondary))]">Your path, in chapters</p><h1 className="display text-4xl md:text-[50px]">A little closer<br /><span className="text-[hsl(var(--secondary))]">than yesterday.</span></h1><p className="mt-4 max-w-xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">A roadmap is not a deadline. Itâ€™s a sequence of small, visible wins.</p></section><div className="flex flex-wrap gap-2">{saved.map((item) => <button key={item.id} onClick={() => setActive(item.id)} className={`rounded-full border px-4 py-2.5 text-xs font-bold transition ${item.id === career.id ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-white' : 'border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))]'}`} data-testid={`button-roadmap-${item.id}`}>{item.title}</button>)}</div><section className="dark-panel rounded-[24px] p-6 md:p-8"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow text-[#a9cdbd]">Current goal</p><h2 className="mt-3 text-2xl font-extrabold">{career.title}</h2><p className="mt-2 text-xs text-[#c4d6cb]">{done.length} of {steps.length} milestones complete</p></div><div className="w-full md:w-64"><div className="mb-2 flex justify-between text-xs font-bold"><span>Progress</span><span className="text-[#e8a04b]">{pct}%</span></div><Progress value={pct} gold /></div></div><div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">{career.id === state.primaryCareerId ? <span className="flex items-center gap-2 text-xs font-bold text-[#e8a04b]"><Flag size={14} /> Primary goal</span> : <button onClick={() => { setPrimaryCareer(career.id); notify('Primary goal updated'); }} className="text-xs font-bold text-white/75 underline underline-offset-4" data-testid="button-make-primary">Make this my primary goal</button>}<Link href={activeStep ? `/learn?topic=${activeStep.id}${activeStep.courseId ? `&course=${activeStep.courseId}` : ''}` : '/learn'} onClick={() => { if (activeStep) beginRoadmapPractice(career.id, activeStep.id, assessmentForStep(activeStep)); }} className="ml-auto flex items-center gap-1 text-xs font-bold text-white/75" data-testid="link-roadmap-learn">Find a lesson <ArrowRight size={14} /></Link></div></section><section className="max-w-3xl">{steps.map((step, i) => { const isDone = done.includes(step.id); const practiceResult = state.roadmapPracticeResults[`${career.id}:${step.id}`]; const practicePassed = Boolean(practiceResult && practiceResult.total > 0 && practiceResult.score / practiceResult.total >= 0.7); const isNext = activeStep?.id === step.id; const isReadyForAssessment = !isDone && practicePassed && !isNext; const assessmentId = assessmentForStep(step); const target = state.assessmentTarget?.careerId === career.id && state.assessmentTarget.stepId === step.id && state.assessmentTarget.stage === 'assessment'; return <div key={step.id} className="flex gap-4"><div className="flex flex-col items-center"><div className={`pulse-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${isDone ? 'border-[hsl(var(--secondary))] bg-[hsl(var(--secondary))] text-white' : isNext ? 'border-[#d58d39] bg-[hsl(var(--card))] text-[#b2742c]' : 'border-dashed border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]'}`} aria-label={isDone ? 'Completed from assessment' : 'Awaiting assessment'} data-testid={`step-status-${step.id}`}>{isDone ? <Check size={18} /> : i + 1}</div>{i < steps.length - 1 && <div className={`my-1 min-h-[44px] w-px flex-1 ${isDone ? 'bg-[hsl(var(--secondary))]' : 'bg-[hsl(var(--border))]'}`} />}</div><div className={`mb-7 flex-1 rounded-2xl border p-5 ${isNext || isReadyForAssessment ? 'border-[#e8a04b]/60 bg-[#f8f0df]' : 'surface'} ${!isDone && !isNext && !isReadyForAssessment ? 'opacity-55' : ''}`}><div className="flex flex-wrap items-start justify-between gap-2"><div><span className="eyebrow text-[hsl(var(--muted-foreground))]">Milestone {String(i + 1).padStart(2, '0')}</span><h3 className="mt-2 font-bold">{step.title}</h3></div>{isDone ? <Badge>Complete</Badge> : isReadyForAssessment ? <Badge tone="gold">Ready for assessment</Badge> : isNext ? <Badge tone="gold">Up next</Badge> : <Badge tone="lavender">Locked</Badge>}</div>{step.courseId && <p className="mt-3 flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))]"><BookOpen size={14} /> Connected to a lesson in Learn</p>}{isNext && <div className="mt-4 flex flex-wrap gap-2">{step.courseId && <Link href={`/learn?topic=${step.id}&course=${step.courseId}`} onClick={() => { beginRoadmapPractice(career.id, step.id, assessmentId); }} className="outline-button rounded-lg px-3 py-2 text-[11px] font-bold" data-testid={`link-learn-${step.id}`}>Learn topic</Link>}<Link href="/practice" onClick={() => { beginRoadmapPractice(career.id, step.id, assessmentId); notify(state.assessmentTarget?.stage === 'practice' && state.assessmentTarget.stepId === step.id ? 'Practice ready to resume' : 'Practice ready'); }} className="solid-button rounded-lg px-3 py-2 text-[11px] font-bold" data-testid={`link-assessment-${step.id}`}>Practice</Link></div>}{isReadyForAssessment && <div className="mt-4 flex flex-wrap gap-2"><Link href="/practice" onClick={() => { beginRoadmapAssessment(career.id, step.id, assessmentId); notify(target ? 'Assessment ready to resume' : 'Assessment ready'); }} className="solid-button rounded-lg px-3 py-2 text-[11px] font-bold" data-testid={`link-assessment-${step.id}`}>{target ? 'Resume assessment' : 'Take assessment'}</Link></div>}</div></div>})}</section><Mentor context="roadmap" /></div>; }

function CourseCard({ course, onOpen }: { course: Course; onOpen?: () => void }) { const { state, advanceCourse, notify } = useAarambh(); const progress = state.courseProgress[course.id] || 0; return <article className="surface cursor-pointer rounded-[20px] p-5 transition duration-300 hover:-translate-y-1" onClick={onOpen} data-testid={`card-course-${course.id}`}><div className="flex items-start justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: course.accent }}><Icon name={course.category} size={22} /></div><Badge tone={progress === 100 ? 'green' : progress > 0 ? 'gold' : 'lavender'}>{progress === 100 ? 'Complete' : progress > 0 ? `${progress}% done` : 'Start here'}</Badge></div><p className="eyebrow mt-5 text-[hsl(var(--muted-foreground))]">{course.category} Â· {course.lessons} lessons</p><h3 className="mt-2 font-bold">{course.title}</h3><p className="mt-2 text-xs leading-5 text-[hsl(var(--muted-foreground))]">{course.description}</p><div className="mt-5 flex items-center gap-3"><Progress value={progress} /><span className="font-mono-a text-[10px]">{progress}%</span></div><button onClick={(e) => { e.stopPropagation(); advanceCourse(course.id, 10); notify(progress >= 90 ? `${course.title} completed` : `Lesson progress saved`); }} className="outline-button mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold" data-testid={`button-course-progress-${course.id}`}>{progress === 100 ? 'Review course' : progress > 0 ? 'Continue' : 'Begin course'} <ArrowRight size={14} /></button></article>; }

function LearnPage() { const [category, setCategory] = useState('All'); const [selected, setSelected] = useState<Course | null>(null); const [topicTitle, setTopicTitle] = useState<string | null>(null); const [location] = useLocation(); const categories = ['All', ...Array.from(new Set(COURSES.map((course) => course.category)))]; useEffect(() => { const params = new URLSearchParams(window.location.search); const courseId = params.get('course'); const topicId = params.get('topic'); const topic = topicId ? Object.values(ROADMAPS).flat().find((step) => step.id === topicId) : undefined; const course = COURSES.find((item) => item.id === courseId) || COURSES.find((item) => item.id === topic?.courseId) || (topic ? COURSES[0] : undefined); setTopicTitle(topic?.title || null); if (course) setSelected(course); }, [location]); return <div className="stagger space-y-9"><section className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow mb-4 text-[hsl(var(--secondary))]">The library</p><h1 className="display text-4xl md:text-[50px]">Make learning<br /><span className="text-[hsl(var(--secondary))]">feel like yours.</span></h1><p className="mt-4 max-w-xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">Short, practical courses for the skills that keep showing up in the future you imagine.</p></div><div className="flex flex-wrap gap-2">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-3.5 py-2 text-[11px] font-bold ${category === item ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-white' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]'}`} data-testid={`button-filter-${item.toLowerCase()}`}>{item}</button>)}</div></section><section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{COURSES.filter((course) => category === 'All' || course.category === category).map((course) => <CourseCard key={course.id} course={course} onOpen={() => setSelected(course)} />)}</section>{selected && <Modal title={topicTitle || selected.title} onClose={() => setSelected(null)}><div className="flex h-20 items-center justify-center rounded-2xl" style={{ background: selected.accent }}><Icon name={selected.category} size={32} /></div><p className="mt-5 text-sm leading-6 text-[hsl(var(--muted-foreground))]">{selected.description}</p><div className="mt-5 space-y-3">{['A warm-up concept', 'A hands-on exercise', 'A quick reflection'].map((item, i) => <div key={item} className="flex items-center gap-3 rounded-xl bg-[hsl(var(--muted))] px-4 py-3 text-xs font-semibold"><span className="font-mono-a text-[hsl(var(--secondary))]">0{i + 1}</span>{item}<Check size={14} className="ml-auto text-[hsl(var(--secondary))]" /></div>)}</div><Link onClick={() => setSelected(null)} href="/practice" className="solid-button mt-5 flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold" data-testid="link-course-practice">Practice the idea <ArrowRight size={14} /></Link></Modal>}</div>; }

function PracticePage() {
  const { state, saveQuizResult, notify } = useAarambh();
  const [, navigate] = useLocation();
  const [active, setActive] = useState<Quiz | null>(null);
  useEffect(() => {
    const target = state.assessmentTarget;
    if (!target) return;
    const quiz = QUIZZES.find((item) => item.id === target.quizId);
    if (quiz) setActive(quiz);
  }, [state.assessmentTarget]);
  const topicPath = (step: (typeof ROADMAPS[string])[number]) => `/learn?topic=${encodeURIComponent(step.id)}${step.courseId ? `&course=${encodeURIComponent(step.courseId)}` : ''}`;
  return <div className="stagger space-y-9"><section><p className="eyebrow mb-4 text-[hsl(var(--secondary))]">Low-stakes practice</p><h1 className="display text-4xl md:text-[50px]">Check what<br /><span className="text-[hsl(var(--secondary))]">you know.</span></h1><p className="mt-4 max-w-xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">No grades, no pressure. Just a useful pause to notice what has stuck.</p></section><section className="grid gap-4 md:grid-cols-3">{QUIZZES.map((quiz) => { const result = state.quizResults[quiz.id]; return <article key={quiz.id} className="surface rounded-[20px] p-5" data-testid={`card-quiz-${quiz.id}`}><div className="flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e4e4f4] text-[#56548a]"><Icon name={quiz.category} size={22} /></div>{result ? <Badge tone="green">{result.score}/{result.total}</Badge> : <Badge tone="lavender">{quiz.questions.length} questions</Badge>}</div><p className="eyebrow mt-6 text-[hsl(var(--muted-foreground))]">{quiz.category}</p><h3 className="mt-2 font-bold">{quiz.title}</h3><p className="mt-2 text-xs leading-5 text-[hsl(var(--muted-foreground))]">{result ? `Last checked ${new Date(result.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}.` : 'A quick check-in for a foundational skill.'}</p><button onClick={() => setActive(quiz)} className="solid-button mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold" data-testid={`button-start-quiz-${quiz.id}`}>{result ? 'Try again' : 'Start quiz'} <ArrowRight size={14} /></button></article>})}</section><Mentor context="practice" />{active && <QuizModal quiz={active} onClose={() => setActive(null)} onDone={(score) => { const target = state.assessmentTarget; const passed = score / active.questions.length >= 0.7; const isRoadmapPractice = target?.stage === 'practice' && target.quizId === active.id; const roadmap = target ? ROADMAPS[target.careerId] || [] : []; const currentIndex = target ? roadmap.findIndex((step) => step.id === target.stepId) : -1; const nextStep = currentIndex >= 0 ? roadmap[currentIndex + 1] : undefined; saveQuizResult(active.id, score, active.questions.length); setActive(null); if (isRoadmapPractice && passed && nextStep) { navigate(topicPath(nextStep)); notify(`Practice passed â€” moving to ${nextStep.title}.`); } else if (isRoadmapPractice && !passed) { navigate(topicPath(roadmap[currentIndex])); notify('Review this topic and try practice again before moving on.'); } else if (target?.quizId === active.id && passed) { notify('Assessment passed â€” the next topic is now unlocked.'); } else if (target?.quizId === active.id) { notify('Assessment not passed. Review the lesson and practice before trying again.'); } else { notify(`You scored ${score}/${active.questions.length}. Nice work.`); } }} />}</div>;
}

function QuizModal({ quiz, onClose, onDone }: { quiz: Quiz; onClose: () => void; onDone: (score: number) => void }) { const [index, setIndex] = useState(0); const [answers, setAnswers] = useState<number[]>([]); const question = quiz.questions[index]; const choose = (answer: number) => { const next = [...answers, answer]; if (index === quiz.questions.length - 1) onDone(next.filter((value, i) => value === quiz.questions[i].answer).length); else { setAnswers(next); setIndex(index + 1); } }; return <Modal title={quiz.title} onClose={onClose}><div className="mb-6 flex items-center justify-between"><span className="eyebrow text-[hsl(var(--muted-foreground))]">Question {String(index + 1).padStart(2, '0')} of {quiz.questions.length}</span><span className="font-mono-a text-xs text-[hsl(var(--secondary))]">{Math.round((index / quiz.questions.length) * 100)}%</span></div><Progress value={(index / quiz.questions.length) * 100} gold /><h3 className="mt-7 text-lg font-extrabold leading-7">{question.q}</h3><div className="mt-6 space-y-2">{question.options.map((option, i) => <button key={option} onClick={() => choose(i)} className="outline-button flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold hover:border-[hsl(var(--secondary))]" data-testid={`button-answer-${index}-${i}`}><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(var(--muted))] font-mono-a text-[10px]">{String.fromCharCode(65 + i)}</span>{option}</button>)}</div></Modal>; }

function ProgressPage() { const { state, getCareer, currentStreak, getCompletedRoadmapSteps } = useAarambh(); const completedCourses = Object.values(state.courseProgress).filter((value) => value === 100).length; const average = Object.values(state.quizResults).length ? Math.round(Object.values(state.quizResults).reduce((sum, result) => sum + (result.score / result.total) * 100, 0) / Object.values(state.quizResults).length) : 0; const savedCareers = state.savedCareerIds.map(getCareer).filter(Boolean) as Career[]; const roadmapTotal = savedCareers.reduce((sum, career) => sum + (ROADMAPS[career.id] || []).length, 0); const roadmapCompleted = savedCareers.reduce((sum, career) => sum + getCompletedRoadmapSteps(career.id).length, 0); return <div className="stagger space-y-9"><section><p className="eyebrow mb-4 text-[hsl(var(--secondary))]">Your momentum</p><h1 className="display text-4xl md:text-[50px]">Notice how far<br /><span className="text-[hsl(var(--secondary))]">youâ€™ve come.</span></h1><p className="mt-4 max-w-xl text-sm leading-6 text-[hsl(var(--muted-foreground))]">Progress is more than a finish line. Itâ€™s the evidence that you keep returning to what matters.</p></section><div className="grid gap-4 md:grid-cols-3"><Stat icon={<Flame />} value={`${currentStreak}`} label="Day streak" tone="gold" /><Stat icon={<BookOpen />} value={`${completedCourses}`} label="Courses completed" tone="green" /><Stat icon={<Trophy />} value={`${average || 'â€”'}%`} label="Quiz average" tone="lavender" /></div><section className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]"><div className="surface rounded-[22px] p-6 md:p-7"><SectionTitle eyebrow="Courses" title="Learning progress" description={`${roadmapCompleted} of ${roadmapTotal} roadmap topics completed through assessment.`} /><div className="space-y-5">{COURSES.map((course) => { const value = state.courseProgress[course.id] || 0; return <div key={course.id}><div className="mb-2 flex items-center justify-between gap-3 text-xs"><span className="font-bold">{course.title}</span><span className="font-mono-a text-[10px] text-[hsl(var(--muted-foreground))]">{value}%</span></div><Progress value={value} gold={value > 75} /></div>})}</div></div><div className="surface rounded-[22px] p-6 md:p-7"><SectionTitle eyebrow="Practice" title="Quiz results" />{Object.keys(state.quizResults).length ? <div className="space-y-3">{QUIZZES.filter((quiz) => state.quizResults[quiz.id]).map((quiz) => { const result = state.quizResults[quiz.id]; return <div key={quiz.id} className="flex items-center gap-3 rounded-xl bg-[hsl(var(--muted))] px-4 py-3"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#dcebe0] text-[hsl(var(--secondary))]"><Check size={15} /></div><span className="flex-1 text-xs font-bold">{quiz.title}</span><span className="font-mono-a text-xs font-bold text-[hsl(var(--secondary))]">{result.score}/{result.total}</span></div>})}</div> : <EmptyState title="Your first result is waiting." description="Take a quick quiz to see your knowledge in motion." action={<Link href="/practice" className="solid-button rounded-xl px-4 py-3 text-xs font-bold" data-testid="link-progress-practice">Try a quiz</Link>} />}</div></section><section className="dark-panel rounded-[22px] p-7"><div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"><div><p className="eyebrow text-[#a9cdbd]">A note from your mentor</p><h2 className="mt-2 text-xl font-extrabold">Consistency will outlast intensity.</h2><p className="mt-2 max-w-lg text-xs leading-5 text-[#c4d6cb]">Youâ€™ve visited Aarambh {state.visitDates.length} time{state.visitDates.length === 1 ? '' : 's'} so far. Thatâ€™s a pattern worth being proud of.</p></div><Award size={45} className="text-[#e8a04b]" /></div></section></div>; }
function Stat({ icon, value, label, tone }: { icon: ReactNode; value: string; label: string; tone: 'gold' | 'green' | 'lavender' }) { return <div className="surface rounded-[20px] p-5"><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone === 'gold' ? 'bg-[#f4dfb2] text-[#7d541d]' : tone === 'lavender' ? 'bg-[#e4e4f4] text-[#56548a]' : 'bg-[#dcebe0] text-[hsl(var(--secondary))]'}`}>{icon}</div><p className="mt-5 text-3xl font-extrabold tracking-[-.05em]">{value}</p><p className="mt-1 text-xs font-semibold text-[hsl(var(--muted-foreground))]">{label}</p></div>; }
function Mentor({ context }: { context: keyof typeof MENTOR_TIPS }) { const tip = MENTOR_TIPS[context]; return <div className="gold-panel flex items-start gap-4 rounded-[20px] p-5 md:p-6"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff5da] text-[#b2742c]"><Sparkles size={19} /></div><div><p className="eyebrow text-[#8a642d]">A thought from Aarambh</p><p className="mt-2 text-sm font-bold leading-6 text-[#5d4a29]">{tip.message}</p><button className="mt-3 text-xs font-bold text-[#8a642d] underline underline-offset-4" onClick={() => window.alert(tip.why)} data-testid={`button-mentor-why-${context}`}>Why this?</button></div></div>; }
function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) { return <div className="surface flex min-h-[180px] flex-col items-center justify-center rounded-[20px] p-8 text-center md:col-span-3"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8eee6] text-[hsl(var(--secondary))]"><Sparkles size={18} /></div><p className="mt-4 text-sm font-bold">{title}</p><p className="mt-2 max-w-sm text-xs leading-5 text-[hsl(var(--muted-foreground))]">{description}</p>{action && <div className="mt-4">{action}</div>}</div>; }
function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) { return <div className="modal-backdrop fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><div className="modal-card max-h-[92dvh] w-full max-w-lg overflow-auto rounded-[24px] bg-[hsl(var(--card))] p-6 shadow-2xl md:p-8"><div className="flex items-center justify-between"><h2 className="text-xl font-extrabold">{title}</h2><button onClick={onClose} className="ghost-button rounded-full p-2 text-[hsl(var(--muted-foreground))]" aria-label="Close dialog" data-testid="button-close-modal"><X size={19} /></button></div>{children}</div></div>; }

function AppRoutes() { return <Router base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Shell><Switch><Route path="/" component={Dashboard} /><Route path="/career" component={CareerPage} /><Route path="/roadmap" component={RoadmapPage} /><Route path="/learn" component={LearnPage} /><Route path="/practice" component={PracticePage} /><Route path="/progress" component={ProgressPage} /><Route><Dashboard /></Route></Switch></Shell></Router>; }
function App() { return <AarambhProvider><AppRoutes /></AarambhProvider>; }
export default App;
