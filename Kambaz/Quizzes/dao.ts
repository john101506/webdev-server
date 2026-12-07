import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function QuizzesDao() {
  function withIds(quiz) {
    if (!quiz.questions) return quiz;
    const questions = quiz.questions.map((question) => ({
      ...question,
      _id: question._id || uuidv4(),
      choices: (question.choices || []).map((choice) => ({
        ...choice,
        _id: choice._id || uuidv4(),
      })),
    }));
    return { ...quiz, questions };
  }
  function findQuizzesForCourse(courseId) {
    return model.find({ course: courseId });
  }
  function findQuizById(quizId) {
    return model.findById(quizId);
  }
  function createQuiz(quiz) {
    const newQuiz = { ...withIds(quiz), _id: uuidv4() };
    return model.create(newQuiz);
  }
  function updateQuiz(quizId, quizUpdates) {
    return model.updateOne({ _id: quizId }, { $set: withIds(quizUpdates) });
  }
  function deleteQuiz(quizId) {
    return model.deleteOne({ _id: quizId });
  }
  return {
    findQuizzesForCourse, findQuizById, createQuiz,
    updateQuiz, deleteQuiz,
  };
}
