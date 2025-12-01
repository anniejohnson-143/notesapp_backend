const Note = require("../models/Note");

exports.getMyNotes = async (req, res) => {
  const userId = req.headers.token;
  const notes = await Note.find({ userId });
  res.json(notes);
};

exports.addNote = async (req, res) => {
  const userId = req.headers.token;
  const { text } = req.body;

  const note = new Note({ userId, text });
  await note.save();
  res.json({ message: "Note added" });
};

exports.updateNote = async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;

  await Note.findByIdAndUpdate(id, { text });
  res.json({ message: "Note updated" });
};

exports.deleteNote = async (req, res) => {
  const { id } = req.params;
  await Note.findByIdAndDelete(id);
  res.json({ message: "Note deleted" });
};
