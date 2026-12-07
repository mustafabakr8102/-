import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Download,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {QuizSection, QuizState} from './components/QuizSection';
import {UnitExamSection} from './components/UnitExamSection';
import {
  BRANCHES,
  QURAN_MEMORIZATION,
  QURAN_RECITATION,
  SCHOOL_INFO,
  TAJWEED_QUIZ,
  TAJWEED_TOPICS,
} from './data/curriculum';
import {downloadStandaloneHtmlFile} from './utils/htmlExporter';

const STORAGE_KEY_QUIZZES = 'shabab_alfahd_saudi_g6_t1_quizzes_v2';
const STORAGE_KEY_ESSAYS = 'shabab_alfahd_saudi_g6_t1_essays_v2';

type BranchFilter = 'tawheed' | 'hadith' | 'fiqh' | 'all';

export default function App() {
  const [logoError, setLogoError] = useState(false);
  const [activeBranch, setActiveBranch] = useState<BranchFilter>('tawheed');
  const [openLessons, setOpenLessons] = useState<Record<string, boolean>>({
    'tw-u1-l1': true,
    'hd-u1-l1': true,
    'fq-u1-l1': true,
  });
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
      // Ignore storage errors
    }
  }, [quizStates]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ESSAYS, JSON.stringify(essayAnswers));
    } catch {
      // Ignore storage errors
    }
  }, [essayAnswers]);

  const allQuizzes = useMemo(() => {
    return [
      TAJWEED_QUIZ,
      ...BRANCHES.flatMap((branch) => [
        ...branch.units.flatMap((unit) => unit.lessons.flatMap((lesson) => lesson.quizzes)),
        branch.exam.mcq,
        branch.exam.tf,
      ]),
    ];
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
      setExportNotice('تم تنزيل ملف HTML المستقل بالمنهج السعودي المعتمد بنجاح.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleNavigateBranch = (branchId: 'tawheed' | 'hadith' | 'fiqh') => {
    setActiveBranch(branchId);
    requestAnimationFrame(() => {
      const el = document.getElementById('branches');
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  };

  const toggleLesson = (lessonId: string) => {
    setOpenLessons((prev) => ({
      ...prev,
      [lessonId]: !prev[lessonId],
    }));
  };

  const visibleBranches =
    activeBranch === 'all'
      ? BRANCHES
      : BRANCHES.filter((branch) => branch.id === activeBranch);

  const visibleLessonIds = useMemo(
    () =>
      visibleBranches.flatMap((b) =>
        b.units.flatMap((u) => u.lessons.map((l) => l.id))
      ),
    [visibleBranches]
  );

  const areAllVisibleExpanded =
    visibleLessonIds.length > 0 && visibleLessonIds.every((id) => openLessons[id]);

  const handleToggleAllVisibleLessons = () => {
    const nextState = !areAllVisibleExpanded;
    setOpenLessons((prev) => {
      const updated = {...prev};
      for (const id of visibleLessonIds) {
        updated[id] = nextState;
      }
      return updated;
    });
  };

  const totalLessonsCount = useMemo(
    () =>
      BRANCHES.reduce(
        (sum, b) => sum + b.units.reduce((uSum, u) => uSum + u.lessons.length, 0),
        0
      ),
    []
  );

  const totalUnitsCount = useMemo(
    () => BRANCHES.reduce((sum, b) => sum + b.units.length, 0),
    []
  );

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
              القرآن والتجويد
            </a>
            <button
              type="button"
              onClick={() => handleNavigateBranch('tawheed')}
              className="hover:text-[#0A3C7D] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              التوحيد
            </button>
            <button
              type="button"
              onClick={() => handleNavigateBranch('hadith')}
              className="hover:text-[#0A3C7D] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              الحديث والسيرة
            </button>
            <button
              type="button"
              onClick={() => handleNavigateBranch('fiqh')}
              className="hover:text-[#0A3C7D] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              الفقه والسلوك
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
      <section id="top" className="border-b border-slate-200 bg-white">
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
                  <span className="text-xs font-extrabold text-[#0A3C7D]">
                    شباب الفهد
                  </span>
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
                  <span>{SCHOOL_INFO.term}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    3 فروع · {totalUnitsCount} وحدة · {totalLessonsCount} درساً
                  </span>
                </div>
              </div>
            </div>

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
                  {progressSummary.earnedScore} /{' '}
                  {progressSummary.checkedQuestions || progressSummary.totalQuestions}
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
        {/* Quran & Tajweed Section */}
        <section id="quran" className="scroll-mt-24">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h2 className="text-xl font-extrabold text-[#0A3C7D] md:text-2xl">
              مقرر القرآن الكريم وتجويده (الفصل الدراسي الأول)
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              خطة التلاوة والحفظ والتجويد المعتمدة
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 border-t-2 border-t-[#DAA520] bg-white p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#0A3C7D]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#0A3C7D]">سور التلاوة</h3>
              </div>
              <ul className="divide-y divide-slate-100">
                {QURAN_RECITATION.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="font-classical text-base font-bold text-slate-800">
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
                <h3 className="text-lg font-bold text-[#0A3C7D]">مقرر الحفظ</h3>
              </div>
              <ul className="divide-y divide-slate-100">
                {QURAN_MEMORIZATION.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="font-classical text-base font-bold text-slate-800">
                      {item.name}
                    </span>
                    <span className="text-slate-600 tabular-nums">{item.scope}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                ملاحظة: سورة الملك تُدرّس في مقرر الحفظ للفصل الدراسي الثاني.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 border-t-2 border-t-[#DAA520] bg-white p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#0A3C7D]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#0A3C7D]">أحكام التجويد (المدود)</h3>
              </div>
              <ul className="divide-y divide-slate-100">
                {TAJWEED_TOPICS.map((topic) => (
                  <li key={topic.title} className="py-2.5 text-xs leading-relaxed">
                    <p className="font-bold text-slate-800">{topic.title}</p>
                    <p className="mt-0.5 text-slate-600">{topic.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <QuizSection
              quiz={TAJWEED_QUIZ}
              state={quizStates[TAJWEED_QUIZ.id] ?? {answers: {}, checked: false}}
              onSelectAnswer={handleSelectAnswer}
              onCheck={handleCheckQuiz}
              onReset={handleResetQuiz}
            />
          </div>
        </section>

        {/* Islamic Studies Branches Explorer */}
        <section id="branches" className="mt-12 scroll-mt-24">
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#0A3C7D] md:text-2xl">
                فروع مادة الدراسات الإسلامية — الفصل الدراسي الأول
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                التوحيد (4 وحدات) · الحديث والسيرة (4 وحدات) · الفقه والسلوك (5 وحدات)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="tablist"
                aria-label="فروع المادة"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/75 p-1"
              >
                {BRANCHES.map((branch) => (
                  <button
                    key={branch.id}
                    type="button"
                    role="tab"
                    aria-selected={activeBranch === branch.id}
                    onClick={() => setActiveBranch(branch.id)}
                    className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeBranch === branch.id
                        ? 'bg-white text-[#0A3C7D] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {branch.title}
                  </button>
                ))}
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeBranch === 'all'}
                  onClick={() => setActiveBranch('all')}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeBranch === 'all'
                      ? 'bg-white text-[#0A3C7D] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  عرض جميع الفروع
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleAllVisibleLessons}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{areAllVisibleExpanded ? 'طي الدروس' : 'توسيع كل الدروس'}</span>
              </button>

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

          <div className="space-y-12">
            {visibleBranches.map((branch) => (
              <section key={branch.id} id={branch.id} className="space-y-6">
                <div className="border-b border-slate-200 pb-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-extrabold text-[#0A3C7D]">
                      فرع {branch.title}
                    </h3>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {branch.units.length} وحدات ·{' '}
                      {branch.units.reduce((acc, u) => acc + u.lessons.length, 0)} درساً
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{branch.subtitle}</p>
                </div>

                <div className="space-y-6">
                  {branch.units.map((unit) => (
                    <article
                      key={unit.id}
                      id={unit.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <div className="bg-[#0A3C7D] px-6 py-4 text-white">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#DAA520]">
                            {unit.numberLabel}
                          </span>
                          <span className="text-xs text-slate-200 tabular-nums">
                            {unit.lessons.length}{' '}
                            {unit.lessons.length === 1 ? 'درس' : unit.lessons.length === 2 ? 'درسان' : 'دروس'}
                          </span>
                        </div>
                        <h4 className="mt-0.5 text-lg font-extrabold">{unit.title}</h4>
                      </div>

                      <div className="divide-y divide-slate-200">
                        {unit.lessons.map((lesson) => {
                          const isOpen = Boolean(openLessons[lesson.id]);
                          return (
                            <div key={lesson.id}>
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                onClick={() => toggleLesson(lesson.id)}
                                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-right transition-colors hover:bg-slate-50 cursor-pointer"
                              >
                                <div>
                                  <span className="text-xs font-semibold text-[#B8860B]">
                                    {lesson.lessonNumber}
                                  </span>
                                  <p className="text-base font-bold text-[#0A3C7D]">
                                    {lesson.title}
                                  </p>
                                </div>
                                <ChevronDown
                                  className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                                    isOpen ? 'rotate-180 text-[#0A3C7D]' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>

                              {isOpen && (
                                <div className="border-t border-slate-100 bg-slate-50/40 px-6 py-6 space-y-6">
                                  <div className="rounded-lg border border-slate-200 bg-white p-4">
                                    <p className="mb-2 text-xs font-bold text-[#0A3C7D]">
                                      ملخص نقاط الدرس الأساسية
                                    </p>
                                    <ul className="list-disc space-y-1.5 pr-5 text-sm text-slate-700 leading-relaxed">
                                      {lesson.keyPoints.map((pt) => (
                                        <li key={pt}>{pt}</li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div className="space-y-5">
                                    {lesson.quizzes.map((quiz) => (
                                      <QuizSection
                                        key={quiz.id}
                                        quiz={quiz}
                                        state={
                                          quizStates[quiz.id] ?? {
                                            answers: {},
                                            checked: false,
                                          }
                                        }
                                        onSelectAnswer={handleSelectAnswer}
                                        onCheck={handleCheckQuiz}
                                        onReset={handleResetQuiz}
                                      />
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </article>
                  ))}
                </div>

                <UnitExamSection
                  exam={branch.exam}
                  quizStates={quizStates}
                  essayAnswers={essayAnswers}
                  onSelectAnswer={handleSelectAnswer}
                  onCheckQuiz={handleCheckQuiz}
                  onResetQuiz={handleResetQuiz}
                  onUpdateEssay={handleUpdateEssay}
                  onSaveEssays={handleSaveEssays}
                />
              </section>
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
