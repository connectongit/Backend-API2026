const Result = require("../Models/result");

class teacherController {
  // 📝 ADD RESULT (Only Teacher)
  static async addResult(req, res) {
    try {
      // 🔐 Role check (Important)
      if (req.user.role !== "Teacher") {
        return res.status(401).json({ message: "🚫 Access denied ! Only teachers can add results 🚫" });
      }

      const { student, subject, marks } = req.body;

      // ✅ Basic validation
      if (!student || !subject || !marks) {
        return res.status(400).json({ message: "All fields are required ⚠️" });
      }

      // 🎯 Grade logic
      let grade;
      if (marks >= 75) grade = "A 🏆";
      else if (marks >= 50) grade = "B 👍";
      else grade = "C 📘";

      const result = await Result.create({
        student,
        subject,
        marks,
        grade
      });

      res.status(201).json({
        message: "Result Added Successfully 🎉",
        result
      });

    } catch (error) {
      res.status(500).json({ message: "Server error 💥", error });
    }
  }

  // 📊 VIEW ALL RESULTS (Only Teacher)
  static async allResults(req, res) {
    try {
      // 🔐 Role check
      if (req.user.role !== "Teacher") {
        return res.status(401).json({ message: "🚫Access denied 🚫" });
      }

      const results = await Result.find()
        .populate("student", "name email"); // 👨‍🎓 Student details

      res.json(results);

    } catch (error) {
      res.status(500).json({ message: "Server error 💥", error });
    }
  }
}

module.exports = teacherController;
