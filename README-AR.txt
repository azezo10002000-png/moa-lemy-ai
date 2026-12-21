معلّمي الذكي - دليل التشغيل والنشر

محتويات المشروع:
- server.js: خادم Node.js يتصل بواجهة OpenAI Responses API.
- package.json: إعدادات المشروع.
- public/index.html: واجهة التطبيق.
- .env.example: أسماء إعدادات البيئة فقط، ولا يحتوي على مفتاح حقيقي.
- .gitignore: يمنع رفع مجلدات وملفات محلية حساسة.

مهم جدًا:
1) لا ترسل مفتاح OpenAI API في المحادثة.
2) لا تضع المفتاح داخل index.html أو أي ملف ترفعه إلى GitHub.
3) أضف OPENAI_API_KEY كـ Secret / Environment Variable في منصة الاستضافة فقط.
4) أضف OPENAI_MODEL وحدد اسم نموذج متاح في حساب OpenAI API لديك. لا تفترض أن كل النماذج متاحة لكل الحسابات.
5) استخدام OpenAI API قد يترتب عليه رسوم منفصلة عن اشتراك ChatGPT.

التشغيل المحلي:
- يلزم Node.js 18 أو أحدث.
- نفّذ: npm install
- عيّن متغيرات البيئة OPENAI_API_KEY و OPENAI_MODEL.
- نفّذ: npm start
- افتح: http://localhost:3000

النشر:
- ارفع محتويات هذا المجلد إلى مستودع GitHub.
- أنشئ Web Service على منصة استضافة تدعم Node.js.
- Build Command: npm install
- Start Command: npm start
- أضف OPENAI_API_KEY و OPENAI_MODEL في Environment Variables لدى الاستضافة.
- لا ترفع ملف .env ولا تضع المفتاح في GitHub.

هذه نسخة أولية تعليمية. قبل فتحها للجمهور، أضف تسجيل دخول وحدود استخدام ومراقبة للتكلفة وحماية من إساءة الاستخدام.
