const { students, getNextId } = require("../data/studentData");
const validateStudent = require("../utils/validate");


exports.createStudent = (req, res) => {
    const { name, marks } = req.body;

    const error = validateStudent(name, marks);
    if (error) return res.status(400).json({ message: error });

    const student = {
        id: getNextId(),
        name,
        marks
    };

    students.push(student);
    res.status(201).json(student);
};




exports.getStudents = (req, res) => {
    res.json(students);
};




exports.updateStudent = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, marks } = req.body;

    const student = students.find(s => s.id === id);
    if (!student) return res.status(404).json({ message: "Not found" });

    const error = validateStudent(name, marks);
    if (error) return res.status(400).json({ message: error });

    student.name = name;
    student.marks = marks;

    res.json(student);
};




exports.deleteStudent = (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);
    if (index === -1) return res.status(404).json({ message: "Not found" });

    students.splice(index, 1);
    res.json({ message: "Deleted" });
};