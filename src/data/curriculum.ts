import {FIQH_BRANCH} from './fiqh';
import {HADITH_BRANCH} from './hadith';
import {TAWHEED_BRANCH} from './tawheed';
import {BranchData, QuizBlock, QuranSurah, TajweedTopic} from './types';

export * from './types';

export const SCHOOL_INFO = {
  arabicName: 'مدارس شباب الفهد العالمية',
  englishName: 'Shabab Alfahd International School',
  subject: 'مادة الدراسات الإسلامية والقرآن الكريم',
  grade: 'الصف السادس الابتدائي',
  term: 'الفصل الدراسي الأول · المنهج السعودي',
  academicYear: '2026 - 2027',
  teacherName: 'الأستاذة: أسماء عبدالعزيز',
  logoPath: '/assets/aistudio/73528585_2029864927116540_8017706594391293952_n_5772251f.webp',
};

export const QURAN_RECITATION: QuranSurah[] = [
  {name: 'سورة ص', scope: 'تلاوة مجودة (كاملة)'},
  {name: 'سورة الصافات', scope: 'تلاوة مجودة (كاملة)'},
  {name: 'سورة يس', scope: 'تلاوة مجودة (كاملة)'},
  {name: 'سورة فاطر', scope: 'تلاوة مجودة (كاملة)'},
];

export const QURAN_MEMORIZATION: QuranSurah[] = [
  {name: 'سورة القلم', scope: 'حفظ كامل (الآيات 1 - 52)'},
];

export const TAJWEED_TOPICS: TajweedTopic[] = [
  {
    title: 'فضل تلاوة القرآن وحفظه',
    summary: 'الماهر بالقرآن مع السفرة الكرام البررة، ولكل حرف حسنة والحسنة بعشر أمثالها.',
  },
  {
    title: 'المد الطبيعي (الأصلي)',
    summary: 'حروفه الألف الساكنة المفتوح ما قبلها، والواو الساكنة المضموم ما قبلها، والياء الساكنة المكسور ما قبلها، ومقداره حركتان.',
  },
  {
    title: 'المد المتصل والمد المنفصل',
    summary: 'المتصل: أن يأتي حرف المد والهمزة في كلمة واحدة (يمد 4 أو 5 حركات). المنفصل: حرف المد آخر كلمة والهمزة أول التالية.',
  },
  {
    title: 'المد العارض للسكون والمد اللازم',
    summary: 'العارض للسكون: يمد 2 أو 4 أو 6 حركات عند الوقف. المد اللازم: أن يأتي بعد حرف المد سكون أصلي (يمد 6 حركات لزوماً).',
  },
];

export const TAJWEED_QUIZ: QuizBlock = {
  id: 'quran-tajweed-quiz',
  title: 'تدريب مقرر القرآن الكريم والتجويد (أحكام المدود)',
  type: 'mcq',
  questions: [
    {
      id: 'tj-1',
      prompt: '1. مقدار المد الطبيعي (الأصلي) هو:',
      options: [
        {value: 'a', label: 'حركتان'},
        {value: 'b', label: '4 حركات'},
        {value: 'c', label: '6 حركات'},
      ],
      correctValue: 'a',
    },
    {
      id: 'tj-2',
      prompt: '2. إذا اجتمع حرف المد والهمزة في كلمة واحدة مثل «جَاءَ» أو «السَّمَاءِ» يسمى:',
      options: [
        {value: 'a', label: 'المد الواجب المتصل'},
        {value: 'b', label: 'المد الجائز المنفصل'},
        {value: 'c', label: 'المد الطبيعي'},
      ],
      correctValue: 'a',
    },
    {
      id: 'tj-3',
      prompt: '3. إذا جاء حرف المد في نهاية كلمة والهمزة في بداية الكلمة التالية مثل «يَا أَيُّهَا» يسمى:',
      options: [
        {value: 'a', label: 'المد الجائز المنفصل'},
        {value: 'b', label: 'المد المتصل'},
        {value: 'c', label: 'المد اللازم'},
      ],
      correctValue: 'a',
    },
    {
      id: 'tj-4',
      prompt: '4. يمد المد اللازم (الكلمي والحرفي) بمقدار:',
      options: [
        {value: 'a', label: '6 حركات لزوماً'},
        {value: 'b', label: 'حركتين فقط'},
        {value: 'c', label: '3 حركات'},
      ],
      correctValue: 'a',
    },
  ],
};

export const BRANCHES: BranchData[] = [TAWHEED_BRANCH, HADITH_BRANCH, FIQH_BRANCH];
