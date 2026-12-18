const EYAD_DATA = {
  ar: {
    brandName: "منصة إياد",
    brandTag: "▾",
    nextLangLabel: "EN",
    heroTitle: "منصة إياد",
    heroSubtitle: "مسار الرياضيات",
    heroMathBtn: "الرياضيات",
    footerCopy: "© 2026 منصة إياد التعليمية — جميع الحقوق محفوظة",
    navLinks: [
      { icon: "🏠", label: "الرئيسية", href: "index.html" },
      { icon: "📐", label: "الرياضيات", href: "pages/math.html" }
    ],
    mathParts: [],
    infoModalTitle: "منصة إياد التعليمية",
    infoModalBody: "منصة تعليمية ثنائية اللغة تقدم تدريبات وشروحات منظمة في الجبر والرياضيات للمرحلة الإعدادية بأسلوب تفاعلي متدرج.",
    infoModalClose: "إغلاق",
    socialLinks: [
      { id: "youtube", name: "YouTube", href: "#", type: "external" },
      { id: "tiktok", name: "TikTok", href: "#", type: "external" },
      { id: "facebook", name: "Facebook", href: "#", type: "external" },
      { id: "info", name: "Info", href: "#info", type: "info" }
    ],
    mathCourse: {
      badge: "مسار الجبر التفاعلي • المرحلة الإعدادية",
      gradesLabel: "اختر الصف الدراسي:",
      hintBtn: "💡 تلميح ذكي",
      stepsBtn: "🪜 الخطوة التالية في الحل",
      checkBtn: "تحقق",
      inputPlaceholder: "اكتب إجابتك هنا...",
      correctMsg: "إجابة ممتازة! أحسنت يا بطل.",
      wrongMsg: "حاول مرة أخرى، راجع التلميح أو خطوات الحل.",
      grades: [
        {
          id: "prep1",
          shortTitle: "الأول الإعدادي",
          title: "الصف الأول الإعدادي",
          subtitle: "التأسيس: الإشارات والحدود الجبرية والمعادلات البسيطة",
          lessons: [
            {
              id: "p1-l1",
              level: "الدرس 1 • قاعدة الإشارات",
              title: "العمليات على الأعداد الصحيحة (موجب وسالب)",
              rule: "عند جمع عددين مختلفين في الإشارة: نأخذ إشارة العدد الأكبر (كقيمة مطلقة) ونطرح العددين.",
              hint: "في المسألة (-12) + 7: العدد 12 أكبر من 7 وإشارته سالبة، إذن الناتج سالب.",
              steps: [
                "الخطوة 1: نحدد إشارة العدد الأكبر في (-12) + 7 وهي الإشارة السالبة (-).",
                "الخطوة 2: نطرح العدد الأصغر من الأكبر: 12 - 7 = 5.",
                "الخطوة 3: نضع الإشارة السالبة أمام الناتج فيصبح (-5)."
              ],
              question: "احسب ناتج: (-12) + 7 = ؟",
              answer: "-5"
            },
            {
              id: "p1-l2",
              level: "الدرس 2 • الحدود الجبرية",
              title: "جمع وطرح الحدود الجبرية المتشابهة",
              rule: "نجمع أو نطرح المعاملات فقط للحدود التي لها نفس الرمز ونفس الأس، ويبقى الرمز كما هو.",
              hint: "اجمع المعاملات العددية أولاً: 4 + 3 - 2 ثم ضع الرمز (س).",
              steps: [
                "الخطوة 1: نجمع المعاملات المتشابهة: (4 + 3 - 2) س.",
                "الخطوة 2: نحسب ما داخل القوس: 4 + 3 = 7، ثم 7 - 2 = 5.",
                "الخطوة 3: الناتج النهائي هو 5س."
              ],
              question: "بسّط المقدار: 4س + 3س - 2س = ؟ (اكتب الناتج مثل 5س)",
              answer: "5س"
            },
            {
              id: "p1-l3",
              level: "الدرس 3 • المعادلة الخطية",
              title: "حل معادلة الدرجة الأولى في مجهول واحد",
              rule: "ننقل العدد المجموع أو المطروح إلى الطرف الآخر بعكس إشارته، ثم نقسم على معامل المجهول.",
              hint: "انقل (+3) إلى الطرف الآخر ليصبح 11 - 3 = 8، ثم اقسم على 2.",
              steps: [
                "الخطوة 1: ننقل (+3) للطرف الآخر بعكس الإشارة: 2س = 11 - 3.",
                "الخطوة 2: نبسط الطرف الأيسر: 2س = 8.",
                "الخطوة 3: نقسم الطرفين على 2: س = 8 ÷ 2 = 4."
              ],
              question: "إذا كان: 2س + 3 = 11 ، فما قيمة س ؟",
              answer: "4"
            }
          ]
        },
        {
          id: "prep2",
          shortTitle: "الثاني الإعدادي",
          title: "الصف الثاني الإعدادي",
          subtitle: "الأسس الصحيحة، التحليل بإخراج العامل المشترك، والفرق بين مربعين",
          lessons: [
            {
              id: "p2-l1",
              level: "الدرس 1 • قوانين الأسس",
              title: "ضرب وقسمة القوى الصحيحة لنفس الأساس",
              rule: "عند ضرب قوتين لهما نفس الأساس نجمع الأسس، وعند قسمتهما نطرح الأسس.",
              hint: "اجمع الأسين في البسط أولاً: 2 + 3 = 5، ثم اطرح أس المقام: 5 - 1.",
              steps: [
                "الخطوة 1: نجمع أسس الضرب في البسط: س² × س³ = س⁵.",
                "الخطوة 2: نقسم على س: س⁵ ÷ س¹ = س^(5 - 1).",
                "الخطوة 3: الناتج هو س⁴ (اكتبها س4)."
              ],
              question: "بسّط: (س² × س³) ÷ س = ؟ (اكتب الناتج مثل س4)",
              answer: "س4"
            },
            {
              id: "p2-l2",
              level: "الدرس 2 • العامل المشترك",
              title: "التحليل بإخراج العامل المشترك الأعلى (ع.م.أ)",
              rule: "نخرج أكبر عامل مشترك بين المعاملات وأصغر أس للرمز المشترك، ثم نقسم كل حد عليه.",
              hint: "العامل المشترك بين 6س² و 9س هو 3س؛ اقسم 9س على 3س لتحصل على العدد داخل القوس.",
              steps: [
                "الخطوة 1: نحدد العامل المشترك الأعلى للمقدار 6س² + 9س وهو 3س.",
                "الخطوة 2: نقسم 6س² ÷ 3س = 2س، و 9س ÷ 3س = 3.",
                "الخطوة 3: نكتب المقدار على صورة 3س(2س + 3)، والحد الثاني داخل القوس هو 3."
              ],
              question: "في تحليل 6س² + 9س = 3س(2س + ؟) ما العدد الناقص؟",
              answer: "3"
            },
            {
              id: "p2-l3",
              level: "الدرس 3 • الفرق بين مربعين",
              title: "تحليل مقدار على صورة فرق بين مربعين",
              rule: "س² - أ² = (س - أ)(س + أ)، حيث نأخذ الجذر التربيعي لكل حد.",
              hint: "الجذر التربيعي لـ 25 هو 5، إذن القوسان هما (س - 5)(س + 5).",
              steps: [
                "الخطوة 1: نلاحظ أن س² - 25 فرق بين مربعين.",
                "الخطوة 2: الجذر التربيعي لـ س² هو س، ولـ 25 هو 5.",
                "الخطوة 3: التحليل هو (س - 5)(س + 5)؛ اكتبها بدون مسافات (س-5)(س+5)."
              ],
              question: "حلل: س² - 25 = ؟ (اكتبها مثل (س-5)(س+5))",
              answer: "(س-5)(س+5)"
            }
          ]
        },
        {
          id: "prep3",
          shortTitle: "الثالث الإعدادي",
          title: "الصف الثالث الإعدادي",
          subtitle: "المعادلات التربيعية، التناسب، والدوال الجبرية",
          lessons: [
            {
              id: "p3-l1",
              level: "الدرس 1 • المعادلة التربيعية",
              title: "حل معادلة الدرجة الثانية بالتحليل",
              rule: "نجعل المعادلة صفراً ثم نحلل المقدار إلى قوسين ونساوي كل قوس بالصفر.",
              hint: "عددان حاصل ضربهما 6 ومجموعهما 5 هما 2 و 3.",
              steps: [
                "الخطوة 1: نحلل س² - 5س + 6 = 0 إلى (س - 2)(س - 3) = 0.",
                "الخطوة 2: إما س - 2 = 0 ومنها س = 2، أو س - 3 = 0 ومنها س = 3.",
                "الخطوة 3: مجموع جذري المعادلة هو 2 + 3 = 5."
              ],
              question: "إذا كان س² - 5س + 6 = 0 ، فما مجموع جذري المعادلة؟",
              answer: "5"
            },
            {
              id: "p3-l2",
              level: "الدرس 2 • التناسب",
              title: "إيجاد قيمة مجهول في تناسب بسيط",
              rule: "في التناسب أ / ب = جـ / د يكون حاصل ضرب الطرفين يساوي حاصل ضرب الوسطين.",
              hint: "س / 6 = 2 / 3 إذن 3 × س = 6 × 2 = 12.",
              steps: [
                "الخطوة 1: نطبق قاعدة ضرب الطرفين والوسطين: 3س = 6 × 2.",
                "الخطوة 2: نبسط الطرف الأيمن: 3س = 12.",
                "الخطوة 3: نقسم على 3: س = 12 ÷ 3 = 4."
              ],
              question: "إذا كان س ÷ 6 = 2 ÷ 3 ، فما قيمة س ؟",
              answer: "4"
            },
            {
              id: "p3-l3",
              level: "الدرس 3 • قيمة الدالة",
              title: "تعويض قيمة عددية في دالة خطية",
              rule: "لإيجاد د(أ)، نستبدل كل (س) في قاعدة الدالة بالعدد (أ) ونحسب الناتج.",
              hint: "عوض عن س بـ 3 في 2س + 1: 2(3) + 1.",
              steps: [
                "الخطوة 1: نعوض عن س = 3 في د(س) = 2س + 1.",
                "الخطوة 2: نضرب أولاً: 2 × 3 = 6.",
                "الخطوة 3: نجمع: 6 + 1 = 7."
              ],
              question: "إذا كانت د(س) = 2س + 1 ، أوجد قيمة د(3)؟",
              answer: "7"
            }
          ]
        }
      ]
    }
  },
  en: {
    brandName: "Eyad Platform",
    brandTag: "▾",
    nextLangLabel: "AR",
    heroTitle: "Eyad Platform",
    heroSubtitle: "Mathematics Track",
    heroMathBtn: "Math",
    footerCopy: "© 2026 Eyad Educational Platform — All rights reserved",
    navLinks: [
      { icon: "🏠", label: "Home", href: "index.html" },
      { icon: "📐", label: "Math", href: "pages/math.html" }
    ],
    mathParts: [],
    infoModalTitle: "Eyad Educational Platform",
    infoModalBody: "A bilingual educational platform offering structured practice and lessons in middle-school Algebra and Math.",
    infoModalClose: "Close",
    socialLinks: [
      { id: "youtube", name: "YouTube", href: "#", type: "external" },
      { id: "tiktok", name: "TikTok", href: "#", type: "external" },
      { id: "facebook", name: "Facebook", href: "#", type: "external" },
      { id: "info", name: "Info", href: "#info", type: "info" }
    ],
    mathCourse: {
      badge: "Interactive Algebra Track • Prep Stage",
      gradesLabel: "Select Grade:",
      hintBtn: "💡 Smart Hint",
      stepsBtn: "🪜 Reveal Next Step",
      checkBtn: "Check",
      inputPlaceholder: "Type your answer...",
      correctMsg: "Excellent! Spot on.",
      wrongMsg: "Try again — check the hint or reveal a step.",
      grades: [
        {
          id: "prep1",
          shortTitle: "1st Prep",
          title: "1st Prep (Grade 7)",
          subtitle: "Foundations: Signed Numbers, Like Terms & Linear Equations",
          lessons: [
            {
              id: "p1-l1",
              level: "Lesson 1 • Sign Rules",
              title: "Operations on Integers (Positive & Negative)",
              rule: "When adding two numbers with different signs: keep the sign of the larger absolute value and subtract.",
              hint: "In (-12) + 7: 12 is larger than 7 and has a minus sign, so the result is negative.",
              steps: [
                "Step 1: Identify the sign of the larger value in (-12) + 7, which is (-).",
                "Step 2: Subtract the smaller value from the larger: 12 - 7 = 5.",
                "Step 3: Keep the negative sign to get (-5)."
              ],
              question: "Calculate: (-12) + 7 = ?",
              answer: "-5"
            },
            {
              id: "p1-l2",
              level: "Lesson 2 • Algebraic Terms",
              title: "Adding & Subtracting Like Algebraic Terms",
              rule: "Add or subtract only the coefficients of terms that share the exact same variable and exponent.",
              hint: "Combine the coefficients first: 4 + 3 - 2, then keep x.",
              steps: [
                "Step 1: Group the coefficients: (4 + 3 - 2)x.",
                "Step 2: Compute inside brackets: 4 + 3 = 7, then 7 - 2 = 5.",
                "Step 3: Final simplified term is 5x."
              ],
              question: "Simplify: 4x + 3x - 2x = ? (e.g. 5x)",
              answer: "5x"
            },
            {
              id: "p1-l3",
              level: "Lesson 3 • Linear Equation",
              title: "Solving a First-Degree Equation in One Variable",
              rule: "Move the constant to the other side with the opposite sign, then divide by the variable's coefficient.",
              hint: "Move +3 to the other side as 11 - 3 = 8, then divide by 2.",
              steps: [
                "Step 1: Subtract 3 from both sides: 2x = 11 - 3.",
                "Step 2: Simplify the right side: 2x = 8.",
                "Step 3: Divide both sides by 2: x = 8 ÷ 2 = 4."
              ],
              question: "If 2x + 3 = 11, what is the value of x?",
              answer: "4"
            }
          ]
        },
        {
          id: "prep2",
          shortTitle: "2nd Prep",
          title: "2nd Prep (Grade 8)",
          subtitle: "Integer Exponents, Common Factor & Difference of Squares",
          lessons: [
            {
              id: "p2-l1",
              level: "Lesson 1 • Exponent Rules",
              title: "Multiplying and Dividing Powers with Same Base",
              rule: "When multiplying powers with the same base, add the exponents; when dividing, subtract the exponents.",
              hint: "Add the numerator exponents first: 2 + 3 = 5, then subtract 1.",
              steps: [
                "Step 1: Add exponents in the numerator: x² × x³ = x⁵.",
                "Step 2: Divide by x: x⁵ ÷ x¹ = x^(5 - 1).",
                "Step 3: The result is x⁴ (write as x4)."
              ],
              question: "Simplify: (x² × x³) ÷ x = ? (write like x4)",
              answer: "x4"
            },
            {
              id: "p2-l2",
              level: "Lesson 2 • Common Factor",
              title: "Factoring Out the Greatest Common Factor (GCF)",
              rule: "Factor out the greatest common coefficient and lowest power of the common variable, then divide each term.",
              hint: "The GCF of 6x² and 9x is 3x; divide 9x by 3x to get the second term inside parentheses.",
              steps: [
                "Step 1: Identify the GCF of 6x² + 9x, which is 3x.",
                "Step 2: Divide 6x² ÷ 3x = 2x, and 9x ÷ 3x = 3.",
                "Step 3: Write as 3x(2x + 3); the missing number is 3."
              ],
              question: "In factoring 6x² + 9x = 3x(2x + ?), what is the missing number?",
              answer: "3"
            },
            {
              id: "p2-l3",
              level: "Lesson 3 • Difference of Squares",
              title: "Factoring a Difference of Two Squares",
              rule: "x² - a² = (x - a)(x + a) by taking the square root of each term.",
              hint: "The square root of 25 is 5, giving (x - 5)(x + 5).",
              steps: [
                "Step 1: Recognize x² - 25 as a difference of two squares.",
                "Step 2: Square root of x² is x, and square root of 25 is 5.",
                "Step 3: Factored form is (x - 5)(x + 5) (write without spaces: (x-5)(x+5))."
              ],
              question: "Factor: x² - 25 = ? (write like (x-5)(x+5))",
              answer: "(x-5)(x+5)"
            }
          ]
        },
        {
          id: "prep3",
          shortTitle: "3rd Prep",
          title: "3rd Prep (Grade 9)",
          subtitle: "Quadratic Equations, Proportions & Algebraic Functions",
          lessons: [
            {
              id: "p3-l1",
              level: "Lesson 1 • Quadratic Equation",
              title: "Solving a Quadratic Equation by Factoring",
              rule: "Set the equation to zero, factor into two binomials, and set each factor to zero.",
              hint: "Two numbers whose product is 6 and sum is 5 are 2 and 3.",
              steps: [
                "Step 1: Factor x² - 5x + 6 = 0 into (x - 2)(x - 3) = 0.",
                "Step 2: Either x - 2 = 0 (x = 2) or x - 3 = 0 (x = 3).",
                "Step 3: Sum of the roots is 2 + 3 = 5."
              ],
              question: "If x² - 5x + 6 = 0, what is the sum of its roots?",
              answer: "5"
            },
            {
              id: "p3-l2",
              level: "Lesson 2 • Proportions",
              title: "Finding an Unknown in a Proportion",
              rule: "In a / b = c / d, cross-multiplication gives a × d = b × c.",
              hint: "x / 6 = 2 / 3 means 3x = 6 × 2 = 12.",
              steps: [
                "Step 1: Cross-multiply: 3x = 6 × 2.",
                "Step 2: Simplify the right side: 3x = 12.",
                "Step 3: Divide by 3: x = 12 ÷ 3 = 4."
              ],
              question: "If x / 6 = 2 / 3, what is the value of x?",
              answer: "4"
            },
            {
              id: "p3-l3",
              level: "Lesson 3 • Function Value",
              title: "Evaluating a Linear Function at a Given Value",
              rule: "To find f(a), substitute x with a in the function rule and simplify.",
              hint: "Substitute x = 3 into 2x + 1: 2(3) + 1.",
              steps: [
                "Step 1: Substitute x = 3 into f(x) = 2x + 1.",
                "Step 2: Multiply first: 2 × 3 = 6.",
                "Step 3: Add: 6 + 1 = 7."
              ],
              question: "Given f(x) = 2x + 1, find f(3).",
              answer: "7"
            }
          ]
        }
      ]
    }
  }
};
