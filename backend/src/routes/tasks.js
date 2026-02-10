import { Router } from "express";
import { body, validationResult } from "express-validator";
import Task from "../models/Task.js";
import authMiddleware from "../middleware/auth.js";

const router = Router();

router.use(authMiddleware);

router.get("/", async (req, res, next) => {
  try {
    const { q, status } = req.query;
    const filters = { user: req.user.id };

    if (status) {
      filters.status = status;
    }

    if (q) {
      filters.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }

    const tasks = await Task.find(filters).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (error) {
    return next(error);
  }
});

router.post(
  "/",
  [
    body("title").trim().isLength({ min: 2 }),
    body("description").optional().trim(),
    body("status").optional().isIn(["todo", "in-progress", "done"]),
    body("dueDate").optional().isISO8601().toDate(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const task = await Task.create({
        user: req.user.id,
        title: req.body.title,
        description: req.body.description || "",
        status: req.body.status || "todo",
        dueDate: req.body.dueDate || null,
      });

      return res.status(201).json(task);
    } catch (error) {
      return next(error);
    }
  }
);

router.get("/:id", async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json(task);
  } catch (error) {
    return next(error);
  }
});

router.put(
  "/:id",
  [
    body("title").optional().trim().isLength({ min: 2 }),
    body("description").optional().trim(),
    body("status").optional().isIn(["todo", "in-progress", "done"]),
    body("dueDate").optional().isISO8601().toDate(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const updates = {};
      if (req.body.title !== undefined) updates.title = req.body.title;
      if (req.body.description !== undefined) updates.description = req.body.description;
      if (req.body.status !== undefined) updates.status = req.body.status;
      if (req.body.dueDate !== undefined) updates.dueDate = req.body.dueDate;

      const task = await Task.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id },
        { $set: updates },
        { new: true }
      );

      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }

      return res.json(task);
    } catch (error) {
      return next(error);
    }
  }
);

router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.json({ message: "Task deleted" });
  } catch (error) {
    return next(error);
  }
});

export default router;
