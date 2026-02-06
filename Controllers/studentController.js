const Result = require("../Models/result");

class StudentController {
    // Student apna result dekhega
    static async myResults(req,res) {
        try {
            // role check
            if (req.user.role !== "user") {
                return res.status(403).json({ message: "Access Denied"});
            }
            const results = await Result.find({
                student : req.user.userId
            });
            res.json(results);
        } catch (error) {
            console.log(error)
            res.status(500).json({ message : "Server Error",});
        }
    }
}
module.exports = StudentController;