 

        function switchView(viewId) {

            document.querySelectorAll('.page-container').forEach(page => page.classList.remove('active-page'));

            document.getElementById(viewId).classList.add('active-page');

            window.scrollTo({ top: 0, behavior: 'smooth' }); // يرجعك لأول الصفحة لما تبدل بين الصفحات

        }



        function enterPlatform(mode) {

            document.getElementById('bg-overlay').classList.add('dark-mode');

            switchView('view-home');

            const studyCard = document.getElementById('card-study');

            const examCards = document.querySelectorAll('.card-exam');

            const subtitle = document.getElementById('dashboard-subtitle');



            if (mode === 'learn') {

                subtitle.innerText = "Learning Mode Active";

                studyCard.style.display = 'flex';

                examCards.forEach(card => card.style.display = 'none');

            } else if (mode === 'battle') {

                subtitle.innerText = "Battle Mode Active";

                studyCard.style.display = 'none';

                examCards.forEach(card => card.style.display = 'flex');

            }

        }



        function goHome() {

            document.getElementById('bg-overlay').classList.remove('dark-mode');

            switchView('view-landing');

        }



        function toggleAccordion(header) {

            const item = header.parentElement;

            const allItems = document.querySelectorAll('.accordion-item');

            allItems.forEach(i => { if (i !== item) i.classList.remove('active'); });

            item.classList.toggle('active');

        }



        const midtermQuestions = [   {
    q: "تُعرف الخدمات اللوجستية بأنها عملية تخطيط وتنفيذ ومراقبة التدفق الفعال للسلع والخدمات والمعلومات من نقطة المنشأ إلى نقطة الاستهلاك.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ حيث تشمل الخدمات اللوجستية تخطيط وتنفيذ ومراقبة حركة وتخزين السلع والمعلومات من نقطة المنشأ إلى نقطة الاستهلاك."
  },
  {
    q: "تُعد إدارة سلسلة الإمداد مفهومًا أضيق نطاقًا من الخدمات اللوجستية، حيث تقتصر على عمليات النقل والتخزين فقط.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "العكس هو الصحيح؛ فإدارة سلسلة الإمداد هي الإطار الأشمل والأوسع استراتيجياً، بينما الخدمات اللوجستية هي جزء منها تركز على النقل والتخزين وإدارة المخزون."
  },
  {
    q: "تُعد الخدمات اللوجستية جزءًا من الإطار الأشمل لإدارة سلسلة الإمداد.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ فالخدمات اللوجستية تمثل الجزء التشغيلي ضمن الإطار الاستراتيجي الأشمل لإدارة سلسلة الإمداد."
  },
  {
    q: "يُستخدم النقل بالسكك الحديدية بكفاءة في نقل الحمولات الثقيلة والبضائع الكبيرة لمسافات طويلة.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ حيث يتميز النقل بالسكك الحديدية بتكلفة منخفضة وقدرة عالية على نقل الأحمال الثقيلة والضخمة لمسافات طويلة."
  },
  {
    q: "يُعد النقل البحري أسرع من النقل الجوي، ولذلك فهو الخيار الأفضل للشحنات التي تتطلب تسليمًا عاجلًا.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن النقل الجوي هو الأسرع، بينما النقل البحري بطيء لكنه الأقل تكلفة للشحنات الضخمة."
  },
  {
    q: "تُستخدم خطوط الأنابيب بصورة أساسية لنقل المواد السائلة والغازية.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "لأن النقل عبر خطوط الأنابيب يُستخدم لنقل المواد السائلة والغازية بشكل مستمر، مثل النفط الخام والغاز الطبيعي والمياه."
  },
  {
    q: "يعتمد اختيار وسيلة النقل المناسبة على التكلفة فقط دون النظر إلى طبيعة البضائع أو سرعة التسليم أو مستوى الأمان.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن الاختيار لا يعتمد على التكلفة وحدها بل يوازن بين التكلفة وطبيعة البضائع وسرعة التسليم والاعتمادية والمسافة والاعتبارات البيئية."
  },
  {
    q: "يقصد بالنقل متعدد الوسائط استخدام أكثر من وسيلة نقل لإتمام عملية شحن البضائع.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "مثل الجمع بين النقل البحري والسكك الحديدية والنقل البري لإتمام عملية الشحن بكفاءة."
  },
  {
    q: "لا تتأثر قرارات النقل بالاعتبارات البيئية أو القوانين واللوائح المنظمة لعمليات النقل.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن الاعتبارات البيئية وتقليل الانبعاثات الكربونية، بالإضافة إلى البنية التحتية والقوانين واللوائح المنظمة لعمليات النقل، تُعد من العوامل الأساسية المؤثرة في قرارات النقل."
  },
  {
    q: "يقوم وكيل الشحن بتنظيم عمليات نقل البضائع والتنسيق بين شركات النقل والجمارك والعملاء.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ فوكيل الشحن يتولى تنظيم الشحن وحجز المساحات وإعداد المستندات والتخليص الجمركي والتنسيق بين جميع الأطراف."
  },
  {
    q: "يقتصر تحليل تكاليف النقل على حساب تكلفة الوقود فقط دون النظر إلى الأجور والصيانة والتأمين والتكاليف غير المباشرة.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأنه يشمل جميع التكاليف المباشرة وغير المباشرة مثل الوقود، الأجور، الصيانة، التأمين، الرسوم، المناولة، وتكاليف التأخير."
  },
  {
    q: "يُعد معدل الالتزام بمواعيد التسليم وتكلفة النقل لكل وحدة من مؤشرات قياس أداء النقل.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ حيث تُستخدم هذه المؤشرات لقياس كفاءة وفعالية إدارة النقل."
  },
  {
    q: "يؤدي تحسين كفاءة النقل إلى زيادة تكاليف التشغيل بالضرورة وانخفاض مستوى رضا العملاء.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن تحسين كفاءة النقل يؤدي إلى العكس تماماً؛ وهو خفض التكاليف وتحقيق رضا العملاء من خلال الالتزام بمواعيد التسليم."
  },
  {
    q: "تقتصر إدارة المخزون على تخزين المنتجات دون الحاجة إلى التنبؤ بالطلب أو تحديد نقاط إعادة الطلب.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن إدارة المخزون تشمل التنبؤ بالطلب المستقبلي، ومتابعة مستويات المخزون، وإصدار أوامر شراء جديدة عند نقاط إعادة الطلب."
  },
  {
    q: "ساهمت الثورة الصناعية في زيادة الطاقة الإنتاجية وتحسين وسائل النقل وتوسيع الأسواق.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ فقد أدى اختراع الآلات البخارية وتطور المصانع والسكك الحديدية والسفن البخارية إلى زيادة الإنتاج واتساع الأسواق."
  },
  {
    q: "يُعد النقل والتخزين وإدارة المخزون من المكونات الأساسية للخدمات اللوجستية.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ وتشمل المكونات الأساسية أيضاً خدمة العملاء وتكنولوجيا المعلومات."
  },
  {
    q: "يؤدي سوء إدارة المخزون إلى زيادة احتمالات نفاد المنتجات أو تكدسها وارتفاع التكاليف.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ فزيادة المخزون ترفع تكلفة التخزين، ونقصه يؤدي إلى تعطل العمل وفقدان المبيعات."
  },
  {
    q: "لا تؤثر تكنولوجيا المعلومات في كفاءة العمليات اللوجستية أو سرعة اتخاذ القرارات.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن تكنولوجيا المعلومات تسهل تبادل المعلومات، وتزيد من دقة البيانات، وتسرّع اتخاذ القرار."
  },
  {
    q: "يساعد نظام الإنتاج في الوقت المناسب (JIT) على تقليل تكاليف الاحتفاظ بالمخزون.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ لأنه يعتمد على شراء أو إنتاج المواد الخام عند الحاجة إليها فقط، مما يقلل المخزون لأدنى مستوى ممكن."
  },
  {
    q: "تعتمد استراتيجية الدفع (Push Strategy) على انتظار طلب العميل الفعلي قبل البدء في الإنتاج.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن استراتيجية الدفع تعتمد على التنبؤ بالطلب المستقبلي وتنتج قبل طلب العميل، بينما انتظار الطلب الفعلي هو أساس استراتيجية السحب Pull Strategy."
  },
  {
    q: "تعتمد استراتيجية السحب (Pull Strategy) على الطلب الفعلي للعملاء باعتباره المحرك الأساسي للإنتاج أو الشراء.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ ففي استراتيجية السحب لا تبدأ عملية الإنتاج أو الشراء إلا بعد تلقي طلب العميل الفعلي."
  },
  {
    q: "تؤدي استراتيجية المخزون المدار بواسطة المورد (VMI) إلى تولي العميل وحده مسؤولية متابعة المخزون وتجديده.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن المورد هو من يتولى مسؤولية متابعة وإدارة وتجديد مخزون العميل تلقائيًا وليس العميل وحده."
  },
  {
    q: "تعتمد استراتيجية العبور المباشر (Cross-Docking) على نقل المنتجات من وسائل النقل الواردة إلى الصادرة دون تخزين طويل الأجل.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ حيث يعمل المستودع في هذه الاستراتيجية كنقطة عبور وفرز سريع دون تخزين طويل الأجل."
  },
  {
    q: "تتيح الخدمات اللوجستية للطرف الثالث (3PL) للمؤسسات الاستعانة بشركات متخصصة لتنفيذ بعض الأنشطة اللوجستية.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ مما يسمح للمؤسسة بالتركيز على أنشطتها الأساسية والاستفادة من خبرة الطرف الثالث."
  },
  {
    q: "من مزايا الاستعانة بمصادر خارجية زيادة السيطرة المباشرة للمؤسسة على جميع تفاصيل العمليات اليومية لمزود الخدمة.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن انخفاض مستوى السيطرة المباشرة على العمليات يُعد من عيوب الاستعانة بمصادر خارجية وليس من مزاياها."
  },
  {
    q: "يساعد تحليل SWOT على تحديد نقاط القوة والضعف والفرص والتهديدات عند إعداد الخطة الاستراتيجية.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ حيث يُستخدم تحليل SWOT لدراسة البيئة الداخلية والخارجية للمؤسسة."
  },
  {
    q: "لا تحتاج الخطط الاستراتيجية للخدمات اللوجستية إلى المتابعة والتقييم بعد بدء التنفيذ.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن المتابعة والتقييم لقياس مؤشرات الأداء واكتشاف الانحرافات تُعد من العناصر الأساسية لنجاح أي خطة استراتيجية."
  },
  {
    q: "يُعد تنويع الموردين والاحتفاظ بمخزون أمان من الأساليب المستخدمة للحد من مخاطر سلسلة الإمداد.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ لأنها تحمي المؤسسة من اضطرابات التوريد وتقلبات الطلب المفاجئة."
  },
  {
    q: "يُعد النقل الجوي أقل وسائل النقل تكلفة عند نقل الشحنات الضخمة لمسافات طويلة.",
    c: ["صح", "خطأ"],
    a: 1,
    exp: "لأن النقل الجوي تكلفته مرتفعة جداً وسعته محدودة، بينما النقل البحري هو الأقل تكلفة للشحنات الضخمة لمسافات طويلة."
  },
  {
    q: "يتميز النقل البري بالمرونة وإمكانية تقديم خدمة النقل من الباب إلى الباب.",
    c: ["صح", "خطأ"],
    a: 0,
    exp: "عبارة صحيحة؛ فالنقل البري بالشاحنات يوفر مرونة عالية في الوصول إلى معظم المواقع وتقديم خدمة من الباب إلى الباب."
  }]
        const lastYearQuestions = [{ q: "اكتب سؤال العام الماضي هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 2, exp: "الشرح هنا" }];

        const generalQuestions = [ {
q: "من فوائد اللوجستيات تحسين جودة المنتجات وزيادة الكفاءة التشغيلية.",
c: ["صح", "خطأ"],
a: 0,
exp: ""
}, //
{
q: "من مكونات الخدمات اللوجستية الأساسية: إدارة المخزون، النقل، والتخزين.",
c: ["صح", "خطأ"],
a: 0,
exp: ""
}, //
{
q: "استراتيجية الدفع (Push Strategy) تعتمد على إنتاج المنتجات بعد طلب العملاء الفعلي.",
c: ["صح", "خطأ"],
a: 1,
exp: ""
}, //
{
q: "استراتيجية السحب (Pull Strategy) تتميز بانخفاض تكاليف التخزين.",
c: ["صح", "خطأ"],
a: 0,
exp: ""
}, //
{
q: "استراتيجية المخزون المدار بواسطة المورد (VMI) تعني أن العميل هو من يدير مخزونه بنفسه.",
c: ["صح", "خطأ"],
a: 1,
exp: ""
}, //
{
q: "تركز إدارة سلسلة الإمداد على الحركة الفعلية للسلع ونقلها.",
c: ["صح", "خطأ"],
a: 1,
exp: ""
}, //
{
q: "تهدف الخدمات اللوجستية بشكل أساسي إلى تحقيق رضا العملاء وتعظيم القيمة المضافة.",
c: ["صح", "خطأ"],
a: 0,
exp: ""
}, //
{
q: "تُعد خدمة العملاء أحد مقاييس نجاح إدارة سلسلة الإمداد.",
c: ["صح", "خطأ"],
a: 0,
exp: ""
}, //
{
q: "من عيوب استراتيجية الدفع ارتفاع تكاليف التخزين واحتمال تكدس المخزون.",
c: ["صح", "خطأ"],
a: 0,
exp: ""
}, //
{
q: "من عيوب نظام JIT الاعتماد الكبير على الموردين وتأثر الإنتاج بأي تأخير في التوريد.",
c: ["صح", "خطأ"],
a: 0,
exp: ""
} 
                               ];

        const comprehensiveQuestions = [{ q: "اكتب سؤال الاختبار الشامل هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 3, exp: "الشرح هنا" }];



        let activeQuiz = [];

        let currentIndex = 0;

        let correctAnswers = 0;

        let wrongAnswers = 0;

        let hasAnswered = false;



        function startQuiz(type) {

            if (type === 'midterm') { activeQuiz = midtermQuestions; document.getElementById('quiz-title').innerText = "الميدتيرم"; }

            else if (type === 'lastYear') { activeQuiz = lastYearQuestions; document.getElementById('quiz-title').innerText = "العام الماضي"; }

            else if (type === 'general') { activeQuiz = generalQuestions; document.getElementById('quiz-title').innerText = "بنك الكويز"; }

            

            currentIndex = 0; correctAnswers = 0; wrongAnswers = 0;

            switchView('view-quiz');

            renderQuestion();

        }



        function startComprehensiveQuiz() {

            activeQuiz = comprehensiveQuestions; 

            currentIndex = 0; correctAnswers = 0; wrongAnswers = 0;

            document.getElementById('quiz-title').innerText = "الاختبار الشامل";

            switchView('view-quiz'); 

            renderQuestion(); 

        }



        function renderQuestion() {

            hasAnswered = false;

            document.getElementById('btn-next').style.display = 'none';

            document.getElementById('explanation-box').style.display = 'none';

            

            document.getElementById('val-correct').innerText = correctAnswers;

            document.getElementById('val-wrong').innerText = wrongAnswers;

            document.getElementById('val-remain').innerText = activeQuiz.length - currentIndex;

            

            let progress = (currentIndex / activeQuiz.length) * 100;

            document.getElementById('progress-bar').style.width = progress + '%';



            let currentQ = activeQuiz[currentIndex];

            if(!currentQ) return; 

            

            document.getElementById('question-text').innerText = `${currentIndex + 1}. ${currentQ.q}`;

            let container = document.getElementById('options-container');

            container.innerHTML = '';

            

            currentQ.c.forEach((choice, index) => {

                let btn = document.createElement('button');

                btn.className = 'option-btn';

                btn.innerText = choice;

                btn.onclick = () => checkAnswer(index, btn);

                container.appendChild(btn);

            });

        }



        function checkAnswer(selectedIndex, clickedBtn) {

            if (hasAnswered) return;

            hasAnswered = true;

            let currentQ = activeQuiz[currentIndex];

            let buttons = document.querySelectorAll('.option-btn');

            buttons.forEach(btn => btn.disabled = true);



            if (selectedIndex === currentQ.a) {

                clickedBtn.classList.add('correct-ans'); 

                correctAnswers++;

            } else {

                clickedBtn.classList.add('wrong-ans'); 

                buttons[currentQ.a].classList.add('correct-ans'); 

                wrongAnswers++;

            }

            

            document.getElementById('val-correct').innerText = correctAnswers;

            document.getElementById('val-wrong').innerText = wrongAnswers;

            

            let expBox = document.getElementById('explanation-box');

            expBox.innerHTML = `<strong>إضاءة:</strong> ${currentQ.exp || "الإجابة الصحيحة مظللة بالأخضر"}`;

            expBox.style.display = 'block';

            

            document.getElementById('btn-next').style.display = 'block';

        }



        function processNext() {

            currentIndex++;

            if (currentIndex < activeQuiz.length) { 

                renderQuestion(); 

            } else {

                document.getElementById('progress-bar').style.width = '100%';

                switchView('view-score');

                

                let percentage = Math.round((correctAnswers / activeQuiz.length) * 100) || 0;

                document.getElementById('score-value').innerText = percentage + '%';

                document.getElementById('score-fraction').innerText = `${correctAnswers} إجابات صحيحة من أصل ${activeQuiz.length}`;

                document.getElementById('score-circle').style.background = `conic-gradient(var(--neon-cyan) ${percentage}%, transparent 0%)`;

                

                if(percentage >= 50) fireConfetti(); 

            }

        }



        function fireConfetti() {

            var duration = 3000; 

            var end = Date.now() + duration;

            (function frame() {

                confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#00e5ff', '#ff2a75', '#ffffff'] });

                confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#00e5ff', '#ff2a75', '#ffffff'] });

                if (Date.now() < end) requestAnimationFrame(frame);

            }());

        }

    
