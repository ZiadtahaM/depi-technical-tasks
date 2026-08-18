import csv

plan = [
    # Month 1: Foundation & Project Showcase (Focus on GitHub & LinkedIn)
    # Week 1
    ["Month 1, Week 1", "LinkedIn", "منشور", "الكشف الصادق: إعلان التحول في استراتيجية الـ personal branding والكشف عن المشاريع غير المرفوعة", "دعوة للتفاعل حول نوع المشروع المفضل", "استخدام النص المقترح في pasted_content.txt"],
    ["Month 1, Week 1", "GitHub", "رفع مشروع", "رفع 3-4 مشاريع (Project 1-4) مع READMEs احترافية", "لا يوجد", "اختيار المشاريع الأكثر إثارة للإعجاب وتنوعًا"],
    ["Month 1, Week 1", "Freelance Platforms (General)", "تحديث الملف الشخصي", "تحديث ملفات خمسات ومستقل ونفذلي (الصورة، النبذة، المهارات)", "لا يوجد", "توحيد المعلومات مع LinkedIn"],
    # Week 2
    ["Month 1, Week 2", "LinkedIn", "منشور", "Project Spotlight: تفاصيل المشروع الأول المرفوع على GitHub (Full-Stack)", "دعوة لزيارة المشروع على GitHub", "صور/فيديوهات، شرح التقنيات، التحديات"],
    ["Month 1, Week 2", "GitHub", "رفع مشروع", "رفع 3-4 مشاريع (Project 5-8) مع READMEs احترافية", "لا يوجد", "التأكد من جودة الـ READMEs"],
    ["Month 1, Week 2", "Freelance Platforms (Specific)", "تقديم عروض", "البدء في تقديم عروض على مشاريع صغيرة (Landing Pages) على خمسات ونفذلي", "لا يوجد", "التركيز على مشاريع بناء التقييمات"],
    # Week 3
    ["Month 1, Week 3", "LinkedIn", "منشور", "Skill Deep Dive: أهمية الـ Problem Solving في تطوير البرمجيات (بالاستناد لتجربة الـ Competitive Programming)", "دعوة لمشاركة تجاربهم في حل المشكلات", "أمثلة من LeetCode/Codeforces"],
    ["Month 1, Week 3", "GitHub", "رفع مشروع", "رفع 3-4 مشاريع (Project 9-12) مع READMEs احترافية", "لا يوجد", "التركيز على مشاريع AI/Network Security إن وجدت"],
    ["Month 1, Week 3", "Freelance Platforms (General)", "بحث", "البحث عن مشاريع متوسطة (Full-Stack) على مستقل و Freelancer", "لا يوجد", "فهم متطلبات السوق"],
    # Week 4
    ["Month 1, Week 4", "LinkedIn", "منشور", "الخبرات الأكاديمية: كيف ساهمت Route Academy و IEEE في صقل مهاراتي كـ Full-Stack Developer", "دعوة للنقاش حول أهمية التعليم المستمر", "التركيز على المهارات المكتسبة"],
    ["Month 1, Week 4", "GitHub", "رفع مشروع", "رفع 3-4 مشاريع (Project 13-16) مع READMEs احترافية", "لا يوجد", "الانتهاء من رفع معظم المشاريع"],
    ["Month 1, Week 4", "Freelance Platforms (Specific)", "تقديم عروض", "تقديم عروض مخصصة على مستقل و Freelancer", "لا يوجد", "تخصيص العرض لكل مشروع"],

    # Month 2: Content Deep Dive & Community Engagement (Focus on LinkedIn, Blog, & Networking)
    # Week 5
    ["Month 2, Week 1", "LinkedIn", "منشور", "Multi-Skilled Developer: كيف أجمع بين Full-Stack, AI, و Network Security لتقديم حلول شاملة", "دعوة للتواصل لمشاريع تتطلب مهارات متعددة", "أمثلة عملية لتكامل المهارات"],
    ["Month 2, Week 1", "Blog/Medium", "مقال", "دليل شامل لتصميم صفحات الهبوط عالية التحويل (مع أمثلة من مشاريعك)", "لا يوجد", "إعادة استخدام محتوى من مشاريعك"],
    ["Month 2, Week 1", "Community Engagement", "تفاعل", "التعليق على 5-10 منشورات لقادة الفكر في مجالاتك على LinkedIn", "لا يوجد", "تعليقات هادفة تضيف قيمة"],
    # Week 6
    ["Month 2, Week 2", "LinkedIn", "منشور", "Project Spotlight: تفاصيل المشروع الرابع المرفوع على GitHub (AI/ML)", "دعوة لزيارة المشروع على GitHub", "التركيز على جانب الذكاء الاصطناعي"],
    ["Month 2, Week 2", "Freelance Platforms (General)", "متابعة", "متابعة عروض المشاريع السابقة والرد على استفسارات العملاء", "لا يوجد", "الحفاظ على التواصل"],
    ["Month 2, Week 2", "Networking", "تواصل", "إرسال 5-10 طلبات تواصل مخصصة لـ Recruiters في شركات التكنولوجيا", "لا يوجد", "رسالة مخصصة تبرز نقاط القوة"],
    # Week 7
    ["Month 2, Week 3", "LinkedIn", "منشور", "Secure Development: أفضل ممارسات تأمين تطبيقات الـ Full-Stack (بالاستناد لخبرة CCNA)", "دعوة للنقاش حول تحديات الأمن السيبراني", "نصائح عملية"],
    ["Month 2, Week 3", "Blog/Medium", "مقال", "كيف يمكن للذكاء الاصطناعي تحسين صفحات الهبوط؟ (دراسة حالة)", "لا يوجد", "دمج مهارات AI و Landing Pages"],
    ["Month 2, Week 3", "Community Engagement", "تفاعل", "المشاركة في نقاشات مجموعات LinkedIn ذات الصلة", "لا يوجد", "تقديم رؤى قيمة"],
    # Week 8
    ["Month 2, Week 4", "LinkedIn", "منشور", "Data-Driven Development: كيف استخدم تحليل البيانات لتحسين تجربة المستخدم في تطبيقات الويب", "دعوة لمشاركة تجاربهم", "أمثلة من مشاريع IEEE"],
    ["Month 2, Week 4", "GitHub", "رفع مشروع", "رفع المشاريع المتبقية (إن وجدت) أو تحسين READMEs للمشاريع الحالية", "لا يوجد", "الانتهاء من مرحلة الرفع"],
    ["Month 2, Week 4", "Freelance Platforms (Toptal/PeoplePerHour)", "التقديم", "البدء في عملية التقديم على Toptal أو PeoplePerHour (إذا كنت مؤهلاً)", "لا يوجد", "الاستعداد لعملية الفحص الصارمة"],

    # Month 3: Authority Building & Monetization (Focus on Deeper Content, Consulting, & Advanced Freelancing)
    # Week 9
    ["Month 3, Week 1", "LinkedIn", "منشور", "Case Study: تحليل معمق لمشروع Full-Stack مع دمج AI (المشكلة، الحل، النتائج)", "دعوة للتواصل لمشاريع مماثلة", "التركيز على القيمة التجارية"],
    ["Month 3, Week 1", "Blog/Medium", "مقال", "تحديات بناء حلول برمجية آمنة: دروس مستفادة من مشاريع حقيقية", "لا يوجد", "محتوى متخصص"],
    ["Month 3, Week 1", "Consulting/Training", "تخطيط", "تحديد موضوعات محتملة لورش عمل أو استشارات (مثلاً: تأمين تطبيقات الويب)", "لا يوجد", "البحث عن فرص"],
    # Week 10
    ["Month 3, Week 2", "LinkedIn", "منشور", "Problem Solving Masterclass: تطبيق مبادئ البرمجة التنافسية في تطوير البرمجيات المعقدة", "دعوة لمشاركة تحدياتهم البرمجية", "أمثلة عملية"],
    ["Month 3, Week 2", "Freelance Platforms (General)", "تحسين", "تحليل أداء العروض والملف الشخصي، وتعديل الاستراتيجية بناءً على النتائج", "لا يوجد", "التعلم من التجربة"],
    ["Month 3, Week 2", "Networking", "تواصل", "التواصل مع 5-10 من قادة الصناعة أو المديرين التنفيذيين في مجالات اهتمامك", "لا يوجد", "بناء علاقات استراتيجية"],
    # Week 11
    ["Month 3, Week 3", "LinkedIn", "منشور", "Behind the Scenes: رحلتي في ALX Software Internship وكيف صقلت مهاراتي في Agile و Scrum", "دعوة للنقاش حول منهجيات العمل", "التركيز على الجانب العملي"],
    ["Month 3, Week 3", "Blog/Medium", "مقال", "مقارنة بين أطر عمل Full-Stack: Node.js vs. Python (مع التركيز على نقاط القوة والضعف)", "لا يوجد", "محتوى مقارن"],
    ["Month 3, Week 3", "Digital Products", "تخطيط", "تحديد فكرة لمنتج رقمي محتمل (مثل قالب Landing Page أو مكون Angular)", "لا يوجد", "بدء التفكير في مصادر دخل إضافية"],
    # Week 12
    ["Month 3, Week 4", "LinkedIn", "منشور", "Open for Business: كيف يمكن لمهاراتي المتعددة (Full-Stack, AI, Security) أن تدعم مشروعك القادم؟", "دعوة مباشرة للمشاريع/الاستشارات", "منشور تسويقي مباشر"],
    ["Month 3, Week 4", "Freelance Platforms (General)", "تقييم", "مراجعة شاملة للتقدم المحرز في العمل الحر، وتحديد الأهداف للشهر القادم", "لا يوجد", "تقييم الأداء"],
    ["Month 3, Week 4", "Overall Review", "مراجعة", "مراجعة شاملة للخطة، وتقييم الأداء، وتحديد الخطوات التالية للنمو المستمر", "لا يوجد", "تعديل الخطة حسب الحاجة"]
]

csv_file = 'content_schedule_90_days.csv'
csv_columns = ['Day/Week', 'Platform', 'Content Type', 'Topic', 'Call to Action', 'Notes']

with open(csv_file, 'w', newline='', encoding='utf-8') as f:
    writer = csv.writer(f)
    writer.writerow(csv_columns)
    writer.writerows(plan)

print(f'CSV file {csv_file} created successfully.')


