import {CheckCircle2, Save} from 'lucide-react';
import {useState} from 'react';
import {UnitExamData} from '../data/curriculum';
import {QuizSection, QuizState} from './QuizSection';

interface UnitExamSectionProps {
  exam: UnitExamData;
  quizStates: Record<string, QuizState>;
  essayAnswers: Record<string, string>;
  onSelectAnswer: (quizId: string, questionId: string, value: string) => void;
  onCheckQuiz: (quizId: string) => void;
  onResetQuiz: (quizId: string) => void;
  onUpdateEssay: (essayId: string, value: string) => void;
  onSaveEssays: (examId: string) => void;
}

export function UnitExamSection({
  exam,
  quizStates,
  essayAnswers,
  onSelectAnswer,
  onCheckQuiz,
  onResetQuiz,
  onUpdateEssay,
  onSaveEssays,
}: UnitExamSectionProps) {
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const mcqState = quizStates[exam.mcq.id] ?? {answers: {}, checked: false};
  const tfState = quizStates[exam.tf.id] ?? {answers: {}, checked: false};

  const handleSave = () => {
    onSaveEssays(exam.id);
    const now = new Date().toLocaleTimeString('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setSavedNotice(
      `تم حفظ إجاباتك المقالية بنجاح (${now}) للمراجعة من قبل الأستاذة أسماء عبدالعزيز.`
    );
  };

  return (
    <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50/35 p-6 md:p-8">
      <div className="mb-6 border-b border-amber-200/80 pb-4">
        <p className="text-xs font-bold text-[#B8860B]">التقويم الختامي للوحدة</p>
        <h3 className="mt-1 text-xl font-extrabold text-[#0A3C7D] text-balance">
          {exam.title}
        </h3>
      </div>

      <div className="space-y-6">
        <QuizSection
          quiz={exam.mcq}
          state={mcqState}
          onSelectAnswer={onSelectAnswer}
          onCheck={onCheckQuiz}
          onReset={onResetQuiz}
          variant="exam"
        />

        <QuizSection
          quiz={exam.tf}
          state={tfState}
          onSelectAnswer={onSelectAnswer}
          onCheck={onCheckQuiz}
          onReset={onResetQuiz}
          variant="exam"
        />

        <div className="rounded-xl border border-amber-200/80 bg-white p-6">
          <div className="mb-5 border-b border-slate-200 pb-3">
            <h4 className="text-base font-bold text-[#0A3C7D]">
              القسم الثالث: أجب عن الأسئلة المقالية الآتية (5 أسئلة)
            </h4>
          </div>

          <div className="space-y-5">
            {exam.essays.map((essay) => (
              <div
                key={essay.id}
                className="border-b border-slate-200/80 pb-5 last:border-b-0 last:pb-0"
              >
                <label
                  htmlFor={essay.id}
                  className="mb-2 block text-[15px] font-semibold text-slate-800"
                >
                  {essay.prompt}
                </label>
                <textarea
                  id={essay.id}
                  value={essayAnswers[essay.id] ?? ''}
                  onChange={(e) => {
                    onUpdateEssay(essay.id, e.target.value);
                    if (savedNotice) setSavedNotice(null);
                  }}
                  placeholder="اكتب إجابتك هنا..."
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0A3C7D] focus:outline-none focus:ring-2 focus:ring-[#0A3C7D]/20"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0A3C7D] px-5 py-2 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#082E61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A3C7D] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Save className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>حفظ الإجابات المقالية</span>
            </button>
          </div>

          {savedNotice && (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 flex items-center gap-2.5 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900"
            >
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <span>{savedNotice}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
