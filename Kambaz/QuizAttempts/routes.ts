import QuizAttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";
export default function QuizAttemptRoutes(app) {
  const dao = QuizAttemptsDao();
  const quizzesDao = QuizzesDao();
  const isCorrect = (question, answer) => {
    if (answer === undefined || answer === null || answer === "") return false;
    if (question.type === "MULTIPLE_CHOICE") {
      const correctChoice = question.choices.find((choice) => choice.correct);
      return !!correctChoice && correctChoice._id === answer;
    }
    if (question.type === "TRUE_FALSE") {
      return String(question.correctAnswer) === answer;
    }
    if (question.type === "FILL_IN_BLANK") {
      return question.possibleAnswers.some(
        (possible) => possible.toLowerCase() === answer.toLowerCase());
    }
    return false;
  };
  const grade = (quiz, submitted) => {
    const answers = quiz.questions.map((question) => {
      const found = (submitted || []).find(
        (a) => a.question === question._id);
      const answer = found ? String(found.answer) : "";
      return {
        question: question._id,
        answer,
        correct: isCorrect(question, answer),
      };
    });
    const score = quiz.questions.reduce(
      (total, question, index) =>
        answers[index].correct ? total + (question.points || 0) : total,
      0);
    return { answers, score };
  };
  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const quiz = await quizzesDao.findQuizById(req.params.quizId);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    const { answers, score } = grade(quiz, req.body.answers);
    if (currentUser.role !== "STUDENT") {
      res.json({ quiz: quiz._id, answers, score, submittedAt: new Date() });
      return;
    }
    const taken = await dao.countAttempts(quiz._id, currentUser._id);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (taken >= allowed) {
      res.status(403).json({ message: "No attempts remaining" });
      return;
    }
    const attempt = await dao.createAttempt({
      quiz: quiz._id,
      course: quiz.course,
      user: currentUser._id,
      attemptNumber: taken + 1,
      answers,
      score,
      submittedAt: new Date(),
    });
    res.json(attempt);
  };
  const findLatestAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempt = await dao.findLatestAttempt(
      req.params.quizId, currentUser._id);
    res.json(attempt);
  };
  const findLatestAttemptsForCourse = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const attempts = await dao.findAttemptsForCourse(
      req.params.courseId, currentUser._id);
    const latest = [];
    for (const attempt of attempts) {
      if (!latest.some((a) => a.quiz === attempt.quiz)) {
        latest.push(attempt);
      }
    }
    res.json(latest);
  };
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
  app.get("/api/quizzes/:quizId/attempts/latest", findLatestAttempt);
  app.get("/api/courses/:courseId/quiz-attempts", findLatestAttemptsForCourse);
}
