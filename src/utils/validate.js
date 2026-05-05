const validateStudent = (name, marks) => {
    if (!name || typeof name !== "string") {
        return "Name is required";
    }
    if (marks < 0) {
        return "Marks must be >= 0";
    }
    return null;
};

module.exports = validateStudent;