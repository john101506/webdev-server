import QuizzesDao from "./dao";
export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const findQuizzesForCourse = async (req, res) => {
    const quizzes = await dao.findQuizzesForCourse(req.params.courseId);
    res.json(quizzes);
  };
  const createQuizForCourse = async (req, res) => {
    const created = await dao.createQuiz({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(created);
  };
  const findQuizById = async (req, res) => {
    const quiz = await dao.findQuizById(req.params.quizId);
    res.json(quiz);
  };
  const updateQuiz = async (req, res) => {
    await dao.updateQuiz(req.params.quizId, req.body);
    const quiz = await dao.findQuizById(req.params.quizId);
    res.json(quiz);
  };
  const deleteQuiz = async (req, res) => {
    const status = await dao.deleteQuiz(req.params.quizId);
    res.send(status);
  };
  app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:courseId/quizzes", createQuizForCourse);
  app.get("/api/quizzes/:quizId", findQuizById);
  app.put("/api/quizzes/:quizId", updateQuiz);
  app.delete("/api/quizzes/:quizId", deleteQuiz);
}
