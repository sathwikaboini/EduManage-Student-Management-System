const express = require("express");
const router = express.Router();
const Result = require("../models/Result");

// Add a result
router.post("/", async (req, res) => {
  try {
    if (req.body.obtainedMarks > req.body.totalMarks) {
      return res.status(400).json({
        message: "Obtained marks cannot exceed total marks",
      });
    }

    const result = new Result(req.body);
    await result.save();
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all results
router.get("/", async (req, res) => {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a result
router.put("/:id", async (req, res) => {
  try {
    if (
      req.body.obtainedMarks !== undefined &&
      req.body.totalMarks !== undefined &&
      req.body.obtainedMarks > req.body.totalMarks
    ) {
      return res.status(400).json({
        message: "Obtained marks cannot exceed total marks",
      });
    }

    const result = await Result.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!result) {
      return res.status(404).json({ message: "Result not found" });
    }

    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a result
router.delete("/:id", async (req, res) => {
  try {
    const result = await Result.findByIdAndDelete(req.params.id);

    if (!result) {
      return res.status(404).json({ message: "Result not found" });
    }

    res.json({ message: "Result deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
