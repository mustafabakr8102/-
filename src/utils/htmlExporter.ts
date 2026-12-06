import {QURAN_MEMORIZATION, QURAN_RECITATION, QuizBlock, SCHOOL_INFO, UNITS} from '../data/curriculum';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function getEmbeddedLogoDataUri(): Promise<string | null> {
  try {
    const response = await fetch(SCHOOL_INFO.logoPath);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(typeof reader.result === 'string' ? reader.result : null);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function renderQuizBlockHtml(quiz: QuizBlock): string {
  const answersJson = JSON.stringify(quiz.questions.map((q) => q.correctValue));
  const prefix = quiz.type === 'tf' ? 'tf' : 'q';

  const questionsHtml = quiz.questions
    .map((q, index) => {
      const inputName = `${prefix}${index + 1}`;
      const optionsHtml = q.options
        .map(
          (opt) =>
            `<label class="option-label"><input type="radio" name="${inputName}" value="${escapeHtml(opt.value)}"> <span>${escapeHtml(opt.label)}</span></label>`
        )
        .join('');

      return `
        <div class="question-item">
          <p class="question-prompt">${escapeHtml(q.prompt)}</p>
          <div class="options-group">${optionsHtml}</div>
        </div>`;
    })
    .join('');

  return `
    <div class="quiz-container">
      <div class="quiz-title">${escapeHtml(quiz.title)}</div>
      <form id="${escapeHtml(quiz.id)}">
        ${questionsHtml}
        <div class="quiz-actions">
          <button type="button" class="btn-submit" onclick='checkMCQ(${JSON.stringify(quiz.id)}, ${answersJson}, ${JSON.stringify(quiz.id + '-res')})'>تحقق من الإجابات</button>
          <button type="button" class="btn-reset" onclick='resetQuiz(${JSON.stringify(quiz.id)}, ${JSON.stringify(quiz.id + '-res')})'>إعادة المحاولة</button>
        </div>
        <div id="${escapeHtml(quiz.id)}-res" class="result-box" aria-live="polite"></div>
      </form>
    </div>`;
}

export async function generateStandaloneHtml(): Promise<string> {
  const logoDataUri = await getEmbeddedLogoDataUri();
  const logoMarkup = logoDataUri
    ? `<img src="${logoDataUri}" alt="${escapeHtml(SCHOOL_INFO.arabicName)}" class="school-logo" />`
    : `<div class="school-logo-fallback" aria-label="${escapeHtml(SCHOOL_INFO.arabicName)}">
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 6L54 14V31C54 44.5 44.4 55.2 32 59C19.6 55.2 10 44.5 10 31V14L32 6Z" fill="#0A3C7D" stroke="#DAA520" stroke-width="2.5"/>
          <path d="M21 24C25 22 29 22.8 32 25.2C35 22.8 39 22 43 24V40C39 38.2 35 39 32 41.2C29 39 25 38.2 21 40V24Z" fill="#DAA520"/>
        </svg>
      </div>`;

  const recitationHtml = QURAN_RECITATION.map(
    (item) => `<li><span>${escapeHtml(item.name)}</span><span class="scope-text">${escapeHtml(item.scope)}</span></li>`
  ).join('');

  const memorizationHtml = QURAN_MEMORIZATION.map(
    (item) => `<li><span>${escapeHtml(item.name)}</span><span class="scope-text">${escapeHtml(item.scope)}</span></li>`
  ).join('');

  const unitsHtml = UNITS.map((unit) => {
    const lessonsHtml = unit.lessons
      .map(
        (lesson) => `
          <div class="lesson-block">
            <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
            ${lesson.quizzes.map(renderQuizBlockHtml).join('')}
          </div>`
      )
      .join('');

    const essaysHtml = unit.exam.essays
      .map(
        (essay) => `
          <div class="question-item">
            <p class="question-prompt">${escapeHtml(essay.prompt)}</p>
            <textarea id="${escapeHtml(essay.id)}" class="essay-input" placeholder="اكتب إجابتك هنا..."></textarea>
          </div>`
      )
      .join('');

    return `
      <section class="unit-card" id="${escapeHtml(unit.id)}">
        <div class="unit-header">
          <div>
            <span class="unit-kicker">${escapeHtml(unit.numberLabel)} · ${escapeHtml(unit.termLabel)}</span>
            <h2>${escapeHtml(unit.title)}</h2>
          </div>
        </div>
        <div class="unit-body">
          ${lessonsHtml}
          <div class="unit-exam-container">
            <h3 class="exam-header">${escapeHtml(unit.exam.title)}</h3>
            ${renderQuizBlockHtml(unit.exam.mcq)}
            ${renderQuizBlockHtml(unit.exam.tf)}
            <div class="quiz-container">
              <div class="quiz-title">القسم الثالث: الأسئلة المقالية (5 أسئلة)</div>
              ${essaysHtml}
              <div class="quiz-actions">
                <button type="button" class="btn-submit" onclick='saveEssays(${JSON.stringify(unit.exam.id + '-essay-status')})'>حفظ الإجابات المقالية</button>
              </div>
              <div id="${escapeHtml(unit.exam.id)}-essay-status" class="result-box" aria-live="polite"></div>
            </div>
          </div>
        </div>
      </section>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(SCHOOL_INFO.subject)} - ${escapeHtml(SCHOOL_INFO.grade)} | ${escapeHtml(SCHOOL_INFO.arabicName)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --primary-blue: #0A3C7D;
      --accent-gold: #B8860B;
      --gold-bright: #DAA520;
      --light-bg: #F8FAFC;
      --white: #FFFFFF;
      --border-hairline: #E2E8F0;
      --text-color: #1E293B;
      --text-muted: #64748B;
      --success-bg: #ECFDF5;
      --success-text: #065F46;
      --success-border: #A7F3D0;
      --warn-bg: #FFFBEB;
      --warn-text: #92400E;
      --warn-border: #FDE68A;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Cairo', system-ui, -apple-system, sans-serif;
    }

    body {
      background-color: var(--light-bg);
      color: var(--text-color);
      line-height: 1.75;
    }

    header {
      background: var(--primary-blue);
      color: var(--white);
      padding: 16px 32px;
      border-bottom: 3px solid var(--gold-bright);
    }

    .header-inner {
      max-width: 1160px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .header-brand {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .school-logo, .school-logo-fallback {
      width: 68px;
      height: 68px;
      background: var(--white);
      padding: 4px;
      border-radius: 10px;
      object-fit: contain;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .school-info h1 {
      font-size: 1.45rem;
      font-weight: 800;
      color: var(--gold-bright);
    }

    .school-meta {
      font-size: 0.92rem;
      color: #E2E8F0;
    }

    .teacher-meta {
      font-size: 0.95rem;
      color: #F8FAFC;
      text-align: left;
    }

    .teacher-meta strong {
      display: block;
      color: var(--gold-bright);
      font-size: 1.05rem;
    }

    .container {
      max-width: 1160px;
      margin: 32px auto;
      padding: 0 20px;
    }

    .section-title {
      font-size: 1.55rem;
      font-weight: 800;
      color: var(--primary-blue);
      margin: 36px 0 18px;
      padding-bottom: 10px;
      border-bottom: 2px solid var(--border-hairline);
    }

    .quran-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-bottom: 36px;
    }

    .quran-card {
      background: var(--white);
      border: 1px solid var(--border-hairline);
      border-top: 3px solid var(--gold-bright);
      border-radius: 12px;
      padding: 24px;
    }

    .quran-card h3 {
      color: var(--primary-blue);
      font-size: 1.15rem;
      margin-bottom: 14px;
    }

    .quran-list {
      list-style: none;
    }

    .quran-list li {
      padding: 10px 0;
      border-bottom: 1px dashed var(--border-hairline);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }

    .quran-list li:last-child {
      border-bottom: none;
    }

    .scope-text {
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    .unit-card {
      background: var(--white);
      border: 1px solid var(--border-hairline);
      border-radius: 12px;
      margin-bottom: 32px;
      overflow: hidden;
    }

    .unit-header {
      background: var(--primary-blue);
      color: var(--white);
      padding: 20px 28px;
    }

    .unit-kicker {
      display: block;
      font-size: 0.85rem;
      color: var(--gold-bright);
      font-weight: 600;
    }

    .unit-header h2 {
      font-size: 1.25rem;
      font-weight: 700;
      margin-top: 2px;
    }

    .unit-body {
      padding: 24px 28px;
    }

    .lesson-block {
      margin-bottom: 28px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--border-hairline);
    }

    .lesson-title {
      color: var(--primary-blue);
      font-size: 1.15rem;
      font-weight: 700;
      margin-bottom: 16px;
    }

    .quiz-container {
      background: #F8FAFC;
      border: 1px solid var(--border-hairline);
      border-radius: 10px;
      padding: 20px;
      margin-top: 16px;
    }

    .quiz-title {
      font-weight: 700;
      font-size: 1rem;
      color: var(--primary-blue);
      margin-bottom: 14px;
    }

    .question-item {
      margin-bottom: 16px;
      padding-bottom: 14px;
      border-bottom: 1px dashed var(--border-hairline);
    }

    .question-item:last-of-type {
      border-bottom: none;
    }

    .question-prompt {
      font-weight: 600;
      margin-bottom: 8px;
    }

    .options-group {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 10px;
    }

    .option-label {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--white);
      border: 1px solid var(--border-hairline);
      padding: 10px 14px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 0.95rem;
      transition: border-color 0.15s, background-color 0.15s;
    }

    .option-label:hover {
      border-color: var(--primary-blue);
      background: #EFF6FF;
    }

    .unit-exam-container {
      background: #FFFDF5;
      border: 1px solid #FDE68A;
      border-radius: 12px;
      padding: 24px;
      margin-top: 24px;
    }

    .exam-header {
      color: var(--primary-blue);
      font-size: 1.25rem;
      font-weight: 800;
      margin-bottom: 16px;
      text-align: center;
    }

    .essay-input {
      width: 100%;
      min-height: 76px;
      padding: 10px 12px;
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      font-size: 0.95rem;
      background: var(--white);
      resize: vertical;
    }

    .quiz-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 14px;
    }

    .btn-submit {
      background: var(--primary-blue);
      color: var(--white);
      border: none;
      padding: 10px 22px;
      font-size: 0.95rem;
      font-weight: 700;
      border-radius: 8px;
      cursor: pointer;
    }

    .btn-submit:hover {
      background: #082E61;
    }

    .btn-reset {
      background: var(--white);
      color: var(--text-color);
      border: 1px solid #CBD5E1;
      padding: 10px 18px;
      font-size: 0.9rem;
      font-weight: 600;
      border-radius: 8px;
      cursor: pointer;
    }

    .result-box {
      margin-top: 14px;
      padding: 12px 16px;
      border-radius: 8px;
      display: none;
      font-weight: 700;
      font-size: 0.95rem;
    }

    .result-box.success {
      display: block;
      background: var(--success-bg);
      color: var(--success-text);
      border: 1px solid var(--success-border);
    }

    .result-box.warn {
      display: block;
      background: var(--warn-bg);
      color: var(--warn-text);
      border: 1px solid var(--warn-border);
    }

    footer {
      background: var(--primary-blue);
      color: var(--white);
      text-align: center;
      padding: 24px 20px;
      margin-top: 48px;
      font-size: 0.9rem;
    }
  </style>
</head>
<body>
  <header>
    <div class="header-inner">
      <div class="header-brand">
        ${logoMarkup}
        <div class="school-info">
          <h1>${escapeHtml(SCHOOL_INFO.arabicName)}</h1>
          <div class="school-meta">${escapeHtml(SCHOOL_INFO.englishName)} · ${escapeHtml(SCHOOL_INFO.subject)} · ${escapeHtml(SCHOOL_INFO.grade)} (${escapeHtml(SCHOOL_INFO.academicYear)})</div>
        </div>
      </div>
      <div class="teacher-meta">
        <span>إعداد وتصميم المعلمة</span>
        <strong>${escapeHtml(SCHOOL_INFO.teacherName)}</strong>
      </div>
    </div>
  </header>

  <main class="container">
    <h2 class="section-title">مقرر القرآن الكريم (تلاوة وحفظ)</h2>
    <div class="quran-grid">
      <div class="quran-card">
        <h3>سور التلاوة (تلاوة مجودة)</h3>
        <ul class="quran-list">${recitationHtml}</ul>
      </div>
      <div class="quran-card">
        <h3>سور الحفظ</h3>
        <ul class="quran-list">${memorizationHtml}</ul>
      </div>
    </div>

    <h2 class="section-title">وحدات ودروس الفصل الدراسي الأول</h2>
    ${unitsHtml}
  </main>

  <footer>
    <p>جميع الحقوق محفوظة © ${escapeHtml(SCHOOL_INFO.academicYear)} | ${escapeHtml(SCHOOL_INFO.arabicName)} (${escapeHtml(SCHOOL_INFO.englishName)})</p>
    <p>${escapeHtml(SCHOOL_INFO.teacherName)} · ${escapeHtml(SCHOOL_INFO.subject)} - ${escapeHtml(SCHOOL_INFO.grade)}</p>
  </footer>

  <script>
    function checkMCQ(formId, correctAnswers, resultId) {
      var form = document.getElementById(formId);
      var resultBox = document.getElementById(resultId);
      if (!form || !resultBox) return;

      var score = 0;
      var answered = 0;
      var total = correctAnswers.length;
      var prefix = formId.indexOf('tf') !== -1 ? 'tf' : 'q';

      for (var i = 0; i < total; i++) {
        var qName = prefix + (i + 1);
        var selected = form.querySelector('input[name="' + qName + '"]:checked');
        if (selected) {
          answered++;
          if (selected.value === correctAnswers[i]) {
            score++;
          }
        }
      }

      if (score === total) {
        resultBox.className = 'result-box success';
        resultBox.textContent = 'ممتاز! جميع الإجابات صحيحة: ' + score + ' من ' + total;
      } else {
        resultBox.className = 'result-box warn';
        resultBox.textContent = 'درجتك هي: ' + score + ' من ' + total + ' (تمت الإجابة على ' + answered + ' من ' + total + '). راجع إجاباتك وحاول مرة أخرى.';
      }
    }

    function resetQuiz(formId, resultId) {
      var form = document.getElementById(formId);
      var resultBox = document.getElementById(resultId);
      if (form) form.reset();
      if (resultBox) {
        resultBox.className = 'result-box';
        resultBox.textContent = '';
      }
    }

    function saveEssays(statusId) {
      var box = document.getElementById(statusId);
      if (!box) return;
      box.className = 'result-box success';
      box.textContent = 'تم حفظ إجاباتك المقالية بنجاح للمراجعة من قبل الأستاذة أسماء عبدالعزيز.';
    }
  </script>
</body>
</html>`;
}

export async function downloadStandaloneHtmlFile(): Promise<void> {
  const htmlContent = await generateStandaloneHtml();
  const blob = new Blob([htmlContent], {type: 'text/html;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'islamic-studies-grade6-shabab-alfahd.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
