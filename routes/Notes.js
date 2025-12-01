const express = require("express");
const {
  getMyNotes,
  addNote,
  updateNote,
  deleteNote,
} = require("../controllers/notesController");

const router = express.Router();

router.get("/my", getMyNotes);
router.post("/add", addNote);
router.put("/update/:id", updateNote);
router.delete("/delete/:id", deleteNote);

module.exports = router;
