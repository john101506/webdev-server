import mongoose from "mongoose";
const answerSchema = new mongoose.Schema({
  question: String,
  answer: String,
  correct: Boolean,
},
{ _id: false });
const schema = new mongoose.Schema({
  _id: String,
  quiz: { type: String, ref: "QuizModel" },
  course: { type: String, ref: "CourseModel" },
  user: { type: String, ref: "UserModel" },
  attemptNumber: Number,
  answers: [answerSchema],
  score: Number,
  submittedAt: Date,
},
{ collection: "quizAttempts" });
export default schema;
