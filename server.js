import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "معلّمي الذكي" });
});

app.post("/api/tutor", async (req, res) => {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL;

    if (!apiKey) {
      return res.status(503).json({
        error: "لم يتم إعداد مفتاح الذكاء الاصطناعي على الخادم بعد."
      });
    }
    if (!model) {
      return res.status(503).json({
        error: "لم يتم تحديد OPENAI_MODEL على الخادم. اختر نموذجًا متاحًا في حساب API."
      });
    }

    const { question, grade, track, subject } = req.body || {};
    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({ error: "اكتب سؤالك أولًا." });
    }

    const instructions = [
      "أنت معلّم مساعد باللغة العربية لطلاب المرحلة الثانوية في مصر، مع مراعاة نظام البكالوريا المصرية عند ملاءمة ذلك.",
      "اشرح ببساطة وبالتدرج، واستخدم أمثلة قصيرة، ولا تفترض معلومات غير مؤكدة.",
      "إذا كان السؤال ناقصًا فاطلب توضيحًا واحدًا. شجّع الطالب على الفهم ولا تكتفِ بإعطاء الإجابة النهائية في المسائل.",
      `الصف: ${String(grade || "غير محدد").slice(0, 80)}`,
      `المسار: ${String(track || "غير محدد").slice(0, 80)}`,
      `المادة: ${String(subject || "غير محددة").slice(0, 80)}`
    ].join("\n");

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        instructions,
        input: question.trim()
      })
    });

    const data = await response.json();
    if (!response.ok) {
      const message = data?.error?.message || "تعذر الحصول على إجابة من خدمة الذكاء الاصطناعي.";
      return res.status(response.status).json({ error: message });
    }

    const answer = (data.output || [])
      .flatMap(item => item.content || [])
      .filter(part => part.type === "output_text")
      .map(part => part.text)
      .join("\n")
      .trim();

    res.json({ answer: answer || "لم تصل إجابة نصية. حاول مرة أخرى." });
  } catch (error) {
    console.error("Tutor error:", error);
    res.status(500).json({ error: "حدث خطأ في الخادم. حاول مرة أخرى." });
  }
});

app.listen(PORT, () => {
  console.log(`Moalemy AI is running on port ${PORT}`);
});
