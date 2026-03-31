const express = require("express");
const mongoose = require("mongoose");
const Student = require("../models/Student");

const router = express.Router();

const normalizePayload = (body) => {
  const skills =
    typeof body.skills === "string"
      ? body.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      : Array.isArray(body.skills)
        ? body.skills.map((skill) => String(skill).trim()).filter(Boolean)
        : [];

  return {
    name: body.name,
    email: body.email,
    course: body.course,
    college: body.college,
    skills,
    bio: body.bio,
    github: body.github,
    linkedin: body.linkedin,
  };
};

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch student portfolios." });
  }
});

router.get("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid student id." });
  }

  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch the student record." });
  }
});

router.post("/", async (req, res) => {
  try {
    const student = await Student.create(normalizePayload(req.body));
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({
      message: error.message || "Unable to create the student portfolio.",
    });
  }
});

router.put("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid student id." });
  }

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      normalizePayload(req.body),
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(400).json({
      message: error.message || "Unable to update the student portfolio.",
    });
  }
});

router.delete("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid student id." });
  }

  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found." });
    }

    res.status(200).json({ message: "Student portfolio deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete the student portfolio." });
  }
});

module.exports = router;

