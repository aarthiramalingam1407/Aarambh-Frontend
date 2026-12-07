import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CAREERS, ROADMAPS, type Career, type RoadmapStep } from '@/lib/data';

type ApiCareer = { slug: string; title: string; description: string | null };

export type AppState = {
  profile: { name: string; degree: string; year: string; interests: string[] };
  savedCareerIds: string[];
  primaryCareerId: string;
  suggestedCareers: string[];
  roadmapProgress: Record<string, string[]>;
  roadmapPracticeResults: Record<string, { quizId: string; score: number; total: number; date: string }>;
  roadmapAssessmentResults: Record<string, { quizId: string; score: number; total: number; date: string }>;
  assessmentTarget: { careerId: string; stepId: string; quizId: string; stage: 'practice' | 'assessment' } | null;
  courseProgress: Record<string, number>;
  quizResults: Record<string, { score: number; total: number; date: string }>;
  visitDates: string[];
};

const KEY = 'aarambh_state_v1';
const defaults: AppState = {
  profile: { name: 'Aanya Sharma', degree: 'B.Tech Computer Science', year: '3rd Year', interests: ['Data', 'AI'] },
  savedCareerIds: ['data-scientist'],
  primaryCareerId: 'data-scientist',
  suggestedCareers: [],
  roadmapProgress: {},
  roadmapPracticeResults: {},
  roadmapAssessmentResults: {},
  assessmentTarget: null,
  courseProgress: { 'python-data-science': 65, 'cloud-fundamentals': 30, 'intro-ml': 15 },
  quizResults: {},
  visitDates: [],
};

function readState(): AppState {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '{}') as Partial<AppState>;
    return {
      ...defaults, ...parsed,
      profile: { ...defaults.profile, ...(parsed.profile || {}) },
      roadmapProgress: { ...defaults.roadmapProgress, ...(parsed.roadmapProgress || {}) },
      roadmapPracticeResults: { ...defaults.roadmapPracticeResults, ...(parsed.roadmapPracticeResults || {}) },
      roadmapAssessmentResults: { ...defaults.roadmapAssessmentResults, ...(parsed.roadmapAssessmentResults || {}) },
      courseProgress: { ...defaults.courseProgress, ...(parsed.courseProgress || {}) },
      quizResults: { ...defaults.quizResults, ...(parsed.quizResults || {}) },
      assessmentTarget: parsed.assessmentTarget
        ? { ...parsed.assessmentTarget, stage: parsed.assessmentTarget.stage || 'assessment' }
        : null,
    };
  } catch { return defaults; }
}

type Store = {
  state: AppState;
  careers: Career[];
  getCareer: (id: string) => Career | undefined;
  currentStreak: number;
  match: (career: Career) => number;
  toggleInterest: (interest: string) => void;
  updateProfile: (updates: Partial<AppState["profile"]>) => void;
  toggleSavedCareer: (id: string) => void;
  setPrimaryCareer: (id: string) => void;
  getCompletedRoadmapSteps: (careerId: string) => string[];
  getActiveRoadmapStep: (careerId: string) => RoadmapStep | undefined;
  beginRoadmapPractice: (careerId: string, stepId: string, quizId: string) => void;
  beginRoadmapAssessment: (careerId: string, stepId: string, quizId: string) => void;
  advanceCourse: (id: string, amount?: number) => void;
  saveQuizResult: (id: string, score: number, total: number) => void;
  suggestCareer: (value: string) => void;
  notify: (message: string) => void;
  flash: string | null;
};

const StoreContext = createContext<Store | null>(null);

export function AarambhProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(readState);
  const [careers, setCareers] = useState<Career[]>(CAREERS);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadCareers = async () => {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/careers");
        if (!response.ok) throw new Error("Career API request failed");

        const payload = await response.json() as {
          status: string;
          data: ApiCareer[];
        };

        if (payload.status !== "success" || !Array.isArray(payload.data)) {
          throw new Error("Unexpected career API response");
        }

        const mapped = payload.data
          .filter((item) => item.slug !== "test-data-analyst")
          .map((item): Career => {
            const existing = CAREERS.find((career) => career.id === item.slug);

            if (existing) {
              return {
                ...existing,
                title: item.title,
                description: item.description || existing.description,
              };
            }

            return {
              id: item.slug,
              title: item.title,
              section: "recommended",
              tags: item.slug.includes("data") ? ["Data"] : ["AI"],
              skills: item.slug.includes("data")
                ? ["SQL", "Data Analysis"]
                : ["Research", "Problem Solving"],
              description: item.description || "Explore this career path and its opportunities.",
              baseMatch: 55,
            };
          });

        if (active) setCareers(mapped);
      } catch (error) {
        console.error("Could not load careers from backend:", error);
        if (active) setCareers(CAREERS);
      }
    };

    void loadCareers();
    return () => { active = false; };
  }, []);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)); }, [state]);
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setState((old) => old.visitDates.includes(today) ? old : { ...old, visitDates: [...old.visitDates, today] });
  }, []);
  const currentStreak = useMemo(() => {
    const dates = new Set(state.visitDates);
    let count = 0; const cursor = new Date();
    while (dates.has(cursor.toISOString().slice(0, 10))) { count += 1; cursor.setDate(cursor.getDate() - 1); }
    return count;
  }, [state.visitDates]);
  const notify = (message: string) => {
    setFlash(message);
    window.setTimeout(() => setFlash(null), 2400);
  };
  const store: Store = {
    state, careers, getCareer: (id) => careers.find((career) => career.id === id),
    currentStreak, flash, notify,
    match: (career) => Math.min(99, career.baseMatch + career.tags.filter((tag) => state.profile.interests.includes(tag)).length * 14),
    toggleInterest: (interest) => setState((old) => ({ ...old, profile: { ...old.profile, interests: old.profile.interests.includes(interest) ? old.profile.interests.filter((item) => item !== interest) : [...old.profile.interests, interest] } })),
    updateProfile: (updates) => setState((old) => ({
  ...old,
  profile: { ...old.profile, ...updates },
  })),
    toggleSavedCareer: (id) => setState((old) => ({ ...old, savedCareerIds: old.savedCareerIds.includes(id) ? old.savedCareerIds.filter((item) => item !== id) : [...old.savedCareerIds, id] })),
    setPrimaryCareer: (id) => setState((old) => ({ ...old, primaryCareerId: id, savedCareerIds: old.savedCareerIds.includes(id) ? old.savedCareerIds : [...old.savedCareerIds, id] })),
    getCompletedRoadmapSteps: (careerId) => (ROADMAPS[careerId] || []).filter((step) => {
      const result = state.roadmapAssessmentResults[`${careerId}:${step.id}`];
      return Boolean(result && result.total > 0 && result.score / result.total >= 0.7);
    }).map((step) => step.id),
    getActiveRoadmapStep: (careerId) => (ROADMAPS[careerId] || []).find((step) => {
      const key = `${careerId}:${step.id}`;
      const assessment = state.roadmapAssessmentResults[key];
      const practice = state.roadmapPracticeResults[key];
      const assessmentPassed = Boolean(assessment && assessment.total > 0 && assessment.score / assessment.total >= 0.7);
      const practicePassed = Boolean(practice && practice.total > 0 && practice.score / practice.total >= 0.7);
      return !assessmentPassed && !(practicePassed && !assessment);
    }),
    beginRoadmapPractice: (careerId, stepId, quizId) => setState((old) => ({ ...old, assessmentTarget: { careerId, stepId, quizId, stage: 'practice' } })),
    beginRoadmapAssessment: (careerId, stepId, quizId) => setState((old) => ({ ...old, assessmentTarget: { careerId, stepId, quizId, stage: 'assessment' } })),
    advanceCourse: (id, amount = 10) => setState((old) => ({ ...old, courseProgress: { ...old.courseProgress, [id]: Math.min(100, (old.courseProgress[id] || 0) + amount) } })),
    saveQuizResult: (id, score, total) => setState((old) => {
      const result = { score, total, date: new Date().toISOString() };
      const target = old.assessmentTarget;
      const passed = total > 0 && score / total >= 0.7;
      return {
        ...old,
        quizResults: { ...old.quizResults, [id]: result },
        roadmapPracticeResults: target?.quizId === id && target.stage === 'practice'
          ? { ...old.roadmapPracticeResults, [`${target.careerId}:${target.stepId}`]: { quizId: id, ...result } }
          : old.roadmapPracticeResults,
        roadmapAssessmentResults: target?.quizId === id && target.stage === 'assessment'
          ? { ...old.roadmapAssessmentResults, [`${target.careerId}:${target.stepId}`]: { quizId: id, ...result } }
          : old.roadmapAssessmentResults,
        assessmentTarget: target?.quizId === id && target.stage === 'assessment' && passed ? null : target,
      };
    }),
    suggestCareer: (value) => setState((old) => ({ ...old, suggestedCareers: old.suggestedCareers.includes(value) ? old.suggestedCareers : [...old.suggestedCareers, value] })),
  };
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useAarambh() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useAarambh must be used inside AarambhProvider');
  return store;
}


