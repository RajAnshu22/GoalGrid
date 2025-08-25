// const express = require('express');
// const Task = require('../models/Task');
// const auth = require('../middleware/auth');
// const router = express.Router();

// // All routes are protected with auth middleware
// router.use(auth);

// // GET /api/tasks - Get user's tasks
// router.get('/', async (req, res) => {
//   try {
//     const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 });
//     res.json(tasks);
//   } catch (error) {
//     console.error('Get tasks error:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // POST /api/tasks - Create new task
// router.post('/', async (req, res) => {
//   try {
//     const { title, description } = req.body;

//     if (!title || title.trim() === '') {
//       return res.status(400).json({ message: 'Title is required' });
//     }

//     const task = new Task({
//       title: title.trim(),
//       description: description?.trim() || '',
//       userId: req.user._id
//     });

//     await task.save();
//     res.status(201).json(task);
//   } catch (error) {
//     console.error('Create task error:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // PUT /api/tasks/:id - Update task
// router.put('/:id', async (req, res) => {
//   try {
//     const { title, description, completed } = req.body;
    
//     const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
//     if (!task) {
//       return res.status(404).json({ message: 'Task not found' });
//     }

//     // Update fields if provided
//     if (title !== undefined) {
//       if (!title || title.trim() === '') {
//         return res.status(400).json({ message: 'Title cannot be empty' });
//       }
//       task.title = title.trim();
//     }
    
//     if (description !== undefined) {
//       task.description = description?.trim() || '';
//     }
    
//     if (completed !== undefined) {
//       task.completed = Boolean(completed);
//     }

//     await task.save();
//     res.json(task);
//   } catch (error) {
//     console.error('Update task error:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // DELETE /api/tasks/:id - Delete task
// router.delete('/:id', async (req, res) => {
//   try {
//     const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
//     if (!task) {
//       return res.status(404).json({ message: 'Task not found' });
//     }

//     res.json({ message: 'Task deleted successfully' });
//   } catch (error) {
//     console.error('Delete task error:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;




const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const router = express.Router();

// All routes are protected with auth middleware
router.use(auth);

// GET /api/tasks - Get user's tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/tasks - Create new task
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }

    const task = new Task({
      title: title.trim(),
      description: description?.trim() || '',
      userId: req.user._id
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/tasks/:id - Update task
router.put('/:id', async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Update fields if provided
    if (title !== undefined) {
      if (!title || title.trim() === '') {
        return res.status(400).json({ message: 'Title cannot be empty' });
      }
      task.title = title.trim();
    }
    
    if (description !== undefined) {
      task.description = description?.trim() || '';
    }
    
    if (completed !== undefined) {
      const wasCompleted = task.completed;
      task.completed = Boolean(completed);
      
      // Set or clear completedAt timestamp
      if (task.completed && !wasCompleted) {
        task.completedAt = new Date();
      } else if (!task.completed && wasCompleted) {
        task.completedAt = null;
      }
    }

    await task.save();
    res.json(task);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;