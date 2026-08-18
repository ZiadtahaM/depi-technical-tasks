
import csv

# Define the content types and their primary platforms
content_types = {
    "Project Showcase (GitHub & LinkedIn)": {
        "platforms": ["GitHub", "LinkedIn"],
        "description": "عرض تفصيلي لمشاريعك، مع التركيز على المشكلة، الحل، التقنيات، والنتائج. يجب أن يكون كل مشروع قصة نجاح."
    },
    "Thought Leadership Article (LinkedIn Articles & Blog)": {
        "platforms": ["LinkedIn Articles", "Personal Blog"],
        "description": "مقالات متعمقة حول تقاطع خبراتك (AI, Security, Data Analysis) مع صفحات الهبوط وحلول الويب."
    },
    "Tutorial/How-To Guide (LinkedIn, Blog)": {
        "platforms": ["LinkedIn", "Personal Blog"],
        "description": "دروس عملية وشروحات لتقنيات أو حلول لمشكلات شائعة في تطوير الويب وصفحات الهبوط."
    },
    "Industry Insights/Trends (LinkedIn Posts)": {
        "platforms": ["LinkedIn"],
        "description": "تحليلات ورؤى حول أحدث الاتجاهات في مجالاتك، وكيف تؤثر على صفحات الهبوط وحلول الويب."
    },
    "Personal Story/Journey (LinkedIn Posts)": {
        "platforms": ["LinkedIn"],
        "description": "مشاركة رحلتك، التحديات، والدروس المستفادة لبناء تواصل إنساني."
    },
    "Freelance Platform Profile Update/Optimization": {
        "platforms": ["Fiverr", "Mostaql", "PeoplePerHour", "Freelancer", "Toptal", "Nafazly"],
        "description": "تحديث وتحسين ملفاتك الشخصية على منصات العمل الحر، إضافة مشاريع جديدة، وطلب شهادات."
    },
    "Freelance Project Bidding/Application": {
        "platforms": ["Fiverr", "Mostaql", "PeoplePerHour", "Freelancer", "Toptal", "Nafazly"],
        "description": "تقديم عروض لمشاريع ذات صلة بصفحات الهبوط وحلول الويب، مع عروض مخصصة."
    },
    "Networking/Community Engagement": {
        "platforms": ["LinkedIn Groups", "Reddit", "Discord", "Stack Overflow", "Industry Events"],
        "description": "المشاركة النشطة في المجتمعات المتخصصة، الإجابة على الأسئلة، والتواصل مع المؤثرين."
    },
    "Client Outreach/Follow-up": {
        "platforms": ["Email", "LinkedIn DM"],
        "description": "التواصل المباشر مع العملاء المحتملين أو متابعة العملاء السابقين لفرص جديدة."
    }
}

# Define the schedule for 90 days (3 months)
schedule = []

for day in range(1, 91):
    # Daily activities
    daily_activities = [
        {"Type": "Networking/Community Engagement", "Frequency": "Daily", "Details": "تفاعل مع 3-5 منشورات/أسئلة في مجالاتك على LinkedIn/Reddit/Stack Overflow.", "Focus": "بناء العلاقات والمصداقية", "platforms": content_types["Networking/Community Engagement"]["platforms"]},
        {"Type": "Freelance Project Bidding/Application", "Frequency": "Daily", "Details": "تقديم عرضين على الأقل لمشاريع ذات صلة بصفحات الهبوط/حلول الويب على منصات العمل الحر.", "Focus": "تحقيق الدخل المباشر", "platforms": content_types["Freelance Project Bidding/Application"]["platforms"]},
    ]

    # Weekly activities
    if day % 7 == 1: # Start of each week
        weekly_activities = [
            {"Type": "Thought Leadership Article (LinkedIn Articles & Blog)", "Frequency": "Weekly", "Details": "كتابة مقال متعمق (500-1000 كلمة) حول تقاطع خبراتك مع صفحات الهبوط/حلول الويب.", "Focus": "إظهار الخبرة العميقة", "platforms": content_types["Thought Leadership Article (LinkedIn Articles & Blog)"]["platforms"]},
            {"Type": "Freelance Platform Profile Update/Optimization", "Frequency": "Weekly", "Details": "مراجعة وتحديث ملفاتك الشخصية على منصة عمل حر واحدة (بالتناوب).", "Focus": "جذب المشاريع", "platforms": content_types["Freelance Platform Profile Update/Optimization"]["platforms"]},
            {"Type": "Client Outreach/Follow-up", "Frequency": "Weekly", "Details": "التواصل مع 2-3 عملاء محتملين (من خلال LinkedIn أو البريد الإلكتروني).", "Focus": "توليد العملاء المحتملين", "platforms": content_types["Client Outreach/Follow-up"]["platforms"]},
        ]
        daily_activities.extend(weekly_activities)

    # Bi-weekly activities
    if day % 14 == 1: # Every two weeks
        bi_weekly_activities = [
            {"Type": "Tutorial/How-To Guide (LinkedIn, Blog)", "Frequency": "Bi-weekly", "Details": "إنشاء دليل عملي أو شرح تقني (فيديو قصير أو منشور مفصل).", "Focus": "تقديم قيمة تعليمية", "platforms": content_types["Tutorial/How-To Guide (LinkedIn, Blog)"]["platforms"]},
        ]
        daily_activities.extend(bi_weekly_activities)

    # Monthly activities
    if day % 30 == 1: # Start of each month
        monthly_activities = [
            {"Type": "Project Showcase (GitHub & LinkedIn)", "Frequency": "Monthly", "Details": "رفع مشروع جديد أو تحديث مشروع قائم على GitHub وإنشاء منشور مفصل على LinkedIn عنه.", "Focus": "بناء محفظة أعمال قوية", "platforms": content_types["Project Showcase (GitHub & LinkedIn)"]["platforms"]},
            {"Type": "Personal Story/Journey (LinkedIn Posts)", "Frequency": "Monthly", "Details": "مشاركة جانب من رحلتك الشخصية أو تحدي واجهته وكيف تغلبت عليه.", "Focus": "بناء تواصل إنساني", "platforms": content_types["Personal Story/Journey (LinkedIn Posts)"]["platforms"]},
        ]
        daily_activities.extend(monthly_activities)

    # Add a general industry insights post a few times a week
    if day % 2 == 0: # Every other day
        daily_activities.append({"Type": "Industry Insights/Trends (LinkedIn Posts)", "Frequency": "Every other day", "Details": "مشاركة رؤية سريعة أو تعليق على خبر صناعية جديدة.", "Focus": "البقاء على اطلاع", "platforms": content_types["Industry Insights/Trends (LinkedIn Posts)"]["platforms"]})

    for activity in daily_activities:
        schedule.append({
            "Day": day,
            "Activity Type": activity["Type"],
            "Platforms": ", ".join(activity["platforms"]) if isinstance(activity["platforms"], list) else activity["platforms"],
            "Details": activity["Details"],
            "Focus": activity["Focus"]
        })

# Write to CSV
csv_file = "content_schedule_90_days_detailed.csv"
csv_columns = ["Day", "Activity Type", "Platforms", "Details", "Focus"]

with open(csv_file, 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=csv_columns)
    writer.writeheader()
    for data in schedule:
        writer.writerow(data)

print(f"Detailed 90-day content schedule saved to {csv_file}")


