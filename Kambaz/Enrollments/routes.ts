import EnrollmentsDao from "./dao";
export default function EnrollmentRoutes(app, db) {
  const dao = EnrollmentsDao(db);
  const resolveUserId = (req, res) => {
    let { uid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return null;
      }
      uid = currentUser._id;
    }
    return uid;
  };
  const enrollIntoCourse = (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    dao.enrollUserInCourse(uid, req.params.cid);
    res.sendStatus(200);
  };
  const unenrollFromCourse = (req, res) => {
    const uid = resolveUserId(req, res);
    if (!uid) return;
    dao.unenrollUserFromCourse(uid, req.params.cid);
    res.sendStatus(200);
  };
  app.post("/api/users/:uid/courses/:cid", enrollIntoCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollFromCourse);
}
