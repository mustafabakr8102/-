export interface QuranSurah {
  name: string;
  scope: string;
}

export interface QuizOption {
  value: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctValue: string;
}

export interface QuizBlock {
  id: string;
  title: string;
  type: 'mcq' | 'tf';
  questions: QuizQuestion[];
}

export interface EssayQuestion {
  id: string;
  prompt: string;
}

export interface LessonData {
  id: string;
  title: string;
  quizzes: QuizBlock[];
}

export interface UnitExamData {
  id: string;
  title: string;
  mcq: QuizBlock;
  tf: QuizBlock;
  essays: EssayQuestion[];
}

export interface UnitData {
  id: string;
  numberLabel: string;
  title: string;
  termLabel: string;
  lessons: LessonData[];
  exam: UnitExamData;
}

export const SCHOOL_INFO = {
  arabicName: 'مدارس شباب الفهد العالمية',
  englishName: 'Shabab Alfahd International School',
  subject: 'مادة الدراسات الإسلامية',
  grade: 'الصف السادس الابتدائي',
  academicYear: '2026 - 2027',
  teacherName: 'الأستاذة: أسماء عبدالعزيز',
  logoPath: '/src/assets/images/school_emblem_logo_1796583744882.jpg',
};

export const QURAN_RECITATION: QuranSurah[] = [
  {name: 'سورة ص', scope: 'كاملة'},
  {name: 'سورة الصافات', scope: 'كاملة'},
  {name: 'سورة يس', scope: 'كاملة'},
  {name: 'سورة فاطر', scope: 'الآيات 1 - 30'},
];

export const QURAN_MEMORIZATION: QuranSurah[] = [
  {name: 'سورة القلم', scope: 'كاملة - الآيات 1 إلى 52'},
  {name: 'سورة الملك', scope: 'مراجعة وتثبيت'},
];

const tfOptions: QuizOption[] = [
  {value: 'true', label: 'صح (✓)'},
  {value: 'false', label: 'خطأ (✗)'},
];

export const UNITS: UnitData[] = [
  {
    id: 'unit-1',
    numberLabel: 'الوحدة الأولى',
    title: 'العقيدة والتوحيد (الإيمان وأركانه)',
    termLabel: 'الفصل الدراسي الأول',
    lessons: [
      {
        id: 'u1l1',
        title: 'الدرس الأول: الإيمان (تعريفه، أركانه، وشعبه)',
        quizzes: [
          {
            id: 'u1l1-mcq',
            title: 'التدريب الأول: اختر الإجابة الصحيحة (6 فقرات)',
            type: 'mcq',
            questions: [
              {
                id: 'u1l1-mcq-1',
                prompt: '1. الإيمان في اللغة يعني:',
                options: [
                  {value: 'a', label: 'التصديق والإقرار'},
                  {value: 'b', label: 'الخوف والرجاء'},
                  {value: 'c', label: 'العمل فقط'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u1l1-mcq-2',
                prompt: '2. أركان الإيمان عددها:',
                options: [
                  {value: 'a', label: '5 أركان'},
                  {value: 'b', label: '6 أركان'},
                  {value: 'c', label: '7 أركان'},
                ],
                correctValue: 'b',
              },
              {
                id: 'u1l1-mcq-3',
                prompt: '3. الإيمان يزيد بـ ..... وينقص بـ .....:',
                options: [
                  {value: 'a', label: 'الطاعة / المعصية'},
                  {value: 'b', label: 'العلم / الجهل'},
                  {value: 'c', label: 'المال / الفقر'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u1l1-mcq-4',
                prompt: '4. أعلى شعب الإيمان هي قول:',
                options: [
                  {value: 'a', label: 'سبحان الله'},
                  {value: 'b', label: 'لا إله إلا الله'},
                  {value: 'c', label: 'الحمد لله'},
                ],
                correctValue: 'b',
              },
              {
                id: 'u1l1-mcq-5',
                prompt: '5. أدنى شعب الإيمان هي:',
                options: [
                  {value: 'a', label: 'إماطة الأذى عن الطريق'},
                  {value: 'b', label: 'الحياء'},
                  {value: 'c', label: 'الصدقة'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u1l1-mcq-6',
                prompt: '6. الحياء شعبة من شعب:',
                options: [
                  {value: 'a', label: 'الإحسان'},
                  {value: 'b', label: 'الإيمان'},
                  {value: 'c', label: 'الإسلام'},
                ],
                correctValue: 'b',
              },
            ],
          },
          {
            id: 'u1l1-tf',
            title: 'التدريب الثاني: ضع علامة (✓) أو (✗) (6 فقرات)',
            type: 'tf',
            questions: [
              {
                id: 'u1l1-tf-1',
                prompt: '1. الإيمان يكون بالقلب واللسان والجوارح.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u1l1-tf-2',
                prompt: '2. لا يتأثر الإيمان بفعل المعاصي والذنوب.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u1l1-tf-3',
                prompt: '3. الإيمان بالملائكة هو الركن الثاني من أركان الإيمان.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u1l1-tf-4',
                prompt: '4. الأعمال الصالحة ليست من مسمى الإيمان.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u1l1-tf-5',
                prompt: '5. الحياء من الأعمال القلبية الدالة على الإيمان.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u1l1-tf-6',
                prompt: '6. شعب الإيمان بضع وسبعون شعبة.',
                options: tfOptions,
                correctValue: 'true',
              },
            ],
          },
        ],
      },
      {
        id: 'u1l2',
        title: 'الدرس الثاني: نواقض الإيمان ومنقصاته',
        quizzes: [
          {
            id: 'u1l2-mcq',
            title: 'التدريب الأول: اختر الإجابة الصحيحة (6 فقرات)',
            type: 'mcq',
            questions: [
              {
                id: 'u1l2-mcq-1',
                prompt: '1. ما يخرج من ملة الإسلام بالكلية يسمى:',
                options: [
                  {value: 'a', label: 'نواقض الإيمان'},
                  {value: 'b', label: 'منقصات الإيمان'},
                  {value: 'c', label: 'مكروهات الإيمان'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u1l2-mcq-2',
                prompt: '2. من أمثلة الشرك الأكبر الذي ينقض الإيمان:',
                options: [
                  {value: 'a', label: 'دعاء غير الله'},
                  {value: 'b', label: 'يسير الرياء'},
                  {value: 'c', label: 'الحلف بغير الله بدون تعظيم'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u1l2-mcq-3',
                prompt: '3. منقصات الإيمان هي الأمور التي:',
                options: [
                  {value: 'a', label: 'تخرج من الملة'},
                  {value: 'b', label: 'تضعف الإيمان ولا تخرج من الملة'},
                  {value: 'c', label: 'لا تبطل الصلاة'},
                ],
                correctValue: 'b',
              },
              {
                id: 'u1l2-mcq-4',
                prompt: '4. الشرك الأصغر يعتبر من:',
                options: [
                  {value: 'a', label: 'نواقض الإيمان'},
                  {value: 'b', label: 'منقصات الإيمان الواجب'},
                  {value: 'c', label: 'مباحات الشريعة'},
                ],
                correctValue: 'b',
              },
              {
                id: 'u1l2-mcq-5',
                prompt: '5. الاستهانة والمصاحبة لأهل البدع بدون إنكار تعد من:',
                options: [
                  {value: 'a', label: 'منقصات الإيمان'},
                  {value: 'b', label: 'أركان الإسلام'},
                  {value: 'c', label: 'واجبات الصلاة'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u1l2-mcq-6',
                prompt: '6. السحر يعد من:',
                options: [
                  {value: 'a', label: 'نواقض الإيمان والشرك الأكبر'},
                  {value: 'b', label: 'منقصات الإيمان فقط'},
                  {value: 'c', label: 'الأمور المباحة'},
                ],
                correctValue: 'a',
              },
            ],
          },
          {
            id: 'u1l2-tf',
            title: 'التدريب الثاني: ضع علامة (✓) أو (✗) (6 فقرات)',
            type: 'tf',
            questions: [
              {
                id: 'u1l2-tf-1',
                prompt: '1. الكفر الأكبر يخرج صاحبه من الإسلام بالكلية.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u1l2-tf-2',
                prompt: '2. البدع غير المكفرة تسمى من نواقض الإيمان.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u1l2-tf-3',
                prompt: '3. المعاصي والذنوب تنقص كمال الإيمان الواجب.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u1l2-tf-4',
                prompt: '4. النفاق الاعتقادي ينقض الإيمان بالكلية.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u1l2-tf-5',
                prompt: '5. الحلف بغير الله كقول (والنبي) يخرج من الملة مباشرة دون تفصيل.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u1l2-tf-6',
                prompt: '6. الواجب على المسلم الحذر من نواقض الإيمان ومنقصاته.',
                options: tfOptions,
                correctValue: 'true',
              },
            ],
          },
        ],
      },
    ],
    exam: {
      id: 'u1-exam',
      title: 'اختبار الوحدة الأولى الشامل (العقيدة والتوحيد)',
      mcq: {
        id: 'u1-ex-mcq',
        title: 'القسم الأول: اختيار من متعدد (5 أسئلة)',
        type: 'mcq',
        questions: [
          {
            id: 'u1-ex-mcq-1',
            prompt: '1. الإيمان يتركب من:',
            options: [
              {value: 'a', label: 'قول باللسان واعتقاد بالقلب وعمل بالجوارح'},
              {value: 'b', label: 'قول باللسان فقط'},
              {value: 'c', label: 'نية بالقلب دون عمل'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u1-ex-mcq-2',
            prompt: '2. حكم الإيمان بالقدر خيره وشره:',
            options: [
              {value: 'a', label: 'واجب وهو ركن من أركان الإيمان'},
              {value: 'b', label: 'مستحب'},
              {value: 'c', label: 'سنة مؤكدة'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u1-ex-mcq-3',
            prompt: '3. الفرق بين الناقض والمنقص في الإيمان أن الناقض:',
            options: [
              {value: 'a', label: 'يخرج صاحبه من الإسلام'},
              {value: 'b', label: 'ينقص ثواب الطاعة فقط'},
              {value: 'c', label: 'لا يبطل الإيمان'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u1-ex-mcq-4',
            prompt: '4. الشرك الأصغر ينقص الإيمان ولكنه:',
            options: [
              {value: 'a', label: 'لا يخرج من الملة'},
              {value: 'b', label: 'يخلد صاحبه في النار'},
              {value: 'c', label: 'يبيح الدم والمال'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u1-ex-mcq-5',
            prompt: '5. الذنوب والمعاصي تعد من:',
            options: [
              {value: 'a', label: 'منقصات الإيمان'},
              {value: 'b', label: 'نواقض الإسلام'},
              {value: 'c', label: 'مبطلات الطهارة'},
            ],
            correctValue: 'a',
          },
        ],
      },
      tf: {
        id: 'u1-ex-tf',
        title: 'القسم الثاني: صح أم خطأ (5 أسئلة)',
        type: 'tf',
        questions: [
          {
            id: 'u1-ex-tf-1',
            prompt: '1. السحر يعتبر من نواقض الإيمان المسقطة للملة.',
            options: tfOptions,
            correctValue: 'true',
          },
          {
            id: 'u1-ex-tf-2',
            prompt: '2. لا تزيد طاعة الله في مستوى إيمان العبد.',
            options: tfOptions,
            correctValue: 'false',
          },
          {
            id: 'u1-ex-tf-3',
            prompt: '3. الرياء اليسير يعتبر من الشرك الأصغر ومنقصات الإيمان.',
            options: tfOptions,
            correctValue: 'true',
          },
          {
            id: 'u1-ex-tf-4',
            prompt: '4. الإيمان بالكتب والرسل غير شرط لصحة الإيمان.',
            options: tfOptions,
            correctValue: 'false',
          },
          {
            id: 'u1-ex-tf-5',
            prompt: '5. إماطة الأذى عن الطريق من شعب الإيمان العملية.',
            options: tfOptions,
            correctValue: 'true',
          },
        ],
      },
      essays: [
        {
          id: 'u1-essay-1',
          prompt: '1. عرّف الإيمان شرعاً واذكر دليلاً على زيادته ونقصانه؟',
        },
        {
          id: 'u1-essay-2',
          prompt: '2. اذكر أركان الإيمان الستة بالترتيب؟',
        },
        {
          id: 'u1-essay-3',
          prompt: '3. ما الفرق الجوهري بين نواقض الإيمان ومنقصاته؟',
        },
        {
          id: 'u1-essay-4',
          prompt: '4. اذكر مثالين على نواقض الإيمان ومثالين على منقصاته؟',
        },
        {
          id: 'u1-essay-5',
          prompt: '5. بيّن كيف يحافظ المسلم على إيمانه ويحميه من الزوال؟',
        },
      ],
    },
  },
  {
    id: 'unit-2',
    numberLabel: 'الوحدة الثانية',
    title: 'الحديث والسيرة النبوية (حقوق النبي ﷺ وآله وحقوق الصحابة)',
    termLabel: 'الفصل الدراسي الأول',
    lessons: [
      {
        id: 'u2l1',
        title: 'الدرس الأول: حقوق النبي ﷺ والصلاة عليه',
        quizzes: [
          {
            id: 'u2l1-mcq',
            title: 'التدريب الأول: اختر الإجابة الصحيحة (6 فقرات)',
            type: 'mcq',
            questions: [
              {
                id: 'u2l1-mcq-1',
                prompt: '1. أعظم حقوق النبي ﷺ على أمته هو:',
                options: [
                  {value: 'a', label: 'الإيمان به وتصديقه وطاعته'},
                  {value: 'b', label: 'زيارة مدينته'},
                  {value: 'c', label: 'مدحه بالشعر'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l1-mcq-2',
                prompt: '2. حكم الصلاة على النبي ﷺ عند ذكر اسمه:',
                options: [
                  {value: 'a', label: 'سنة مؤكدة / واجبة عند جمع من العلماء'},
                  {value: 'b', label: 'مباحة'},
                  {value: 'c', label: 'غير مشروعة'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l1-mcq-3',
                prompt: '3. من صلى على النبي ﷺ صلاة واحدة صلى الله عليه بها:',
                options: [
                  {value: 'a', label: 'عشراً'},
                  {value: 'b', label: 'خَمساً'},
                  {value: 'c', label: 'سبعين'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l1-mcq-4',
                prompt: '4. من صور محبة النبي ﷺ:',
                options: [
                  {value: 'a', label: 'تقديم قوله على قول كل أحد واتباع سنته'},
                  {value: 'b', label: 'الغلو فيه والإطراء الزائد'},
                  {value: 'c', label: 'ترك سنته'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l1-mcq-5',
                prompt: '5. البخيل الحقيقي كما وصفه النبي ﷺ هو من:',
                options: [
                  {value: 'a', label: 'ذُكر عنده النبي ولم يصلِّ عليه'},
                  {value: 'b', label: 'لم يتصدق بالمال'},
                  {value: 'c', label: 'لم يبنِ مسجداً'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l1-mcq-6',
                prompt: '6. أفضل الأيام للصلاة على النبي ﷺ هو يوم:',
                options: [
                  {value: 'a', label: 'الجمعة'},
                  {value: 'b', label: 'الاثنين'},
                  {value: 'c', label: 'عرفة'},
                ],
                correctValue: 'a',
              },
            ],
          },
          {
            id: 'u2l1-tf',
            title: 'التدريب الثاني: ضع علامة (✓) أو (✗) (6 فقرات)',
            type: 'tf',
            questions: [
              {
                id: 'u2l1-tf-1',
                prompt: '1. تجب محبة النبي ﷺ أكثر من النفس والوالد والولد.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u2l1-tf-2',
                prompt: '2. طاعة النبي ﷺ هي طاعة لله عز وجل.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u2l1-tf-3',
                prompt: '3. يجوز الغلو في النبي ﷺ وإعطاؤه شيئاً من صفات الربوبية.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u2l1-tf-4',
                prompt: '4. الصلاة على النبي ترفع الدرجات وتحط الخطيئات.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u2l1-tf-5',
                prompt: '5. النصح للنبي يكون بالذب عن سنته والدفاع عنها.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u2l1-tf-6',
                prompt: '6. ترك الاقتداء بالنبي لا يؤثر على كمال محبته.',
                options: tfOptions,
                correctValue: 'false',
              },
            ],
          },
        ],
      },
      {
        id: 'u2l2',
        title: 'الدرس الثاني: حقوق آل بيت النبي ﷺ والصحابة رضوان الله عليهم',
        quizzes: [
          {
            id: 'u2l2-mcq',
            title: 'التدريب الأول: اختر الإجابة الصحيحة (6 فقرات)',
            type: 'mcq',
            questions: [
              {
                id: 'u2l2-mcq-1',
                prompt: '1. المراد بآل بيت النبي ﷺ هم:',
                options: [
                  {value: 'a', label: 'أزواجه وذريته وبنو هاشم وبنو المطلب من المؤمنين'},
                  {value: 'b', label: 'أهل المدينة فقط'},
                  {value: 'c', label: 'جميع الصحابة'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l2-mcq-2',
                prompt: '2. الواجب تجاه الصحابة رضوان الله عليهم هو:',
                options: [
                  {value: 'a', label: 'محبتهم والترضّي عنهم والدفاع عنهم'},
                  {value: 'b', label: 'التفضيل بينهم بالمفاهيم الحديثة'},
                  {value: 'c', label: 'عدم الحديث عنهم'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l2-mcq-3',
                prompt: '3. أفضل الصحابة رضي الله عنهم على الإطلاق هو:',
                options: [
                  {value: 'a', label: 'أبو بكر الصديق'},
                  {value: 'b', label: 'عمر بن الخطاب'},
                  {value: 'c', label: 'عثمان بن عفان'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l2-mcq-4',
                prompt: '4. أمهات المؤمنين هن:',
                options: [
                  {value: 'a', label: 'زوجات النبي ﷺ'},
                  {value: 'b', label: 'بنات النبي ﷺ'},
                  {value: 'c', label: 'أخوات النبي ﷺ'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l2-mcq-5',
                prompt: '5. حكم سب أحد من صحابة رسول الله ﷺ:',
                options: [
                  {value: 'a', label: 'محرم ومن كبائر الذنوب'},
                  {value: 'b', label: 'مكروه'},
                  {value: 'c', label: 'جائز عند الخلاف'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u2l2-mcq-6',
                prompt: '6. الصحابي هو من لقي النبي ﷺ مؤمناً به ومات على:',
                options: [
                  {value: 'a', label: 'الإسلام'},
                  {value: 'b', label: 'الهجرة'},
                  {value: 'c', label: 'الجهاد'},
                ],
                correctValue: 'a',
              },
            ],
          },
          {
            id: 'u2l2-tf',
            title: 'التدريب الثاني: ضع علامة (✓) أو (✗) (6 فقرات)',
            type: 'tf',
            questions: [
              {
                id: 'u2l2-tf-1',
                prompt: '1. محبة آل بيت النبي تجتمع مع محبة صحابته دون تفريق.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u2l2-tf-2',
                prompt: '2. خديجة بنت خويلد وعائشة بنت أبي بكر من أمهات المؤمنين.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u2l2-tf-3',
                prompt: '3. العشرة المبشرون بالجنة هم أفضل الصحابة.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u2l2-tf-4',
                prompt: '4. يجوز الخوض فيما وقع بين الصحابة من خلاف واجتهادات.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u2l2-tf-5',
                prompt: '5. أوصى النبي ﷺ بأهل بيته خيراً.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u2l2-tf-6',
                prompt: '6. الخلفاء الراشدون هم: أبو بكر وعمر وعثمان وعلي رضي الله عنهم.',
                options: tfOptions,
                correctValue: 'true',
              },
            ],
          },
        ],
      },
    ],
    exam: {
      id: 'u2-exam',
      title: 'اختبار الوحدة الثانية الشامل (الحديث والسيرة النبوية)',
      mcq: {
        id: 'u2-ex-mcq',
        title: 'القسم الأول: اختيار من متعدد (5 أسئلة)',
        type: 'mcq',
        questions: [
          {
            id: 'u2-ex-mcq-1',
            prompt: '1. النصح لرسول الله ﷺ يكون بـ:',
            options: [
              {value: 'a', label: 'الإيمان به ونشر سنته والاقتداء به'},
              {value: 'b', label: 'الاقتصار على قراءة سيرته فقط'},
              {value: 'c', label: 'ترك أوامره'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u2-ex-mcq-2',
            prompt: '2. ترتيب الخلفاء الراشدين في الفضل هو:',
            options: [
              {value: 'a', label: 'أبو بكر، عمر، عثمان، علي'},
              {value: 'b', label: 'علي، عثمان، عمر، أبو بكر'},
              {value: 'c', label: 'عمر، أبو بكر، علي، عثمان'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u2-ex-mcq-3',
            prompt: '3. الصيغة الإبراهيمية في الصلاة على النبي تكون في:',
            options: [
              {value: 'a', label: 'التشهد الأخير في الصلاة'},
              {value: 'b', label: 'السجود'},
              {value: 'c', label: 'تكبيرة الإحرام'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u2-ex-mcq-4',
            prompt: '4. قال النبي ﷺ: «لا تسبوا ..... فلو أن أحدكم أنفق مثل أُحد ذهباً ما بلغ مُدّ أحدهم ولا نصيفه»:',
            options: [
              {value: 'a', label: 'أصحابي'},
              {value: 'b', label: 'جيراني'},
              {value: 'c', label: 'أقراني'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u2-ex-mcq-5',
            prompt: '5. مودة آل البيت تعني:',
            options: [
              {value: 'a', label: 'محبتهم وإكرامهم لرابطتهم بالنبي ﷺ'},
              {value: 'b', label: 'عبادتهم مع الله'},
              {value: 'c', label: 'تقديمهم على الأنبياء'},
            ],
            correctValue: 'a',
          },
        ],
      },
      tf: {
        id: 'u2-ex-tf',
        title: 'القسم الثاني: صح أم خطأ (5 أسئلة)',
        type: 'tf',
        questions: [
          {
            id: 'u2-ex-tf-1',
            prompt: '1. الصحابة هم الذين نقلوا لنا الدين والقرآن والسنة.',
            options: tfOptions,
            correctValue: 'true',
          },
          {
            id: 'u2-ex-tf-2',
            prompt: '2. من حق النبي علينا تقديم محبته على جميع المخلوقين.',
            options: tfOptions,
            correctValue: 'true',
          },
          {
            id: 'u2-ex-tf-3',
            prompt: '3. يجوز إطلاق وصف "أم المؤمنين" على غير أزواج النبي.',
            options: tfOptions,
            correctValue: 'false',
          },
          {
            id: 'u2-ex-tf-4',
            prompt: '4. الصلاة على النبي تذهب الأوهام وتفرج الهموم.',
            options: tfOptions,
            correctValue: 'true',
          },
          {
            id: 'u2-ex-tf-5',
            prompt: '5. أهل السنة والجماعة يحبون آل البيت ويكرهون الصحابة.',
            options: tfOptions,
            correctValue: 'false',
          },
        ],
      },
      essays: [
        {
          id: 'u2-essay-1',
          prompt: '1. اذكر أربعة من حقوق النبي ﷺ على أمته؟',
        },
        {
          id: 'u2-essay-2',
          prompt: '2. ما فضل الصلاة على النبي ﷺ كما ورد في الأحاديث الشريفة؟',
        },
        {
          id: 'u2-essay-3',
          prompt: '3. من هم آل بيت النبي ﷺ وما حقوقهم علينا؟',
        },
        {
          id: 'u2-essay-4',
          prompt: '4. بيّن الموقف الواجب للمسلم تجاه ما حدث بين الصحابة من خلاف؟',
        },
        {
          id: 'u2-essay-5',
          prompt: '5. اكتب حديثاً نبوياً نهى فيه النبي ﷺ عن سب أصحابه؟',
        },
      ],
    },
  },
  {
    id: 'unit-3',
    numberLabel: 'الوحدة الثالثة',
    title: 'الفقه والسلوك (صلاة الكسوف والرخاء والشدة)',
    termLabel: 'الفصل الدراسي الأول',
    lessons: [
      {
        id: 'u3l1',
        title: 'الدرس الأول: صلاة الكسوف والخسوف',
        quizzes: [
          {
            id: 'u3l1-mcq',
            title: 'التدريب الأول: اختر الإجابة الصحيحة (6 فقرات)',
            type: 'mcq',
            questions: [
              {
                id: 'u3l1-mcq-1',
                prompt: '1. حكم صلاة الكسوف والخسوف:',
                options: [
                  {value: 'a', label: 'سنة مؤكدة'},
                  {value: 'b', label: 'فرض عين'},
                  {value: 'c', label: 'مباحة'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l1-mcq-2',
                prompt: '2. صفة صلاة الكسوف هي ركعتان في كل ركعة:',
                options: [
                  {value: 'a', label: 'ركوعان وسجدتان'},
                  {value: 'b', label: 'ركوع واحد وسجدتان'},
                  {value: 'c', label: 'ثلاث ركوعات'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l1-mcq-3',
                prompt: '3. ينادى لصلاة الكسوف بـ:',
                options: [
                  {value: 'a', label: 'الصلاة جامعة'},
                  {value: 'b', label: 'الأذان المعتاد'},
                  {value: 'c', label: 'الإقامة فقط'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l1-mcq-4',
                prompt: '4. الشمس والقمر آيتان من آيات الله لا ينكسفان:',
                options: [
                  {value: 'a', label: 'لموت أحد ولا لحياته'},
                  {value: 'b', label: 'في الليل'},
                  {value: 'c', label: 'في الصيف'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l1-mcq-5',
                prompt: '5. يستحب عند حدوث الكسوف:',
                options: [
                  {value: 'a', label: 'الصلاة والدعاء والاستغفار والصدقة'},
                  {value: 'b', label: 'النوم'},
                  {value: 'c', label: 'اللعب والخروج للترفيه'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l1-mcq-6',
                prompt: '6. حكمة حدوث الكسوف والخسوف هي:',
                options: [
                  {value: 'a', label: 'تخويف العباد ليرجعوا إلى الله'},
                  {value: 'b', label: 'تغير الطقس فقط'},
                  {value: 'c', label: 'انتهاء الشهر'},
                ],
                correctValue: 'a',
              },
            ],
          },
          {
            id: 'u3l1-tf',
            title: 'التدريب الثاني: ضع علامة (✓) أو (✗) (6 فقرات)',
            type: 'tf',
            questions: [
              {
                id: 'u3l1-tf-1',
                prompt: '1. صلاة الكسوف ليس لها أذان ولا إقامة.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u3l1-tf-2',
                prompt: '2. يسن إطالة القيام والركوع والسجود في صلاة الكسوف.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u3l1-tf-3',
                prompt: '3. تصلى صلاة الكسوف فرادى فقط ولا تشرع جماعة.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u3l1-tf-4',
                prompt: '4. يلقي الإمام خطبة بعد صلاة الكسوف يعظ فيها الناس.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u3l1-tf-5',
                prompt: '5. ينتهي وقت صلاة الكسوف بانجلاء الكسوف.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u3l1-tf-6',
                prompt: '6. الكسوف هو احتجاب ضوء القمر والخسوف للشمس.',
                options: tfOptions,
                correctValue: 'false',
              },
            ],
          },
        ],
      },
      {
        id: 'u3l2',
        title: 'الدرس الثاني: التعرف على الله في الرخاء والشدة',
        quizzes: [
          {
            id: 'u3l2-mcq',
            title: 'التدريب الأول: اختر الإجابة الصحيحة (6 فقرات)',
            type: 'mcq',
            questions: [
              {
                id: 'u3l2-mcq-1',
                prompt: '1. معنى «تعرّف إلى الله في الرخاء»:',
                options: [
                  {value: 'a', label: 'التقرب إليه بالطاعات وقت الصحة والنعمة'},
                  {value: 'b', label: 'الدعاء وقت المرض فقط'},
                  {value: 'c', label: 'ترك العبادة وقت النعمة'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l2-mcq-2',
                prompt: '2. من ثمار التعرف على الله في الرخاء أن الله:',
                options: [
                  {value: 'a', label: 'يعرفك ويحفظك وينصرك في الشدة'},
                  {value: 'b', label: 'يغنيك بالمال دائماً'},
                  {value: 'c', label: 'يرفع عنك التكاليف الشرعية'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l2-mcq-3',
                prompt: '3. واجه النبي يونس عليه السلام الشدة بالاستغفار والتسبيح وهو في:',
                options: [
                  {value: 'a', label: 'بطن الحوت'},
                  {value: 'b', label: 'السجن'},
                  {value: 'c', label: 'الصحراء'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l2-mcq-4',
                prompt: '4. الواجب على المسلم عند حلول النعم والرخاء هو:',
                options: [
                  {value: 'a', label: 'الشكر والاستقامة'},
                  {value: 'b', label: 'الفخر والتكبر'},
                  {value: 'c', label: 'الإسراف'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l2-mcq-5',
                prompt: '5. الواجب على المسلم عند وقوع المصائب والشدائد هو:',
                options: [
                  {value: 'a', label: 'الصبر والاحتساب واللجوء لله'},
                  {value: 'b', label: 'الجزع والتشكي'},
                  {value: 'c', label: 'ترك الصلاة'},
                ],
                correctValue: 'a',
              },
              {
                id: 'u3l2-mcq-6',
                prompt: '6. قال النبي ﷺ: «احفظ الله ...»:',
                options: [
                  {value: 'a', label: 'يحفظك'},
                  {value: 'b', label: 'ينصرك'},
                  {value: 'c', label: 'يرزقك'},
                ],
                correctValue: 'a',
              },
            ],
          },
          {
            id: 'u3l2-tf',
            title: 'التدريب الثاني: ضع علامة (✓) أو (✗) (6 فقرات)',
            type: 'tf',
            questions: [
              {
                id: 'u3l2-tf-1',
                prompt: '1. من عرف الله في الرخاء وقاه الله عند الشدة وأجاب دعاءه.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u3l2-tf-2',
                prompt: '2. الشدة هي الأوقات التي يكون فيها العبد في صحة وغنى وسعة.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u3l2-tf-3',
                prompt: '3. كان النبي ﷺ يكثر من الاستغفار في كل أحواله.',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u3l2-tf-4',
                prompt: '4. دعوة نبي الله يونس: «لا إله إلا أنت سبحانك إني كنت من الظالمين».',
                options: tfOptions,
                correctValue: 'true',
              },
              {
                id: 'u3l2-tf-5',
                prompt: '5. شكر النعم باللسان فقط دون القلب والجوارح يكفي.',
                options: tfOptions,
                correctValue: 'false',
              },
              {
                id: 'u3l2-tf-6',
                prompt: '6. حفظ أوامر الله واجتناب نواهيه هو سبب لحفظ الله للعبد.',
                options: tfOptions,
                correctValue: 'true',
              },
            ],
          },
        ],
      },
    ],
    exam: {
      id: 'u3-exam',
      title: 'اختبار الوحدة الثالثة الشامل (الفقه والسلوك)',
      mcq: {
        id: 'u3-ex-mcq',
        title: 'القسم الأول: اختيار من متعدد (5 أسئلة)',
        type: 'mcq',
        questions: [
          {
            id: 'u3-ex-mcq-1',
            prompt: '1. عدد الركوعات في صلاة الكسوف الكاملة (الركعتين):',
            options: [
              {value: 'a', label: '4 ركوعات'},
              {value: 'b', label: 'ركوعان'},
              {value: 'c', label: '3 ركوعات'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u3-ex-mcq-2',
            prompt: '2. النداء لصلاة الكسوف يكون بـ:',
            options: [
              {value: 'a', label: 'الصلاة جامعة'},
              {value: 'b', label: 'الأذان'},
              {value: 'c', label: 'التكبير'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u3-ex-mcq-3',
            prompt: '3. يستحب في صلاة الكسوف:',
            options: [
              {value: 'a', label: 'التطويل في القراءة والركوع والسجود'},
              {value: 'b', label: 'الإسراع جداً'},
              {value: 'c', label: 'تخفيفها كصلاة الفجر'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u3-ex-mcq-4',
            prompt: '4. حفظ حدود الله وأوامره يؤدي إلى:',
            options: [
              {value: 'a', label: 'حفظ الله للعبد في دينه ودنياه'},
              {value: 'b', label: 'زيادة المشاق'},
              {value: 'c', label: 'انقطاع الرزق'},
            ],
            correctValue: 'a',
          },
          {
            id: 'u3-ex-mcq-5',
            prompt: '5. يشرع عند حدوث الكسوف والخسوف الإكثار من:',
            options: [
              {value: 'a', label: 'الدعاء والصدقة والاستغفار'},
              {value: 'b', label: 'البيع والشراء'},
              {value: 'c', label: 'السفر'},
            ],
            correctValue: 'a',
          },
        ],
      },
      tf: {
        id: 'u3-ex-tf',
        title: 'القسم الثاني: صح أم خطأ (5 أسئلة)',
        type: 'tf',
        questions: [
          {
            id: 'u3-ex-tf-1',
            prompt: '1. صلاة الكسوف ركعتان بأذان وإقامة.',
            options: tfOptions,
            correctValue: 'false',
          },
          {
            id: 'u3-ex-tf-2',
            prompt: '2. الكسوف والخسوف آيتان لتخويف العباد وليستا لموت شخص أو حياته.',
            options: tfOptions,
            correctValue: 'true',
          },
          {
            id: 'u3-ex-tf-3',
            prompt: '3. الشكر يكون بالقلب واللسان والجوارح.',
            options: tfOptions,
            correctValue: 'true',
          },
          {
            id: 'u3-ex-tf-4',
            prompt: '4. من أسباب فرج الكربات التعرف على الله وقت الرخاء.',
            options: tfOptions,
            correctValue: 'true',
          },
          {
            id: 'u3-ex-tf-5',
            prompt: '5. تصلى صلاة الكسوف سرية فقط في الليل والنهار.',
            options: tfOptions,
            correctValue: 'false',
          },
        ],
      },
      essays: [
        {
          id: 'u3-essay-1',
          prompt: '1. اشرح بالتفصيل صفة صلاة الكسوف كما وردت في السنة النبوية؟',
        },
        {
          id: 'u3-essay-2',
          prompt: '2. ما الحكمة الإلهية من حدوث ظاهرتي الكسوف والخسوف؟',
        },
        {
          id: 'u3-essay-3',
          prompt: '3. ماذا يعني حديث: «تعرّف إلى الله في الرخاء يعرفك في الشدة»؟',
        },
        {
          id: 'u3-essay-4',
          prompt: '4. قارن بين موقف المؤمن في الرخاء وموقفه في الشدة؟',
        },
        {
          id: 'u3-essay-5',
          prompt: '5. اذكر أربعة أعمال يستحب للمسلم القيام بها أثناء كسوف الشمس؟',
        },
      ],
    },
  },
];
