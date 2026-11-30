# موقع علي سمير صافي: دليل النشر

موقع ثابت ثنائي اللغة (العربية والإنجليزية)، فيه مدونة تُدار من صفحة `/admin`، ونموذج تواصل يصل إلى بريدك.

## محتوى المجلد
- `index.html`: الموقع كاملًا (الرئيسية، المشاريع، نبذة، المدونة، تواصل). المحتوى من سيرتك الذاتية داخل الملف في قسم `content (from CV)`.
- `assets/`: صورتك، وشعارات الأدوات في `logos/`، و`uploads/` لصور المقالات.
- `content/blog/ar` و`content/blog/en`: المقالات كملفات Markdown.
- `build.cjs`: يجمع المقالات في `content/posts.json` تلقائيًا عند كل نشر.
- `admin/`: صفحة الإدارة (Decap CMS).

## خطوات النشر (حوالي 15 دقيقة)
1. **GitHub:** أنشئ مستودعًا جديدًا باسم `personal-website` في حسابك `AliSamirSafi1`، وارفع إليه كل محتويات هذا المجلد (زر "Add file" ثم "Upload files").
   إن اخترت اسمًا آخر للمستودع، عدّل السطر `repo:` في `admin/config.yml`.
2. **Netlify:** ادخل app.netlify.com بحساب GitHub، ثم Add new site ← Import an existing project ← اختر المستودع. الإعدادات تُقرأ تلقائيًا من `netlify.toml`. اضغط Deploy.
3. **تسجيل الدخول لصفحة الإدارة:**
   - في GitHub: Settings ← Developer settings ← OAuth Apps ← New OAuth App.
     - Homepage URL: رابط موقعك على Netlify.
     - Authorization callback URL: `https://api.netlify.com/auth/done`
   - انسخ Client ID وأنشئ Client Secret.
   - في Netlify: Site configuration ← Access & security ← OAuth ← Install provider ← GitHub، والصق القيمتين.
   - ادخل `رابط-موقعك/admin` وسجّل الدخول بـ GitHub. اكتب المقال بالعربية، وبدّل إلى الإنجليزية من أعلى المحرر، ثم Publish. يظهر المقال في الموقع خلال دقيقة تقريبًا.
4. **استقبال رسائل التواصل:** بعد أول نشر يظهر النموذج "contact" في Netlify ← Forms. فعّل الإشعارات من Forms ← Form notifications ← Add notification ← Email notification واكتب بريدك.
5. **اسم نطاق (اختياري):** Netlify ← Domain management ← Add a domain.

## تعديلات سريعة

- تغيير الصورة: استبدل `assets/profile.jpg`.
- إضافة مشروع: أضف عنصرًا إلى قائمة `PROJECTS` في `index.html`.

## الإعجابات والتعليقات في المقالات
- **الإعجابات:** تعمل تلقائيًا بعد النشر على Netlify عبر الدالة `netlify/functions/likes.mjs`، وتُحفظ الأعداد مجانًا في Netlify Blobs. لا تحتاج أي إعداد.
- **التعليقات (Giscus):** مجانية وتُحفظ في GitHub Discussions، ويسجّل الزائر دخوله بحساب GitHub ليعلّق.
  1. اجعل المستودع عامًا (Public)، وفعّل Discussions من Settings ← Features.
  2. ثبّت تطبيق giscus من github.com/apps/giscus على المستودع.
  3. ادخل giscus.app، واكتب اسم المستودع، واختر الفئة Announcements، وانسخ قيمتي `data-repo-id` و`data-category-id`.
  4. ضعهما في `index.html` داخل `const GISCUS = {...}` مكان `repoId` و`categoryId`.

## صفحات المشاريع وصورها
- كل مشروع له صفحة مستقلة برابط مثل `#project-hr-attrition`.
- لإضافة صور لمشروع: ضع الصور في مجلد `assets/projects/` ثم اكتب مساراتها في حقل `imgs` للمشروع داخل قائمة `PROJECTS` في `index.html`، مثل:
  `imgs:["assets/projects/hr-1.png","assets/projects/hr-2.png"]`
  الصورة الأولى تصبح الغلاف الرئيسي، والباقي تظهر كصور مصغّرة.
- لتعديل الأدوات المستخدمة: عدّل حقل `tools` لكل مشروع. الأدوات التي لها شعار: Power BI وExcel وPython وR وRStudio وSPSS وTableau وPyCharm وZoho.
- لوحات Power BI تُعرض داخل صفحة المشروع تلقائيًا بعد النشر.
