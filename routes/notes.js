import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../controller/noteController.js";

const router = express.Router();

router.get("/", authMiddleware, getNotes);

router.post("/", authMiddleware, createNote);

router.put("/:id", authMiddleware, updateNote);

router.delete("/:id", authMiddleware, deleteNote);

export default router;