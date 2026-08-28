
require("dotenv").config();

const { createClient } = require("@supabase/supabase-js");
const questions = require("./questions");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

async function uploadQuestions() {
  console.log(`📚 ${questions.length} questions found...`);

  const formattedQuestions = questions.map((q) => ({
    question: q.question,
    option_a: q.options[0],
    option_b: q.options[1],
    option_c: q.options[2],
    option_d: q.options[3],
    correct_answer: q.correctAnswer
  }));

  const { data, error } = await supabase
    .from("questions")
    .insert(formattedQuestions)
    .select();

  if (error) {
    console.error("❌ Upload error:");
    console.error(error);
    return;
  }

  console.log(`✅ Successfully uploaded ${data.length} questions!`);
}

uploadQuestions();
