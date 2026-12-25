
export default async function handler(req, res)  {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "طريقة الطلب غير مسموحة." });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({
        error: "مفتاح Gemini غير موجود في إعدادات الخادم."
      });
    }

    const { question, grade, track, subject } = req.body || {};

    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({ error: "اكتب سؤالك أولًا." });
    }

    const prompt = `
أنت معلّم مساعد باللغة العربية لطلاب المرحلة الثانوية في مصر.
راعِ نظام البكالوريا المصرية.
اشرح ببساطة وبالتدرج، واستخدم أمثلة قصيرة.
شجّع الطالب على الفهم ولا تكتفِ بالإجابة النهائية.
الصف: ${grade || "غير محدد"}
المسار: ${track || "غير محدد"}
المادة: ${subject || "غير محددة"}

سؤال الطالب:
${question.trim()}
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "تعذر الاتصال بخدمة Gemini."
      });
    }

    const answer = data?.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("\n")
      .trim();

    return res.status(200).json({
      answer: answer || "لم تصل إجابة. حاول مرة أخرى."
    });

  } catch (error) {
    console.error("Gemini error:", error);
    return res.status(500).json({
      error: "حدث خطأ في الخادم. حاول مرة أخرى."
    });
  }
}
