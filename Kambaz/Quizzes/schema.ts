import mongoose from "mongoose";
const choiceSchema = new mongoose.Schema({
  _id: String,
  text: String,
  correct: { type: Boolean, default: false },
});
const questionSchema = new mongoose.Schema({
  _id: String,
  type: {
    type: String,
    enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_IN_BLANK"],
    default: "MULTIPLE_CHOICE",
  },
  title: String,
  points: Number,
  question: String,
  choices: [choiceSchema],
  correctAnswer: Boolean,
  possibleAnswers: [String],
});
const schema = new mongoose.Schema({
  _id: String,
  course: { type: String, ref: "CourseModel" },
  title: { type: String, default: "Unnamed Quiz" },
  description: String,
  quizType: {
    type: String,
    enum: ["GRADED_QUIZ", "PRACTICE_QUIZ", "GRADED_SURVEY", "UNGRADED_SURVEY"],
    default: "GRADED_QUIZ",
  },
  assignmentGroup: {
    type: String,
    enum: ["QUIZZES", "EXAMS", "ASSIGNMENTS", "PROJECT"],
    default: "QUIZZES",
  },
  shuffleAnswers: { type: Boolean, default: true },
  timeLimit: { type: Number, default: 20 },
  multipleAttempts: { type: Boolean, default: false },
  howManyAttempts: { type: Number, default: 1 },
  showCorrectAnswers: String,
  accessCode: { type: String, default: "" },
  oneQuestionAtATime: { type: Boolean, default: true },
  webcamRequired: { type: Boolean, default: false },
  lockQuestionsAfterAnswering: { type: Boolean, default: false },
  due: String,
  available: String,
  until: String,
  published: { type: Boolean, default: false },
  questions: [questionSchema],
},
{ collection: "quizzes" });
export default schema;
