import {BookOpen, CheckCircle2, Download, Printer, RotateCcw} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {QuizSection, QuizState} from './components/QuizSection';
import {UnitExamSection} from './components/UnitExamSection';
import {
  QURAN_MEMORIZATION,
  QURAN_RECITATION,
  SCHOOL_INFO,
  UNITS,
} from './data/curriculum';
import {downloadStandaloneHtmlFile} from './utils/htmlExporter';

const STORAGE_KEY_QUIZZES = 'shabab_alfahd_g6_islamic_quizzes_v1';
const STORAGE_KEY_ESSAYS = 'shabab_alfahd_g6_islamic_essays_v1';

export default function App() {
  const [logoError, setLogoError] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'unit-1' | 'unit-2' | 'unit-3'>('all');
  const [isExporting, setIsExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const [quizStates, setQuizStates] = useState<Record<string, QuizState>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_QUIZZES);
      return saved ? (JSON.parse(saved) as Record<string, QuizState>) : {};
    } catch {
      return {};
    }
  });

  const [essayAnswers, setEssayAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ESSAYS);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_QUIZZES, JSON.stringify(quizStates));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizStates]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ESSAYS, JSON.stringify(essayAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [essayAnswers]);

  const allQuizzes = useMemo(() => {
    return UNITS.flatMap((unit) => [
      ...unit.lessons.flatMap((lesson) => lesson.quizzes),
      unit.exam.mcq,
      unit.exam.tf,
    ]);
  }, []);

  const progressSummary = useMemo(() => {
    let checkedQuizzes = 0;
    let earnedScore = 0;
    let checkedQuestions = 0;
    let totalQuestions = 0;

    for (const quiz of allQuizzes) {
      totalQuestions += quiz.questions.length;
      const st = quizStates[quiz.id];
      if (st?.checked) {
        checkedQuizzes += 1;
        checkedQuestions += quiz.questions.length;
        for (const q of quiz.questions) {
          if (st.answers[q.id] === q.correctValue) {
            earnedScore += 1;
          }
        }
      }
    }

    return {
      totalQuizzes: allQuizzes.length,
      checkedQuizzes,
      earnedScore,
      checkedQuestions,
      totalQuestions,
    };
  }, [allQuizzes, quizStates]);

  const handleSelectAnswer = (quizId: string, questionId: string, value: string) => {
    setQuizStates((prev) => {
      const current = prev[quizId] ?? {answers: {}, checked: false};
      return {
        ...prev,
        [quizId]: {
          answers: {...current.answers, [questionId]: value},
          checked: false,
        },
      };
    });
  };

  const handleCheckQuiz = (quizId: string) => {
    setQuizStates((prev) => {
      const current = prev[quizId] ?? {answers: {}, checked: false};
      return {
        ...prev,
        [quizId]: {
          ...current,
          checked: true,
        },
      };
    });
  };

  const handleResetQuiz = (quizId: string) => {
    setQuizStates((prev) => {
      const next = {...prev};
      delete next[quizId];
      return next;
    });
  };

  const handleResetAll = () => {
    setQuizStates({});
    setEssayAnswers({});
    try {
      localStorage.removeItem(STORAGE_KEY_QUIZZES);
      localStorage.removeItem(STORAGE_KEY_ESSAYS);
    } catch {
      // Ignore storage errors
    }
  };

  const handleUpdateEssay = (essayId: string, value: string) => {
    setEssayAnswers((prev) => ({
      ...prev,
      [essayId]: value,
    }));
  };

  const handleSaveEssays = () => {
    try {
      localStorage.setItem(STORAGE_KEY_ESSAYS, JSON.stringify(essayAnswers));
    } catch {
      // Ignore storage errors
    }
  };

  const handleDownloadHtml = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportNotice(null);
    try {
      await downloadStandaloneHtmlFile();
      setExportNotice('تم تنزيل ملف HTML المستقل بنجاح.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleNavigateToUnit = (unitId: 'unit-1' | 'unit-2' | 'unit-3') => {
    if (activeFilter !== 'all' && activeFilter !== unitId) {
      setActiveFilter('all');
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(unitId);
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  };

  const visibleUnits =
    activeFilter === 'all' ? UNITS : UNITS.filter((u) => u.id === activeFilter);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#top"
            className="text-lg font-extrabold tracking-tight text-[#0A3C7D] whitespace-nowrap shrink-0"
          >
            {SCHOOL_INFO.arabicName}
          </a>

          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            <a
              href="#quran"
              className="hover:text-[#0A3C7D] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              القرآن الكريم
            </a>
            <button
              type="button"
              onClick={() => handleNavigateToUnit('unit-1')}
              className="hover:text-[#0A3C7D] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              الوحدة الأولى
            </button>
            <button
              type="button"
              onClick={() => handleNavigateToUnit('unit-2')}
              className="hover:text-[#0A3C7D] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              الوحدة الثانية
            </button>
            <button
              type="button"
              onClick={() => handleNavigateToUnit('unit-3')}
              className="hover:text-[#0A3C7D] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              الوحدة الثالثة
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={isExporting}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0A3C7D] px-4 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#082E61] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A3C7D] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isExporting ? 'جاري التجهيز...' : 'تحميل ملف HTML'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* School Masthead & Curriculum Overview */}
      <section
        id="top"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-8 md:py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5">
                {!logoError ? (
                  <img
                    src={SCHOOL_INFO.logoPath}
                    alt={`شعار ${SCHOOL_INFO.arabicName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <svg
                    viewBox="0 0 64 64"
                    className="h-14 w-14"
                    fill="none"
                    aria-label={SCHOOL_INFO.arabicName}
                  >
                    <path
                      d="M32 6L54 14V31C54 44.5 44.4 55.2 32 59C19.6 55.2 10 44.5 10 31V14L32 6Z"
                      fill="#0A3C7D"
                      stroke="#DAA520"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M21 24C25 22 29 22.8 32 25.2C35 22.8 39 22 43 24V40C39 38.2 35 39 32 41.2C29 39 25 38.2 21 40V24Z"
                      fill="#DAA520"
                    />
                  </svg>
                )}
              </div>

              <div>
                <p className="text-xs font-bold text-[#B8860B]">
                  {SCHOOL_INFO.englishName} · {SCHOOL_INFO.academicYear}
                </p>
                <h1 className="mt-1 text-2xl font-extrabold text-[#0A3C7D] md:text-3xl text-balance">
                  {SCHOOL_INFO.subject} — {SCHOOL_INFO.grade}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                  <span>إعداد وتصميم المعلمة: {SCHOOL_INFO.teacherName}</span>
                  <span aria-hidden="true">·</span>
                  <span>الفصل الدراسي الأول</span>
                  <span aria-hidden="true">·</span>
                  <span>3 وحدات دراسية و6 دروس</span>
                </div>
              </div>
            </div>

            {/* Quiet Quantitative Summary */}
            <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 md:border-t-0 md:border-r md:pr-6 md:pt-0">
              <div>
                <p className="text-xs font-semibold text-slate-500">التدريبات المنجزة</p>
                <p className="mt-1 text-xl font-extrabold text-[#0A3C7D] tabular-nums">
                  {progressSummary.checkedQuizzes} / {progressSummary.totalQuizzes}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">الدرجة المحققة</p>
                <p className="mt-1 text-xl font-extrabold text-[#B8860B] tabular-nums">
                  {progressSummary.earnedScore} / {progressSummary.checkedQuestions || progressSummary.totalQuestions}
                </p>
              </div>
            </div>
          </div>

          {exportNotice && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{exportNotice}</span>
            </div>
          )}
        </div>
      </section>

      <main className="mx-auto max-w-[1200px] px-6 py-8 md:py-10">
        {/* Quran Curriculum Section */}
        <section id="quran" className="scroll-mt-24">
          <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-xl font-extrabold text-[#0A3C7D] md:text-2xl">
              مقرر القرآن الكريم (تلاوة وحفظ)
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              خطة التلاوة والحفظ المعتمدة
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 border-t-2 border-t-[#DAA520] bg-white p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#0A3C7D]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#0A3C7D]">
                  سور التلاوة (تلاوة مجودة)
                </h3>
              </div>
              <ul className="divide-y divide-slate-100">
                {QURAN_RECITATION.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="font-bold text-slate-800 font-classical text-base">
                      {item.name}
                    </span>
                    <span className="text-slate-600 tabular-nums">{item.scope}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 border-t-2 border-t-[#DAA520] bg-white p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#B8860B]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#0A3C7D]">سور الحفظ</h3>
              </div>
              <ul className="divide-y divide-slate-100">
                {QURAN_MEMORIZATION.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="font-bold text-slate-800 font-classical text-base">
                      {item.name}
                    </span>
                    <span className="text-slate-600 tabular-nums">{item.scope}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Workspace Toolbar: Unit Filter & Utilities */}
        <section className="mt-12">
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#0A3C7D] md:text-2xl">
                وحدات ودروس الفصل الدراسي الأول
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="تصفية الوحدات الدراسية"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/75 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === 'all'}
                  onClick={() => setActiveFilter('all')}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeFilter === 'all'
                      ? 'bg-white text-[#0A3C7D] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  جميع الوحدات
                </button>
                {UNITS.map((unit) => (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === unit.id}
                    onClick={() =>
                      setActiveFilter(unit.id as 'unit-1' | 'unit-2' | 'unit-3')
                    }
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeFilter === unit.id
                        ? 'bg-white text-[#0A3C7D] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {unit.numberLabel}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>طباعة</span>
              </button>

              {(progressSummary.checkedQuizzes > 0 ||
                Object.keys(quizStates).length > 0 ||
                Object.keys(essayAnswers).length > 0) && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>إعادة ضبط الكل</span>
                </button>
              )}
            </div>
          </div>

          {/* Units List */}
          <div className="space-y-10">
            {visibleUnits.map((unit) => (
              <article
                key={unit.id}
                id={unit.id}
                className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="bg-[#0A3C7D] px-6 py-5 text-white md:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#DAA520]">
                      {unit.numberLabel} · {unit.termLabel}
                    </span>
                    <span className="text-xs text-slate-200 tabular-nums">
                      {unit.lessons.length} دروس · اختبار شامل
                    </span>
                  </div>
                  <h3 className="mt-1 text-lg font-extrabold md:text-xl text-balance">
                    {unit.title}
                  </h3>
                </div>

                <div className="p-6 md:p-8">
                  <div className="space-y-10">
                    {unit.lessons.map((lesson) => (
                      <section
                        key={lesson.id}
                        className="border-b border-slate-200 pb-8 last:border-b-0 last:pb-0"
                      >
                        <h4 className="mb-5 text-lg font-bold text-[#0A3C7D]">
                          {lesson.title}
                        </h4>
                        <div className="space-y-6">
                          {lesson.quizzes.map((quiz) => (
                            <QuizSection
                              key={quiz.id}
                              quiz={quiz}
                              state={
                                quizStates[quiz.id] ?? {answers: {}, checked: false}
                              }
                              onSelectAnswer={handleSelectAnswer}
                              onCheck={handleCheckQuiz}
                              onReset={handleResetQuiz}
                            />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>

                  <UnitExamSection
                    exam={unit.exam}
                    quizStates={quizStates}
                    essayAnswers={essayAnswers}
                    onSelectAnswer={handleSelectAnswer}
                    onCheckQuiz={handleCheckQuiz}
                    onResetQuiz={handleResetQuiz}
                    onUpdateEssay={handleUpdateEssay}
                    onSaveEssays={handleSaveEssays}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-slate-200 bg-[#0A3C7D] px-6 py-8 text-center text-sm text-slate-200">
        <div className="mx-auto max-w-[1200px] space-y-1.5">
          <p className="font-bold text-white">
            جميع الحقوق محفوظة © {SCHOOL_INFO.academicYear} · {SCHOOL_INFO.arabicName} (
            {SCHOOL_INFO.englishName})
          </p>
          <p className="text-xs text-slate-300">
            إعداد المعلمة: {SCHOOL_INFO.teacherName} · {SCHOOL_INFO.subject} -{' '}
            {SCHOOL_INFO.grade}
          </p>
        </div>
      </footer>
    </div>
  );
}
