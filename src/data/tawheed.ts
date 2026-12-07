import {BranchData, TF_OPTIONS} from './types';

export const TAWHEED_BRANCH: BranchData = {
  id: 'tawheed',
  title: 'التوحيد',
  subtitle: 'العقيدة الإسلامية · الإيمان، الشرك، البدع والذنوب، ومنهج أهل السنة والجماعة',
  units: [
    {
      id: 'tawheed-u1',
      numberLabel: 'الوحدة الأولى',
      title: 'الإيمان',
      lessons: [
        {
          id: 'tw-u1-l1',
          lessonNumber: 'الدرس الأول',
          title: 'الإيمان',
          keyPoints: [
            'الإيمان شرعاً: قول باللسان، واعتقاد بالقلب، وعمل بالجوارح، يزيد بالطاعة وينقص بالمعصية.',
            'أركان الإيمان ستة: الإيمان بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، والقدر خيره وشره.',
          ],
          quizzes: [
            {
              id: 'tw-u1-l1-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u1-l1-mcq-1',
                  prompt: '1. تعريف الإيمان شرعاً هو قول باللسان، واعتقاد بالقلب، و:',
                  options: [
                    {value: 'a', label: 'عمل بالجوارح'},
                    {value: 'b', label: 'تمنٍّ بالقلب فقط'},
                    {value: 'c', label: 'علم نظري فقط'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u1-l1-mcq-2',
                  prompt: '2. عدد أركان الإيمان التي أخبر بها النبي ﷺ في حديث جبريل:',
                  options: [
                    {value: 'a', label: '5 أركان'},
                    {value: 'b', label: '6 أركان'},
                    {value: 'c', label: '7 أركان'},
                  ],
                  correctValue: 'b',
                },
                {
                  id: 'tw-u1-l1-mcq-3',
                  prompt: '3. الإيمان يزيد بـ ..... وينقص بـ .....:',
                  options: [
                    {value: 'a', label: 'الطاعة / المعصية'},
                    {value: 'b', label: 'المال / الفقر'},
                    {value: 'c', label: 'السفر / الإقامة'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u1-l1-mcq-4',
                  prompt: '4. الركن السادس من أركان الإيمان هو الإيمان بـ:',
                  options: [
                    {value: 'a', label: 'الملائكة'},
                    {value: 'b', label: 'الكتب'},
                    {value: 'c', label: 'القدر خيره وشره'},
                  ],
                  correctValue: 'c',
                },
              ],
            },
            {
              id: 'tw-u1-l1-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u1-l1-tf-1',
                  prompt: '1. الإيمان يثبت ولا يتغير فلا يزيد بالطاعات ولا ينقص بالمعاصي.',
                  options: TF_OPTIONS,
                  correctValue: 'false',
                },
                {
                  id: 'tw-u1-l1-tf-2',
                  prompt: '2. الأعمال الصالحة مثل الصلاة والصدقة تدخل في مسمى الإيمان.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u1-l1-tf-3',
                  prompt: '3. من أنكر ركناً واحداً من أركان الإيمان الستة لم يصح إيمانه.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
              ],
            },
          ],
        },
        {
          id: 'tw-u1-l2',
          lessonNumber: 'الدرس الثاني',
          title: 'شُعَب الإيمان',
          keyPoints: [
            'شعب الإيمان هي خصاله وأجزاؤه المتنوعة: اعتقادية وقولية وعملية، وهي بضع وسبعون أو بضع وستون شعبة.',
            'أعلى شعب الإيمان: قول لا إله إلا الله، وأدناها: إماطة الأذى عن الطريق، والحياء شعبة من الإيمان.',
          ],
          quizzes: [
            {
              id: 'tw-u1-l2-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u1-l2-mcq-1',
                  prompt: '1. أعلى وأفضل شعب الإيمان هي:',
                  options: [
                    {value: 'a', label: 'قول لا إله إلا الله'},
                    {value: 'b', label: 'إماطة الأذى عن الطريق'},
                    {value: 'c', label: 'التبسم في وجه المسلم'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u1-l2-mcq-2',
                  prompt: '2. أدنى شعب الإيمان هي:',
                  options: [
                    {value: 'a', label: 'إماطة الأذى عن الطريق'},
                    {value: 'b', label: 'الحياء'},
                    {value: 'c', label: 'قراءة القرآن'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u1-l2-mcq-3',
                  prompt: '3. الخوف والرجاء والتوكل على الله من شعب الإيمان:',
                  options: [
                    {value: 'a', label: 'القولية'},
                    {value: 'b', label: 'القلبية (الاعتقادية)'},
                    {value: 'c', label: 'البدنية فقط'},
                  ],
                  correctValue: 'b',
                },
              ],
            },
            {
              id: 'tw-u1-l2-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u1-l2-tf-1',
                  prompt: '1. الحياء شعبة من شعب الإيمان.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u1-l2-tf-2',
                  prompt: '2. تنحصر شعب الإيمان في الأعمال القولية باللسان فقط.',
                  options: TF_OPTIONS,
                  correctValue: 'false',
                },
                {
                  id: 'tw-u1-l2-tf-3',
                  prompt: '3. بر الوالدين وصلة الرحم من شعب الإيمان العملية.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
              ],
            },
          ],
        },
        {
          id: 'tw-u1-l3',
          lessonNumber: 'الدرس الثالث',
          title: 'نواقض الإيمان ومنقصاته',
          keyPoints: [
            'نواقض الإيمان: ما يبطل الإيمان ويخرج صاحبه من الإسلام (كالشرك الأكبر والكفر الأكبر والنفاق الاعتقادي).',
            'منقصات الإيمان: ما يضعف الإيمان وينقص كماله الواجب ولا يخرج من الملة (كالشرك الأصغر والبدع والمعاصي).',
          ],
          quizzes: [
            {
              id: 'tw-u1-l3-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u1-l3-mcq-1',
                  prompt: '1. من أمثلة نواقض الإيمان المخرجة من الملة:',
                  options: [
                    {value: 'a', label: 'الشرك الأكبر والاستهزاء بالدين'},
                    {value: 'b', label: 'يسير الرياء'},
                    {value: 'c', label: 'عقوق الوالدين'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u1-l3-mcq-2',
                  prompt: '2. الشرك الأصغر والبدع غير المكفرة تعد من:',
                  options: [
                    {value: 'a', label: 'نواقض الإسلام'},
                    {value: 'b', label: 'منقصات الإيمان'},
                    {value: 'c', label: 'المباحات'},
                  ],
                  correctValue: 'b',
                },
                {
                  id: 'tw-u1-l3-mcq-3',
                  prompt: '3. السحر وادعاء علم الغيب يعدان من:',
                  options: [
                    {value: 'a', label: 'نواقض الإيمان'},
                    {value: 'b', label: 'منقصات الإيمان فقط'},
                    {value: 'c', label: 'آداب المسلم'},
                  ],
                  correctValue: 'a',
                },
              ],
            },
            {
              id: 'tw-u1-l3-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u1-l3-tf-1',
                  prompt: '1. النفاق الاعتقادي (إظهار الإسلام وإبطان الكفر) ينقض الإيمان بالكلية.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u1-l3-tf-2',
                  prompt: '2. المعاصي التي دون الشرك تخرج المسلم من الإسلام مباشرة.',
                  options: TF_OPTIONS,
                  correctValue: 'false',
                },
                {
                  id: 'tw-u1-l3-tf-3',
                  prompt: '3. يجب على المسلم الحذر من نواقض الإيمان ومنقصاته جميعاً.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'tawheed-u2',
      numberLabel: 'الوحدة الثانية',
      title: 'الشرك',
      lessons: [
        {
          id: 'tw-u2-l4',
          lessonNumber: 'الدرس الرابع',
          title: 'معنى الشرك',
          keyPoints: [
            'الشرك هو جعل شريك مع الله في ربوبيته أو ألوهيته أو أسمائه وصفاته.',
            'الشرك أعظم الذنوب على الإطلاق؛ قال تعالى: «إِنَّ الشِّرْكَ لَظُلْمٌ عَظِيمٌ».',
          ],
          quizzes: [
            {
              id: 'tw-u2-l4-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u2-l4-mcq-1',
                  prompt: '1. أعظم الذنوب التي نهى الله عنها هو:',
                  options: [
                    {value: 'a', label: 'الشرك بالله'},
                    {value: 'b', label: 'التقصير في النوافل'},
                    {value: 'c', label: 'إضاعة الوقت'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u2-l4-mcq-2',
                  prompt: '2. المقصود بالشرك بالله في العبادة:',
                  options: [
                    {value: 'a', label: 'صرف نوع من العبادة لغير الله'},
                    {value: 'b', label: 'التعاون مع الناس في الخير'},
                    {value: 'c', label: 'العمل الجماعي'},
                  ],
                  correctValue: 'a',
                },
              ],
            },
            {
              id: 'tw-u2-l4-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u2-l4-tf-1',
                  prompt: '1. الله تعالى لا يغفر الشرك لمن مات عليه دون توبة.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u2-l4-tf-2',
                  prompt: '2. إذا تاب المشرك توبة صادقة قبل موته فإن الله يتوب عليه.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
              ],
            },
          ],
        },
        {
          id: 'tw-u2-l5',
          lessonNumber: 'الدرس الخامس',
          title: 'أنواع الشرك',
          keyPoints: [
            'ينقسم الشرك إلى نوعين: شرك أكبر (يخرج من الملة ويحبط جميع الأعمال) وشرك أصغر (لا يخرج من الملة لكنه ينقص الإيمان ويحبط العمل الذي قارنه).',
            'من أمثلة الشرك الأكبر: دعاء غير الله والذبح لغير الله؛ ومن أمثلة الشرك الأصغر: يسير الرياء والحلف بغير الله.',
          ],
          quizzes: [
            {
              id: 'tw-u2-l5-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u2-l5-mcq-1',
                  prompt: '1. الشرك الذي يحبط جميع الأعمال ويخلد صاحبه في النار إذا مات عليه:',
                  options: [
                    {value: 'a', label: 'الشرك الأكبر'},
                    {value: 'b', label: 'الشرك الأصغر'},
                    {value: 'c', label: 'النسيان في الصلاة'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u2-l5-mcq-2',
                  prompt: '2. الحلف بغير الله كالحلف بالنبي أو الكعبة دون تعظيم لهما كتعظيم الله يعد من:',
                  options: [
                    {value: 'a', label: 'الشرك الأصغر'},
                    {value: 'b', label: 'المباحات'},
                    {value: 'c', label: 'السنن'},
                  ],
                  correctValue: 'a',
                },
              ],
            },
            {
              id: 'tw-u2-l5-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u2-l5-tf-1',
                  prompt: '1. الرياء في العبادة (أن يعمل ليراه الناس ويمدحوه) من الشرك الأصغر.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u2-l5-tf-2',
                  prompt: '2. الشرك الأصغر أمر هين لا يجب الخوف منه.',
                  options: TF_OPTIONS,
                  correctValue: 'false',
                },
              ],
            },
          ],
        },
        {
          id: 'tw-u2-l6',
          lessonNumber: 'الدرس السادس',
          title: 'مظاهر الشرك',
          keyPoints: [
            'من مظاهر الشرك المنتشرة: الذبح والنذر لغير الله، دعاء الأموات والاستغاثة بهم، الطواف بالقبور، وتعليق التمائم.',
            'الواجب التعلق بالله وحده في الرزق والشفاء والنفع والضر.',
          ],
          quizzes: [
            {
              id: 'tw-u2-l6-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u2-l6-mcq-1',
                  prompt: '1. ذبح الذبيحة تقرباً للأولياء أو الجن أو القبور يعد من:',
                  options: [
                    {value: 'a', label: 'الشرك الأكبر'},
                    {value: 'b', label: 'الصدقة المستحبة'},
                    {value: 'c', label: 'الكرم المباح'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u2-l6-mcq-2',
                  prompt: '2. قول الإنسان لغيره: «ما شاء الله وشئت» بالواو يعد من:',
                  options: [
                    {value: 'a', label: 'الشرك الأصغر في الألفاظ'},
                    {value: 'b', label: 'الأدب المحمود'},
                    {value: 'c', label: 'الواجب'},
                  ],
                  correctValue: 'a',
                },
              ],
            },
            {
              id: 'tw-u2-l6-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u2-l6-tf-1',
                  prompt: '1. تعليق التمائم والخيوط لدفع العين أو جلب الحظ من الشرك المحرم.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u2-l6-tf-2',
                  prompt: '2. الصحيح شرعاً أن نقول: «ما شاء الله ثم شاء فلان».',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'tawheed-u3',
      numberLabel: 'الوحدة الثالثة',
      title: 'البدع والذنوب والمعاصي',
      lessons: [
        {
          id: 'tw-u3-l7',
          lessonNumber: 'الدرس السابع',
          title: 'البدع',
          keyPoints: [
            'البدعة: ما أُحدث في الدين مما ليس له أصل في الكتاب والسنة على وجه التعبد والتقرب إلى الله.',
            'كل بدعة في الدين ضلالة، والعبادات مبنية على الاتباع لا الابتداع.',
          ],
          quizzes: [
            {
              id: 'tw-u3-l7-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u3-l7-mcq-1',
                  prompt: '1. ما أُحدث في الدين للتقرب إلى الله ولم يرد في الكتاب ولا السنة يسمى:',
                  options: [
                    {value: 'a', label: 'بدعة'},
                    {value: 'b', label: 'سنة مؤكدة'},
                    {value: 'c', label: 'فرض كفاية'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u3-l7-mcq-2',
                  prompt: '2. من أضرار البدع في الدين أنها:',
                  options: [
                    {value: 'a', label: 'ترد العمل وتطفئ السنن'},
                    {value: 'b', label: 'تزيد الأجر'},
                    {value: 'c', label: 'تقوي السنة'},
                  ],
                  correctValue: 'a',
                },
              ],
            },
            {
              id: 'tw-u3-l7-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u3-l7-tf-1',
                  prompt: '1. المخترعات الدنيوية الحديثة كالطائرات والهواتف لا تعد من البدع المحرمة في الدين.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u3-l7-tf-2',
                  prompt: '2. قال النبي ﷺ: «من أحدث في أمرنا هذا ما ليس منه فهو رد».',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
              ],
            },
          ],
        },
        {
          id: 'tw-u3-l8',
          lessonNumber: 'الدرس الثامن',
          title: 'الذنوب والمعاصي',
          keyPoints: [
            'تنقسم الذنوب إلى كبائر (ما رُتّب عليه حد أو لعن أو وعيد شديد) وصغائر.',
            'شروط التوبة النصوح: الإقلاع عن الذنب، الندم، العزم على عدم العودة، ورد المظالم لأهلها إن كانت حقاً لآدمي.',
          ],
          quizzes: [
            {
              id: 'tw-u3-l8-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u3-l8-mcq-1',
                  prompt: '1. من أمثلة كبائر الذنوب:',
                  options: [
                    {value: 'a', label: 'عقوق الوالدين والكذب والغيبة'},
                    {value: 'b', label: 'النسيان غير المتعمد'},
                    {value: 'c', label: 'المباحات'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u3-l8-mcq-2',
                  prompt: '2. أي الآتية من شروط قبول التوبة من الذنب:',
                  options: [
                    {value: 'a', label: 'الندم والإقلاع والعزم على عدم العودة'},
                    {value: 'b', label: 'الاستمرار في المعصية'},
                    {value: 'c', label: 'تأخير التوبة'},
                  ],
                  correctValue: 'a',
                },
              ],
            },
            {
              id: 'tw-u3-l8-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u3-l8-tf-1',
                  prompt: '1. الصلوات الخمس والجمعة إلى الجمعة مكفرات لصغائر الذنوب ما اجتُنبت الكبائر.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u3-l8-tf-2',
                  prompt: '2. الإصرار على الصغيرة قد يجعلها كبيرة.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'tawheed-u4',
      numberLabel: 'الوحدة الرابعة',
      title: 'منهج المسلم في الاعتقاد',
      lessons: [
        {
          id: 'tw-u4-l9',
          lessonNumber: 'الدرس التاسع',
          title: 'منهج أهل السنة والجماعة في العقيدة',
          keyPoints: [
            'مصدر التلقي عند أهل السنة والجماعة هو القرآن الكريم والسنة النبوية الصحيحة بفهم سلف الأمة.',
            'يمتاز منهج أهل السنة بالوسطية والاعتدال، وطاعة ولاة الأمور بالمعروف، ومحبة الصحابة وآل البيت جميعاً.',
          ],
          quizzes: [
            {
              id: 'tw-u4-l9-mcq',
              title: 'التدريب الأول: اختر الإجابة الصحيحة',
              type: 'mcq',
              questions: [
                {
                  id: 'tw-u4-l9-mcq-1',
                  prompt: '1. المصدر الأول والأساسي لعقيدة أهل السنة والجماعة هو:',
                  options: [
                    {value: 'a', label: 'القرآن الكريم والسنة النبوية الصحيحة'},
                    {value: 'b', label: 'الآراء الفلسفية'},
                    {value: 'c', label: 'العادات والتقاليد فقط'},
                  ],
                  correctValue: 'a',
                },
                {
                  id: 'tw-u4-l9-mcq-2',
                  prompt: '2. يتصف منهج أهل السنة والجماعة في العقيدة والعبادة بـ:',
                  options: [
                    {value: 'a', label: 'الوسطية والاعتدال دون غلو أو تفريط'},
                    {value: 'b', label: 'التشدد والغلو'},
                    {value: 'c', label: 'التساهل في الواجبات'},
                  ],
                  correctValue: 'a',
                },
              ],
            },
            {
              id: 'tw-u4-l9-tf',
              title: 'التدريب الثاني: صح أم خطأ',
              type: 'tf',
              questions: [
                {
                  id: 'tw-u4-l9-tf-1',
                  prompt: '1. يحرم الغلو في الدين كما يحرم التساهل والتفريط في شرائعه.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
                {
                  id: 'tw-u4-l9-tf-2',
                  prompt: '2. من أصول أهل السنة لزوم جماعة المسلمين وعدم التفرق.',
                  options: TF_OPTIONS,
                  correctValue: 'true',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  exam: {
    id: 'tw-exam',
    title: 'الاختبار الشامل لفرع التوحيد — الفصل الدراسي الأول',
    mcq: {
      id: 'tw-ex-mcq',
      title: 'القسم الأول: اختيار من متعدد (5 أسئلة)',
      type: 'mcq',
      questions: [
        {
          id: 'tw-ex-mcq-1',
          prompt: '1. أي الأوصاف التالية ينطبق على الإيمان الصحيح:',
          options: [
            {value: 'a', label: 'قول واعتقاد وعمل يزيد بالطاعة وينقص بالمعصية'},
            {value: 'b', label: 'تصديق قلبي فقط دون عمل'},
            {value: 'c', label: 'نطق باللسان فقط'},
          ],
          correctValue: 'a',
        },
        {
          id: 'tw-ex-mcq-2',
          prompt: '2. الفرق بين الشرك الأكبر والشرك الأصغر أن الشرك الأكبر:',
          options: [
            {value: 'a', label: 'يخرج من الملة ويحبط جميع الأعمال'},
            {value: 'b', label: 'ينقص الإيمان ولا يخرج من الملة'},
            {value: 'c', label: 'لا يؤثر على الإيمان'},
          ],
          correctValue: 'a',
        },
        {
          id: 'tw-ex-mcq-3',
          prompt: '3. تعليق التمائم والحلق لدفع الضر يعد من:',
          options: [
            {value: 'a', label: 'مظاهر الشرك'},
            {value: 'b', label: 'التداوي المباح'},
            {value: 'c', label: 'شعب الإيمان'},
          ],
          correctValue: 'a',
        },
        {
          id: 'tw-ex-mcq-4',
          prompt: '4. ما أُحدث في الدين على غير مثال سابق في السنة يسمى:',
          options: [
            {value: 'a', label: 'البدعة'},
            {value: 'b', label: 'التوبة'},
            {value: 'c', label: 'الاستقامة'},
          ],
          correctValue: 'a',
        },
        {
          id: 'tw-ex-mcq-5',
          prompt: '5. من أصول منهج أهل السنة والجماعة:',
          options: [
            {value: 'a', label: 'تلقي العقيدة من الكتاب والسنة بفهم السلف الصالح'},
            {value: 'b', label: 'تقديم العقل على النص الشرعي الصحيح'},
            {value: 'c', label: 'الغلو في الصالحين'},
          ],
          correctValue: 'a',
        },
      ],
    },
    tf: {
      id: 'tw-ex-tf',
      title: 'القسم الثاني: صح أم خطأ (5 أسئلة)',
      type: 'tf',
      questions: [
        {
          id: 'tw-ex-tf-1',
          prompt: '1. شعب الإيمان تتوزع بين القلب واللسان والجوارح.',
          options: TF_OPTIONS,
          correctValue: 'true',
        },
        {
          id: 'tw-ex-tf-2',
          prompt: '2. السحر والنفاق الاعتقادي من منقصات الإيمان التي لا تخرج من الملة.',
          options: TF_OPTIONS,
          correctValue: 'false',
        },
        {
          id: 'tw-ex-tf-3',
          prompt: '3. الذبح لغير الله والنذر للأضرحة من صور الشرك الأكبر.',
          options: TF_OPTIONS,
          correctValue: 'true',
        },
        {
          id: 'tw-ex-tf-4',
          prompt: '4. من شروط التوبة النصوح رد المظالم إلى أهلها إذا تعلق الذنب بحق مخلوق.',
          options: TF_OPTIONS,
          correctValue: 'true',
        },
        {
          id: 'tw-ex-tf-5',
          prompt: '5. تنحصر عقيدة أهل السنة في الغلو والتشدد.',
          options: TF_OPTIONS,
          correctValue: 'false',
        },
      ],
    },
    essays: [
      {id: 'tw-essay-1', prompt: '1. عرّف الإيمان شرعاً، واذكر أركانه الستة بالترتيب؟'},
      {id: 'tw-essay-2', prompt: '2. قارن بين نواقض الإيمان ومنقصاته مع ذكر مثالين لكل منهما؟'},
      {id: 'tw-essay-3', prompt: '3. اذكر ثلاثة من الفروق بين الشرك الأكبر والشرك الأصغر؟'},
      {id: 'tw-essay-4', prompt: '4. ما المقصود بالبدعة في الدين؟ وما شروط التوبة النصوح من الذنوب؟'},
      {id: 'tw-essay-5', prompt: '5. اذكر ثلاثة من أبرز خصائص منهج أهل السنة والجماعة في العقيدة؟'},
    ],
  },
};
