import {CheckCircle2, RotateCcw, AlertCircle} from 'lucide-react';
import {QuizBlock} from '../data/curriculum';

export interface QuizState {
  answers: Record<string, string>;
  checked: boolean;
}

interface QuizSectionProps {
  quiz: QuizBlock;
  state: QuizState;
  onSelectAnswer: (quizId: string, questionId: string, value: string) => void;
  onCheck: (quizId: string) => void;
  onReset: (quizId: string) => void;
  variant?: 'lesson' | 'exam';
}

export function QuizSection({
  quiz,
  state,
  onSelectAnswer,
  onCheck,
  onReset,
  variant = 'lesson',
}: QuizSectionProps) {
  const total = quiz.questions.length;
  const answeredCount = quiz.questions.filter((q) => Boolean(state.answers[q.id])).length;
  const score = quiz.questions.reduce(
    (acc, q) => (state.answers[q.id] === q.correctValue ? acc + 1 : acc),
    0
  );
  const isPerfect = state.checked && score === total;

  return (
    <div
      className={`rounded-xl border p-6 ${
        variant === 'exam'
          ? 'border-amber-200/80 bg-white'
          : 'border-slate-200 bg-slate-50/70'
      }`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <h4 className="text-base font-bold text-[#0A3C7D]">{quiz.title}</h4>
        <span className="text-xs font-semibold text-slate-500 tabular-nums">
          تمت الإجابة: {answeredCount} / {total}
        </span>
      </div>

      <div className="space-y-6">
        {quiz.questions.map((question) => {
          const selectedValue = state.answers[question.id];
          const isQuestionCorrect =
            state.checked && selectedValue === question.correctValue;
          const isQuestionWrong =
            state.checked && selectedValue !== question.correctValue;

          return (
            <fieldset
              key={question.id}
              className="border-b border-slate-200/80 pb-5 last:border-b-0 last:pb-0"
            >
              <legend className="mb-3 flex flex-wrap items-center justify-between gap-2 w-full text-[15px] font-semibold text-slate-800 leading-relaxed">
                <span>{question.prompt}</span>
                {state.checked && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      isQuestionCorrect ? 'text-emerald-700' : 'text-amber-800'
                    }`}
                  >
                    {isQuestionCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>إجابة صحيحة</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {selectedValue ? 'تحتاج مراجعة' : 'لم يتم الاختيار'}
                        </span>
                      </>
                    )}
                  </span>
                )}
              </legend>

              <div
                className={`grid gap-2.5 ${
                  quiz.type === 'tf'
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 md:grid-cols-3'
                }`}
              >
                {question.options.map((option) => {
                  const isSelected = selectedValue === option.value;
                  const showCorrectHighlight =
                    state.checked && option.value === question.correctValue;
                  const showWrongHighlight =
                    state.checked && isSelected && option.value !== question.correctValue;

                  let optionStyle =
                    'border-slate-200 bg-white text-slate-700 hover:border-[#0A3C7D]/50 hover:bg-slate-50';

                  if (showCorrectHighlight) {
                    optionStyle =
                      'border-emerald-500 bg-emerald-50/80 text-emerald-950 font-semibold';
                  } else if (showWrongHighlight) {
                    optionStyle =
                      'border-rose-400 bg-rose-50/80 text-rose-950';
                  } else if (isSelected) {
                    optionStyle =
                      'border-[#0A3C7D] bg-[#0A3C7D]/[0.06] text-[#0A3C7D] font-semibold';
                  }

                  return (
                    <label
                      key={option.value}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-sm transition-colors duration-150 focus-within:ring-2 focus-within:ring-[#0A3C7D]/30 ${optionStyle}`}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={option.value}
                        checked={isSelected}
                        onChange={() => onSelectAnswer(quiz.id, question.id, option.value)}
                        className="h-4 w-4 shrink-0 accent-[#0A3C7D]"
                      />
                      <span className="leading-snug">{option.label}</span>
                    </label>
                  );
                })}
              </div>

              {isQuestionWrong && (
                <p className="mt-2.5 text-xs font-semibold text-emerald-800">
                  الإجابة الصحيحة:{' '}
                  {question.options.find((o) => o.value === question.correctValue)?.label}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onCheck(quiz.id)}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0A3C7D] px-5 py-2 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#082E61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A3C7D] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>تحقق من الإجابات</span>
        </button>

        {(answeredCount > 0 || state.checked) && (
          <button
            type="button"
            onClick={() => onReset(quiz.id)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>إعادة المحاولة</span>
          </button>
        )}
      </div>

      {state.checked && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-4 flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-bold ${
            isPerfect
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-amber-300 bg-amber-50 text-amber-900'
          }`}
        >
          {isPerfect ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          )}
          <span className="tabular-nums">
            {isPerfect
              ? `ممتاز! حصلت على الدرجة الكاملة: ${score} من ${total}`
              : `درجتك هي: ${score} من ${total}. يمكنك مراجعة الإجابات المحددة والمحاولة مرة أخرى.`}
          </span>
        </div>
      )}
    </div>
  );
}
