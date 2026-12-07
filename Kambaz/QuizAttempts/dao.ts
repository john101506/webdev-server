import model from "./model";
import { v4 as uuidv4 } from "uuid";
export default function QuizAttemptsDao() {
  function countAttempts(quizId, userId) {
    return model.countDocuments({ quiz: quizId, user: userId });
  }
  function createAttempt(attempt) {
    const newAttempt = { ...attempt, _id: uuidv4() };
    return model.create(newAttempt);
  }
  function findLatestAttempt(quizId, userId) {
    return model
      .findOne({ quiz: quizId, user: userId })
      .sort({ attemptNumber: -1 });
  }
  function findAttemptsForCourse(courseId, userId) {
    return model
      .find({ course: courseId, user: userId })
      .sort({ attemptNumber: -1 });
  }
  return {
    countAttempts, createAttempt, findLatestAttempt, findAttemptsForCourse,
  };
}
