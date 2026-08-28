require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api");
const fs = require("fs");
const { createClient } = require("@supabase/supabase-js");
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Vista Quiz Bot is running!");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`🌐 Web server running on port ${PORT}`);
});
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

let questions = [];

async function loadQuestions() {
  const { data, error } = await supabase
    .from("questions")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("❌ Failed to load questions:", error);
    process.exit(1);
  }

  questions = data.map((q) => ({
    question: q.question,
    options: [
      q.option_a,
      q.option_b,
      q.option_c,
      q.option_d
    ],
    correctAnswer: q.correct_answer
  }));

  console.log(`📚 Loaded ${questions.length} questions from Supabase`);
}
const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: {
    interval: 1000,
    params: {
      timeout: 10
    }
  },
  request: {
    family: 4
  }
});

console.log("🤖 Telegram Quiz Bot is running...");
console.log(`📚 Loaded ${questions.length} questions`);

// User progress
const userProgress = new Map();

function getProgress(userId) {
  if (!userProgress.has(userId)) {
    userProgress.set(userId, {
      currentQuestion: 0,
      score: 0,
      answered: false
    });
  }

  return userProgress.get(userId);
}

function getQuestionKeyboard(question) {
  return {
    inline_keyboard: [
      [
        {
          text: question.options[0],
          callback_data: "A"
        }
      ],
      [
        {
          text: question.options[1],
          callback_data: "B"
        }
      ],
      [
        {
          text: question.options[2],
          callback_data: "C"
        }
      ],
      [
        {
          text: question.options[3],
          callback_data: "D"
        }
      ]
    ]
  };
}
async function sendQuestion(chatId, userId) {
  const progress = getProgress(userId);

  if (progress.currentQuestion >= questions.length) {
    const resultText = `
🏁 QUIZ FINISHED!

👤 Score: ${progress.score}/${questions.length}
📊 Percentage: ${(
      (progress.score / questions.length) *
      100
    ).toFixed(1)}%

🎉 Quiz xumurteetta!

/quiz - Quiz irra deebi'i jalqabi
`;

await saveRecord(userId, progress.score);    
    await bot.sendMessage(chatId, resultText);

    userProgress.delete(userId);
    return;
  }

  const question = questions[progress.currentQuestion];

  const text = `
📝 GAAFFII ${progress.currentQuestion + 1}/${questions.length}

${question.question}

━━━━━━━━━━━━━━
🏆 Score: ${progress.score}
━━━━━━━━━━━━━━

👇 Deebii sirrii filadhu:
`;

  progress.answered = false;

  await bot.sendMessage(chatId, text, {
    reply_markup: getQuestionKeyboard(question)
  });
}

async function saveRecord(userId, score) {
  try {
    const chat = await bot.getChat(userId);

    const { error } = await supabase
      .from("records")
      .insert({
        telegram_user_id: userId,
        username: chat.username || null,
        score: score,
        total_questions: questions.length
      });

    if (error) {
      console.error("❌ Failed to save record:", error);
      return;
    }

    console.log(
      `✅ Record saved: User ${userId}, Score ${score}/${questions.length}`
    );
  } catch (error) {
    console.error("❌ Record error:", error.message);
  }
}

// /start
bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;

  await bot.sendMessage(
    chatId,
    `
👋 Baga nagaan dhuftan!

🤖 Computer Science Exit Exam Quiz Bot

📚 Total Questions: ${questions.length}

Quiz jalqabuuf:
/quiz
`
  );
});

// /quiz
bot.onText(/\/quiz/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;

  userProgress.set(userId, {
    currentQuestion: 0,
    score: 0,
    answered: false
  });

  await bot.sendMessage(
    chatId,
    `🚀 Quiz jalqabame!\n\n📚 Gaaffii ${questions.length} qabda.`
  );

  await sendQuestion(chatId, userId);
});

// Answer handler
bot.on("callback_query", async (callbackQuery) => {
  const message = callbackQuery.message;
  const chatId = message.chat.id;
  const userId = callbackQuery.from.id;
  const answer = callbackQuery.data;

  const progress = getProgress(userId);

  if (progress.answered) {
    await bot.answerCallbackQuery(callbackQuery.id, {
      text: "⚠️ Deebii kana duraan filatteetta!",
      show_alert: true
    });
    return;
  }

  if (progress.currentQuestion >= questions.length) {
    await bot.answerCallbackQuery(callbackQuery.id, {
      text: "Quiz xumurameera!",
      show_alert: true
    });
    return;
  }

  progress.answered = true;

  const question = questions[progress.currentQuestion];
  const isCorrect = answer === question.correctAnswer;

  if (isCorrect) {
    progress.score++;

    await bot.answerCallbackQuery(callbackQuery.id, {
      text: "✅ Sirrii!",
      show_alert: false
    });
  } else {
    await bot.answerCallbackQuery(callbackQuery.id, {
      text: `❌ Dogoggora! Deebiin sirrii: ${question.correctAnswer}`,
      show_alert: false
    });
  }

  // Disable old buttons
  try {
    await bot.editMessageReplyMarkup(
      { inline_keyboard: [] },
      {
        chat_id: chatId,
        message_id: message.message_id
      }
    );
  } catch (error) {
    console.log("Button update error:", error.message);
  }

  progress.currentQuestion++;

  // Next question after 1 second
  setTimeout(() => {
    sendQuestion(chatId, userId).catch((error) => {
      console.log("Send question error:", error.message);
    });
  }, 1000);
});

// Error handlers
bot.on("polling_error", (error) => {
  console.error("❌ Polling error:", error);
});

bot.on("error", (error) => {
  console.log("❌ Bot error:", error.message);
});
loadQuestions();
