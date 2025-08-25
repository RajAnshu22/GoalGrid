// // import { useState, useEffect } from 'react';
// // import NavBar from '../components/NavBar.';
// // import api from '../lib/api';











// import { useState, useEffect } from 'react';
// import NavBar from '../components/NavBar.';
// import api from '../lib/api';

// const TodoApp = () => {
//   const [tasks, setTasks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
//   const [editingTask, setEditingTask] = useState(null);
//   const [darkMode, setDarkMode] = useState(() => {
//     const saved = localStorage.getItem('darkMode');
//     return saved ? JSON.parse(saved) : false;
//   });

//   // Form state
//   const [newTask, setNewTask] = useState({
//     title: '',
//     description: ''
//   });

//   // Edit form state
//   const [editForm, setEditForm] = useState({
//     title: '',
//     description: ''
//   });

//   const user = JSON.parse(localStorage.getItem('user'));

//   // Toggle dark mode
//   const toggleDarkMode = () => {
//     const newDarkMode = !darkMode;
//     setDarkMode(newDarkMode);
//     localStorage.setItem('darkMode', JSON.stringify(newDarkMode));
//   };

//   // Helper function to format date and time
//   const formatDateTime = (dateString) => {
//     if (!dateString) return null;
//     const date = new Date(dateString);
//     return {
//       date: date.toLocaleDateString('en-US', { 
//         year: 'numeric', 
//         month: 'short', 
//         day: 'numeric' 
//       }),
//       time: date.toLocaleTimeString('en-US', { 
//         hour: '2-digit', 
//         minute: '2-digit',
//         hour12: true 
//       })
//     };
//   };

//   // Fetch tasks
//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const fetchTasks = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get('/api/tasks');
//       setTasks(response.data);
//       setError('');
//     } catch (error) {
//       setError('Failed to load tasks');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreateTask = async (e) => {
//     e.preventDefault();
//     if (!newTask.title.trim()) return;
//     try {
//       const response = await api.post('/api/tasks', newTask);
//       setTasks([response.data, ...tasks]);
//       setNewTask({ title: '', description: '' });
//       setError('');
//     } catch {
//       setError('Failed to create task');
//     }
//   };

//   const handleToggleComplete = async (taskId, completed) => {
//     try {
//       const response = await api.put(`/api/tasks/${taskId}`, { completed: !completed });
//       setTasks(tasks.map(t => (t._id === taskId ? response.data : t)));
//       setError('');
//     } catch {
//       setError('Failed to update task');
//     }
//   };

//   const handleDeleteTask = async (taskId) => {
//     if (!window.confirm('Are you sure?')) return;
//     try {
//       await api.delete(`/api/tasks/${taskId}`);
//       setTasks(tasks.filter(t => t._id !== taskId));
//       setError('');
//     } catch {
//       setError('Failed to delete task');
//     }
//   };

//   const handleEditTask = (task) => {
//     setEditingTask(task._id);
//     setEditForm({ title: task.title, description: task.description || '' });
//   };

//   const handleUpdateTask = async (taskId) => {
//     if (!editForm.title.trim()) return;
//     try {
//       const response = await api.put(`/api/tasks/${taskId}`, editForm);
//       setTasks(tasks.map(t => (t._id === taskId ? response.data : t)));
//       setEditingTask(null);
//       setEditForm({ title: '', description: '' });
//       setError('');
//     } catch {
//       setError('Failed to update task');
//     }
//   };

//   const handleCancelEdit = () => {
//     setEditingTask(null);
//     setEditForm({ title: '', description: '' });
//   };

//   // Filtering
//   const filteredTasks = tasks.filter(t =>
//     filter === 'completed' ? t.completed :
//     filter === 'pending' ? !t.completed : true
//   );

//   const taskCounts = {
//     all: tasks.length,
//     completed: tasks.filter(t => t.completed).length,
//     pending: tasks.filter(t => !t.completed).length
//   };

//   if (loading) {
//     return (
//       <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
//         <NavBar user={user} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
//         <div className={`flex items-center justify-center h-64 text-xl ${
//           darkMode ? 'text-gray-400' : 'text-gray-600'
//         }`}>
//           Loading tasks...
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
//       <NavBar user={user} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

//       <div className="max-w-7xl mx-auto p-4 sm:p-6">
//         {error && (
//           <div className={`mb-4 p-3 border rounded ${
//             darkMode 
//               ? 'bg-red-900 border-red-700 text-red-300' 
//               : 'bg-red-100 border-red-400 text-red-700'
//           }`}>
//             {error}
//           </div>
//         )}

//         {/* Add task - Mobile optimized */}
//         <div className={`rounded-lg shadow-md p-4 sm:p-6 mb-6 ${
//           darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'
//         }`}>
//           <h2 className={`text-lg sm:text-xl font-semibold mb-4 ${
//             darkMode ? 'text-white' : 'text-gray-900'
//           }`}>
//             Add New Task
//           </h2>
//           <form onSubmit={handleCreateTask} className="space-y-4">
//             <input
//               type="text"
//               value={newTask.title}
//               onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
//               placeholder="Task title *"
//               className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 text-sm sm:text-base ${
//                 darkMode 
//                   ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
//                   : 'bg-white border-gray-300 text-gray-900'
//               }`}
//               required
//             />
//             <textarea
//               value={newTask.description}
//               onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
//               placeholder="Task description (optional)"
//               rows="3"
//               className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 resize-none text-sm sm:text-base ${
//                 darkMode 
//                   ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
//                   : 'bg-white border-gray-300 text-gray-900'
//               }`}
//             />
//             <button
//               type="submit"
//               disabled={!newTask.title.trim()}
//               className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 text-sm sm:text-base font-medium"
//             >
//               Add Task
//             </button>
//           </form>
//         </div>

//         {/* Filters - Mobile responsive */}
//         <div className={`rounded-lg shadow-md p-4 mb-6 ${
//           darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'
//         }`}>
//           <div className="flex flex-col sm:flex-row gap-2">
//             {['all', 'pending', 'completed'].map((key) => (
//               <button
//                 key={key}
//                 onClick={() => setFilter(key)}
//                 className={`px-4 py-2 rounded-md font-medium transition text-sm sm:text-base ${
//                   filter === key
//                     ? 'bg-blue-600 text-white'
//                     : darkMode
//                     ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                 }`}
//               >
//                 {key.charAt(0).toUpperCase() + key.slice(1)} ({taskCounts[key]})
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Tasks as cards - Responsive grid */}
//         {filteredTasks.length === 0 ? (
//           <div className={`p-6 sm:p-8 text-center rounded-lg shadow-md ${
//             darkMode 
//               ? 'bg-gray-800 text-gray-400 border border-gray-700' 
//               : 'bg-white text-gray-500'
//           }`}>
//             <div className="text-sm sm:text-base">
//               {filter === 'all'
//                 ? 'No tasks yet. Add one above!'
//                 : filter === 'completed'
//                 ? 'No completed tasks yet.'
//                 : 'No pending tasks.'}
//             </div>
//           </div>
//         ) : (
//           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//             {filteredTasks.map((task) => (
//               <div
//                 key={task._id}
//                 className={`p-4 sm:p-5 rounded-2xl shadow-md transition-transform hover:scale-[1.02] ${
//                   darkMode
//                     ? task.completed
//                       ? 'bg-green-900 border border-green-700'
//                       : 'bg-gray-800 border border-gray-700'
//                     : task.completed
//                     ? 'bg-green-50 border border-green-200'
//                     : 'bg-white border border-gray-200'
//                 }`}
//               >
//                 {editingTask === task._id ? (
//                   <div className="space-y-3">
//                     <input
//                       type="text"
//                       value={editForm.title}
//                       onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
//                       className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 text-sm ${
//                         darkMode 
//                           ? 'bg-gray-700 border-gray-600 text-white' 
//                           : 'bg-white border-gray-300 text-gray-900'
//                       }`}
//                     />
//                     <textarea
//                       value={editForm.description}
//                       onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
//                       rows="2"
//                       className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 resize-none text-sm ${
//                         darkMode 
//                           ? 'bg-gray-700 border-gray-600 text-white' 
//                           : 'bg-white border-gray-300 text-gray-900'
//                       }`}
//                     />
//                     <div className="flex gap-2">
//                       <button
//                         onClick={() => handleUpdateTask(task._id)}
//                         disabled={!editForm.title.trim()}
//                         className="flex-1 sm:flex-none bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50 text-xs sm:text-sm"
//                       >
//                         Save
//                       </button>
//                       <button
//                         onClick={handleCancelEdit}
//                         className="flex-1 sm:flex-none bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 text-xs sm:text-sm"
//                       >
//                         Cancel
//                       </button>
//                     </div>
//                   </div>
//                 ) : (
//                   <>
//                     <h3
//                       className={`text-base sm:text-lg font-semibold leading-tight ${
//                         task.completed 
//                           ? darkMode 
//                             ? 'line-through text-gray-400' 
//                             : 'line-through text-gray-500'
//                           : darkMode 
//                             ? 'text-white' 
//                             : 'text-gray-800'
//                       }`}
//                     >
//                       {task.title}
//                     </h3>
//                     {task.description && (
//                       <p
//                         className={`mt-2 text-sm leading-relaxed ${
//                           task.completed 
//                             ? darkMode 
//                               ? 'line-through text-gray-500' 
//                               : 'line-through text-gray-400'
//                             : darkMode 
//                               ? 'text-gray-300' 
//                               : 'text-gray-600'
//                         }`}
//                       >
//                         {task.description}
//                       </p>
//                     )}

//                     <span
//                       className={`inline-block mt-3 px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${
//                         task.completed
//                           ? darkMode 
//                             ? 'bg-green-800 text-green-300' 
//                             : 'bg-green-200 text-green-800'
//                           : darkMode 
//                             ? 'bg-yellow-800 text-yellow-300' 
//                             : 'bg-yellow-200 text-yellow-800'
//                       }`}
//                     >
//                       {task.completed ? 'Completed' : 'Pending'}
//                     </span>

//                     {/* Date and Time Information */}
//                     <div className={`mt-3 space-y-1 pt-3 ${
//                       darkMode ? 'border-t border-gray-700' : 'border-t border-gray-100'
//                     }`}>
//                       <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                         <span className="font-medium">Created:</span>{' '}
//                         {(() => {
//                           const created = formatDateTime(task.createdAt);
//                           return (
//                             <div className="sm:inline">
//                               <span className="block sm:inline">{created.date}</span>
//                               <span className="block sm:inline sm:ml-1">at {created.time}</span>
//                             </div>
//                           );
//                         })()}
//                       </div>
//                       {task.completed && task.completedAt && (
//                         <div className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
//                           <span className="font-medium">Completed:</span>{' '}
//                           {(() => {
//                             const completed = formatDateTime(task.completedAt);
//                             return (
//                               <div className="sm:inline">
//                                 <span className="block sm:inline">{completed.date}</span>
//                                 <span className="block sm:inline sm:ml-1">at {completed.time}</span>
//                               </div>
//                             );
//                           })()}
//                         </div>
//                       )}
//                     </div>

//                     {/* Action buttons - Mobile optimized */}
//                     <div className="mt-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-2 sm:gap-0">
//                       <button
//                         onClick={() => handleToggleComplete(task._id, task.completed)}
//                         className={`px-3 py-2 rounded-lg text-sm font-medium transition order-2 sm:order-1 ${
//                           task.completed
//                             ? darkMode 
//                               ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
//                               : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                             : 'bg-blue-500 text-white hover:bg-blue-600'
//                         }`}
//                       >
//                         {task.completed ? 'Mark Pending' : 'Mark Completed'}
//                       </button>
//                       <div className="flex gap-3 sm:gap-2 order-1 sm:order-2">
//                         <button
//                           onClick={() => handleEditTask(task)}
//                           className={`flex-1 sm:flex-none text-sm font-medium py-1 ${
//                             darkMode 
//                               ? 'text-blue-400 hover:text-blue-300' 
//                               : 'text-blue-600 hover:text-blue-800'
//                           }`}
//                         >
//                           Edit
//                         </button>
//                         <button
//                           onClick={() => handleDeleteTask(task._id)}
//                           className={`flex-1 sm:flex-none text-sm font-medium py-1 ${
//                             darkMode 
//                               ? 'text-red-400 hover:text-red-300' 
//                               : 'text-red-600 hover:text-red-800'
//                           }`}
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TodoApp;











// import { useState, useEffect } from 'react';
// import NavBar from '../components/NavBar.';
// import api from '../lib/api';


// const TodoApp = () => {
//   const [tasks, setTasks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
//   const [editingTask, setEditingTask] = useState(null);
//   const [darkMode, setDarkMode] = useState(() => {
//     const saved = localStorage.getItem('darkMode');
//     return saved ? JSON.parse(saved) : false;
//   });

//   // Form state
//   const [newTask, setNewTask] = useState({
//     title: '',
//     description: ''
//   });

//   // Edit form state
//   const [editForm, setEditForm] = useState({
//     title: '',
//     description: ''
//   });

//   const user = JSON.parse(localStorage.getItem('user'));

//   // Toggle dark mode
//   const toggleDarkMode = () => {
//     const newDarkMode = !darkMode;
//     setDarkMode(newDarkMode);
//     localStorage.setItem('darkMode', JSON.stringify(newDarkMode));
//   };

//   // Helper function to format date and time
//   const formatDateTime = (dateString) => {
//     if (!dateString) return null;
//     const date = new Date(dateString);
//     return {
//       date: date.toLocaleDateString('en-US', { 
//         year: 'numeric', 
//         month: 'short', 
//         day: 'numeric' 
//       }),
//       time: date.toLocaleTimeString('en-US', { 
//         hour: '2-digit', 
//         minute: '2-digit',
//         hour12: true 
//       })
//     };
//   };

//   // Fetch tasks
//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const fetchTasks = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get('/api/tasks');
//       setTasks(response.data);
//       setError('');
//     } catch (error) {
//       setError('Failed to load tasks');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCreateTask = async (e) => {
//     e.preventDefault();
//     if (!newTask.title.trim()) return;
//     try {
//       const response = await api.post('/api/tasks', newTask);
//       setTasks([response.data, ...tasks]);
//       setNewTask({ title: '', description: '' });
//       setError('');
//     } catch {
//       setError('Failed to create task');
//     }
//   };

//   const handleToggleComplete = async (taskId, completed) => {
//     try {
//       const response = await api.put(`/api/tasks/${taskId}`, { completed: !completed });
//       setTasks(tasks.map(t => (t._id === taskId ? response.data : t)));
//       setError('');
//     } catch {
//       setError('Failed to update task');
//     }
//   };

//   const handleDeleteTask = async (taskId) => {
//     if (!window.confirm('Are you sure?')) return;
//     try {
//       await api.delete(`/api/tasks/${taskId}`);
//       setTasks(tasks.filter(t => t._id !== taskId));
//       setError('');
//     } catch {
//       setError('Failed to delete task');
//     }
//   };

//   const handleEditTask = (task) => {
//     setEditingTask(task._id);
//     setEditForm({ title: task.title, description: task.description || '' });
//   };

//   const handleUpdateTask = async (taskId) => {
//     if (!editForm.title.trim()) return;
//     try {
//       const response = await api.put(`/api/tasks/${taskId}`, editForm);
//       setTasks(tasks.map(t => (t._id === taskId ? response.data : t)));
//       setEditingTask(null);
//       setEditForm({ title: '', description: '' });
//       setError('');
//     } catch {
//       setError('Failed to update task');
//     }
//   };

//   const handleCancelEdit = () => {
//     setEditingTask(null);
//     setEditForm({ title: '', description: '' });
//   };

//   // Filtering
//   const filteredTasks = tasks.filter(t =>
//     filter === 'completed' ? t.completed :
//     filter === 'pending' ? !t.completed : true
//   );

//   const taskCounts = {
//     all: tasks.length,
//     completed: tasks.filter(t => t.completed).length,
//     pending: tasks.filter(t => !t.completed).length
//   };

//   if (loading) {
//     return (
//       <div className={`min-h-screen ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
//         <NavBar user={user} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
//         <div className={`flex items-center justify-center h-64 text-xl ${
//           darkMode ? 'text-gray-400' : 'text-gray-600'
//         }`}>
//           <div className="animate-pulse">Loading tasks...</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`min-h-screen ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
//       <NavBar user={user} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

//       <div className="max-w-7xl mx-auto p-4 sm:p-6">
//         {error && (
//           <div className={`mb-6 p-4 border rounded-xl shadow-lg backdrop-blur-sm ${
//             darkMode 
//               ? 'bg-red-950/80 border-red-800 text-red-300' 
//               : 'bg-red-50 border-red-200 text-red-700'
//           }`}>
//             <div className="flex items-center gap-2">
//               <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//               </svg>
//               {error}
//             </div>
//           </div>
//         )}

//         {/* Add task - Enhanced design */}
//         <div className={`rounded-2xl shadow-xl backdrop-blur-sm border p-6 mb-8 transition-all duration-300 hover:shadow-2xl ${
//           darkMode 
//             ? 'bg-gray-900/80 border-gray-700 shadow-gray-900/50' 
//             : 'bg-white/90 border-gray-200 shadow-gray-200/50'
//         }`}>
//           <div className="flex items-center gap-3 mb-6">
//             <div className={`p-2 rounded-xl ${darkMode ? 'bg-blue-600' : 'bg-blue-100'}`}>
//               <svg className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//               </svg>
//             </div>
//             <h2 className={`text-xl sm:text-2xl font-bold ${
//               darkMode ? 'text-white' : 'text-gray-900'
//             }`}>
//               Add New Task
//             </h2>
//           </div>
//           <form onSubmit={handleCreateTask} className="space-y-5">
//             <div className="relative">
//               <input
//                 type="text"
//                 value={newTask.title}
//                 onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
//                 placeholder="Task title *"
//                 className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-sm sm:text-base transition-all duration-200 ${
//                   darkMode 
//                     ? 'bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:bg-gray-800' 
//                     : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
//                 }`}
//                 required
//               />
//             </div>
//             <div className="relative">
//               <textarea
//                 value={newTask.description}
//                 onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
//                 placeholder="Task description (optional)"
//                 rows="4"
//                 className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-sm sm:text-base transition-all duration-200 ${
//                   darkMode 
//                     ? 'bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:bg-gray-800' 
//                     : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
//                 }`}
//               />
//             </div>
//             <button
//               type="submit"
//               disabled={!newTask.title.trim()}
//               className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
//             >
//               <span className="flex items-center gap-2">
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//                 </svg>
//                 Add Task
//               </span>
//             </button>
//           </form>
//         </div>

//         {/* Filters - Enhanced design */}
//         <div className={`rounded-2xl shadow-xl backdrop-blur-sm border p-6 mb-8 transition-all duration-300 ${
//           darkMode 
//             ? 'bg-gray-900/80 border-gray-700 shadow-gray-900/50' 
//             : 'bg-white/90 border-gray-200 shadow-gray-200/50'
//         }`}>
//           <div className="flex items-center gap-3 mb-4">
//             <div className={`p-2 rounded-xl ${darkMode ? 'bg-purple-600' : 'bg-purple-100'}`}>
//               <svg className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-purple-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
//               </svg>
//             </div>
//             <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//               Filter Tasks
//             </h3>
//           </div>
//           <div className="flex flex-col sm:flex-row gap-3">
//             {['all', 'pending', 'completed'].map((key, index) => {
//               const icons = ['📝', '⏳', '✅'];
//               return (
//                 <button
//                   key={key}
//                   onClick={() => setFilter(key)}
//                   className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 text-sm sm:text-base transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl ${
//                     filter === key
//                       ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-blue-500/25'
//                       : darkMode
//                       ? 'bg-gray-800/80 text-gray-300 hover:bg-gray-700 border border-gray-600'
//                       : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
//                   }`}
//                 >
//                   <span className="flex items-center gap-2">
//                     <span>{icons[index]}</span>
//                     {key.charAt(0).toUpperCase() + key.slice(1)} ({taskCounts[key]})
//                   </span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Tasks as cards - Enhanced design */}
//         {filteredTasks.length === 0 ? (
//           <div className={`p-8 sm:p-12 text-center rounded-2xl shadow-xl backdrop-blur-sm border transition-all duration-300 ${
//             darkMode 
//               ? 'bg-gray-900/80 border-gray-700 shadow-gray-900/50' 
//               : 'bg-white/90 border-gray-200 shadow-gray-200/50'
//           }`}>
//             <div className={`mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>
//               <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
//               </svg>
//             </div>
//             <div className={`text-lg sm:text-xl font-semibold ${
//               darkMode ? 'text-gray-400' : 'text-gray-500'
//             }`}>
//               {filter === 'all'
//                 ? '📝 No tasks yet. Add one above!'
//                 : filter === 'completed'
//                 ? '✅ No completed tasks yet.'
//                 : '⏳ No pending tasks.'}
//             </div>
//             <p className={`mt-2 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
//               {filter === 'all' ? 'Start organizing your day by creating your first task!' : 
//                'Tasks will appear here when you have some.'}
//             </p>
//           </div>
//         ) : (
//           <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//             {filteredTasks.map((task, index) => (
//               <div
//                 key={task._id}
//                 className={`group p-6 rounded-2xl shadow-xl backdrop-blur-sm border transition-all duration-300 hover:shadow-2xl hover:scale-105 animate-in slide-in-from-bottom-4 ${
//                   darkMode
//                     ? task.completed
//                       ? 'bg-emerald-950/80 border-emerald-800 shadow-emerald-900/30'
//                       : 'bg-gray-900/80 border-gray-700 shadow-gray-900/50'
//                     : task.completed
//                     ? 'bg-emerald-50/80 border-emerald-200 shadow-emerald-200/50'
//                     : 'bg-white/90 border-gray-200 shadow-gray-200/50'
//                 }`}
//                 style={{ animationDelay: `${index * 100}ms` }}
//               >
//                 {editingTask === task._id ? (
//                   <div className="space-y-4">
//                     <input
//                       type="text"
//                       value={editForm.title}
//                       onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
//                       className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all duration-200 ${
//                         darkMode 
//                           ? 'bg-gray-800/50 border-gray-600 text-white focus:bg-gray-800' 
//                           : 'bg-white border-gray-300 text-gray-900 focus:bg-gray-50'
//                       }`}
//                     />
//                     <textarea
//                       value={editForm.description}
//                       onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
//                       rows="3"
//                       className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-sm transition-all duration-200 ${
//                         darkMode 
//                           ? 'bg-gray-800/50 border-gray-600 text-white focus:bg-gray-800' 
//                           : 'bg-white border-gray-300 text-gray-900 focus:bg-gray-50'
//                       }`}
//                     />
//                     <div className="flex gap-3">
//                       <button
//                         onClick={() => handleUpdateTask(task._id)}
//                         disabled={!editForm.title.trim()}
//                         className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:transform-none shadow-lg"
//                       >
//                         ✅ Save
//                       </button>
//                       <button
//                         onClick={handleCancelEdit}
//                         className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
//                       >
//                         ❌ Cancel
//                       </button>
//                     </div>
//                   </div>
//                 ) : (
//                   <>
//                     {/* Task status indicator */}
//                     <div className="flex items-start justify-between mb-4">
//                       <div className={`p-2 rounded-xl ${
//                         task.completed
//                           ? darkMode ? 'bg-emerald-800' : 'bg-emerald-100'
//                           : darkMode ? 'bg-amber-800' : 'bg-amber-100'
//                       }`}>
//                         <span className={`text-lg ${
//                           task.completed
//                             ? darkMode ? 'text-emerald-300' : 'text-emerald-600'
//                             : darkMode ? 'text-amber-300' : 'text-amber-600'
//                         }`}>
//                           {task.completed ? '✅' : '⏳'}
//                         </span>
//                       </div>
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
//                           task.completed
//                             ? darkMode 
//                               ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-700' 
//                               : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
//                             : darkMode 
//                               ? 'bg-amber-900/50 text-amber-300 border border-amber-700' 
//                               : 'bg-amber-100 text-amber-700 border border-amber-200'
//                         }`}
//                       >
//                         {task.completed ? 'Completed' : 'Pending'}
//                       </span>
//                     </div>

//                     <h3
//                       className={`text-lg sm:text-xl font-bold leading-tight mb-3 ${
//                         task.completed 
//                           ? darkMode 
//                             ? 'line-through text-gray-400' 
//                             : 'line-through text-gray-500'
//                           : darkMode 
//                             ? 'text-white' 
//                             : 'text-gray-800'
//                       }`}
//                     >
//                       {task.title}
//                     </h3>
//                     {task.description && (
//                       <p
//                         className={`text-sm leading-relaxed mb-4 ${
//                           task.completed 
//                             ? darkMode 
//                               ? 'line-through text-gray-500' 
//                               : 'line-through text-gray-400'
//                             : darkMode 
//                               ? 'text-gray-300' 
//                               : 'text-gray-600'
//                         }`}
//                       >
//                         {task.description}
//                       </p>
//                     )}

//                     {/* Date and Time Information - Enhanced */}
//                     <div className={`mt-4 p-4 rounded-xl border-2 border-dashed space-y-2 ${
//                       darkMode ? 'border-gray-700 bg-gray-800/30' : 'border-gray-200 bg-gray-50/50'
//                     }`}>
//                       <div className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
//                         <div className="flex items-center gap-2 mb-1">
//                           <span className="text-blue-500">🕒</span>
//                           <span className="font-semibold">Created:</span>
//                         </div>
//                         {(() => {
//                           const created = formatDateTime(task.createdAt);
//                           return (
//                             <div className="pl-6 space-y-1">
//                               <div className="flex items-center gap-1">
//                                 <span className="text-xs">📅</span>
//                                 <span>{created.date}</span>
//                               </div>
//                               <div className="flex items-center gap-1">
//                                 <span className="text-xs">⏰</span>
//                                 <span>{created.time}</span>
//                               </div>
//                             </div>
//                           );
//                         })()}
//                       </div>
//                       {task.completed && task.completedAt && (
//                         <div className={`text-xs font-medium pt-2 border-t ${
//                           darkMode ? 'border-gray-700 text-emerald-400' : 'border-gray-200 text-emerald-600'
//                         }`}>
//                           <div className="flex items-center gap-2 mb-1">
//                             <span className="text-emerald-500">✅</span>
//                             <span className="font-semibold">Completed:</span>
//                           </div>
//                           {(() => {
//                             const completed = formatDateTime(task.completedAt);
//                             return (
//                               <div className="pl-6 space-y-1">
//                                 <div className="flex items-center gap-1">
//                                   <span className="text-xs">📅</span>
//                                   <span>{completed.date}</span>
//                                 </div>
//                                 <div className="flex items-center gap-1">
//                                   <span className="text-xs">⏰</span>
//                                   <span>{completed.time}</span>
//                                 </div>
//                               </div>
//                             );
//                           })()}
//                         </div>
//                       )}
//                     </div>

//                     {/* Action buttons - Enhanced design */}
//                     <div className="mt-6 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
//                       <button
//                         onClick={() => handleToggleComplete(task._id, task.completed)}
//                         className={`px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl order-2 sm:order-1 ${
//                           task.completed
//                             ? darkMode 
//                               ? 'bg-gradient-to-r from-gray-700 to-gray-800 text-gray-300 hover:from-gray-600 hover:to-gray-700' 
//                               : 'bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 hover:from-gray-300 hover:to-gray-400'
//                             : 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800'
//                         }`}
//                       >
//                         {task.completed ? '↩️ Mark Pending' : '✅ Mark Completed'}
//                       </button>
//                       <div className="flex gap-2 order-1 sm:order-2">
//                         <button
//                           onClick={() => handleEditTask(task)}
//                           className={`flex-1 sm:flex-none px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg ${
//                             darkMode 
//                               ? 'bg-blue-600 text-white hover:bg-blue-700' 
//                               : 'bg-blue-500 text-white hover:bg-blue-600'
//                           }`}
//                         >
//                           ✏️ Edit
//                         </button>
//                         <button
//                           onClick={() => handleDeleteTask(task._id)}
//                           className={`flex-1 sm:flex-none px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg ${
//                             darkMode 
//                               ? 'bg-red-600 text-white hover:bg-red-700' 
//                               : 'bg-red-500 text-white hover:bg-red-600'
//                           }`}
//                         >
//                           🗑️ Delete
//                         </button>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TodoApp;



















import { useState, useEffect } from 'react';
import NavBar from '../components/NavBar.';
import api from '../lib/api';


const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
  const [editingTask, setEditingTask] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Form state
  const [newTask, setNewTask] = useState({
    title: '',
    description: ''
  });

  // Edit form state
  const [editForm, setEditForm] = useState({
    title: '',
    description: ''
  });

  const user = JSON.parse(localStorage.getItem('user'));

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', JSON.stringify(newDarkMode));
  };

  // Helper function to format date and time
  const formatDateTime = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      }),
      time: date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      })
    };
  };

  // Fetch tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/tasks');
      setTasks(response.data);
      setError('');
    } catch (error) {
      setError('Failed to load tasks');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    try {
      const response = await api.post('/api/tasks', newTask);
      setTasks([response.data, ...tasks]);
      setNewTask({ title: '', description: '' });
      setError('');
    } catch {
      setError('Failed to create task');
    }
  };

  const handleToggleComplete = async (taskId, completed) => {
    try {
      const response = await api.put(`/api/tasks/${taskId}`, { completed: !completed });
      setTasks(tasks.map(t => (t._id === taskId ? response.data : t)));
      setError('');
    } catch {
      setError('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`/api/tasks/${taskId}`);
      setTasks(tasks.filter(t => t._id !== taskId));
      setError('');
    } catch {
      setError('Failed to delete task');
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task._id);
    setEditForm({ title: task.title, description: task.description || '' });
  };

  const handleUpdateTask = async (taskId) => {
    if (!editForm.title.trim()) return;
    try {
      const response = await api.put(`/api/tasks/${taskId}`, editForm);
      setTasks(tasks.map(t => (t._id === taskId ? response.data : t)));
      setEditingTask(null);
      setEditForm({ title: '', description: '' });
      setError('');
    } catch {
      setError('Failed to update task');
    }
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setEditForm({ title: '', description: '' });
  };

  // Filtering
  const filteredTasks = tasks.filter(t =>
    filter === 'completed' ? t.completed :
    filter === 'pending' ? !t.completed : true
  );

  const taskCounts = {
    all: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  };

  if (loading) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
        <NavBar user={user} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <div className={`flex items-center justify-center h-64 text-xl ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          <div className="animate-pulse">Loading tasks...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <NavBar user={user} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        {error && (
          <div className={`mb-6 p-4 border rounded-xl shadow-lg backdrop-blur-sm ${
            darkMode 
              ? 'bg-red-950/80 border-red-800 text-red-300' 
              : 'bg-red-50 border-red-200 text-red-700'
          }`}>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          </div>
        )}

        {/* Add task - Enhanced design */}
        <div className={`rounded-2xl shadow-xl backdrop-blur-sm border p-6 mb-8 transition-all duration-300 hover:shadow-2xl ${
          darkMode 
            ? 'bg-gray-900/80 border-gray-700 shadow-gray-900/50' 
            : 'bg-white/90 border-gray-200 shadow-gray-200/50'
        }`}>
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-2 rounded-xl ${darkMode ? 'bg-blue-600' : 'bg-blue-100'}`}>
              <svg className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h2 className={`text-xl sm:text-2xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Add New Task
            </h2>
          </div>
          <form onSubmit={handleCreateTask} className="space-y-5">
            <div className="relative">
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Task title *"
                className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-sm sm:text-base transition-all duration-200 ${
                  darkMode 
                    ? 'bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:bg-gray-800' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
                }`}
                required
              />
            </div>
            <div className="relative">
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Task description (optional)"
                rows="4"
                className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-sm sm:text-base transition-all duration-200 ${
                  darkMode 
                    ? 'bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:bg-gray-800' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:bg-gray-50'
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={!newTask.title.trim()}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Task
              </span>
            </button>
          </form>
        </div>

        {/* Filters - Enhanced design */}
        <div className={`rounded-2xl shadow-xl backdrop-blur-sm border p-6 mb-8 transition-all duration-300 ${
          darkMode 
            ? 'bg-gray-900/80 border-gray-700 shadow-gray-900/50' 
            : 'bg-white/90 border-gray-200 shadow-gray-200/50'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-xl ${darkMode ? 'bg-purple-600' : 'bg-purple-100'}`}>
              <svg className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-purple-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Filter Tasks
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            {['all', 'pending', 'completed'].map((key, index) => {
              const icons = ['📝', '⏳', '✅'];
              return (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 text-sm sm:text-base transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl ${
                    filter === key
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-blue-500/25'
                      : darkMode
                      ? 'bg-gray-800/80 text-gray-300 hover:bg-gray-700 border border-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{icons[index]}</span>
                    {key.charAt(0).toUpperCase() + key.slice(1)} ({taskCounts[key]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tasks as cards - Enhanced design */}
        {filteredTasks.length === 0 ? (
          <div className={`p-8 sm:p-12 text-center rounded-2xl shadow-xl backdrop-blur-sm border transition-all duration-300 ${
            darkMode 
              ? 'bg-gray-900/80 border-gray-700 shadow-gray-900/50' 
              : 'bg-white/90 border-gray-200 shadow-gray-200/50'
          }`}>
            <div className={`mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>
              <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
              </svg>
            </div>
            <div className={`text-lg sm:text-xl font-semibold ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {filter === 'all'
                ? '📝 No tasks yet. Add one above!'
                : filter === 'completed'
                ? '✅ No completed tasks yet.'
                : '⏳ No pending tasks.'}
            </div>
            <p className={`mt-2 text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              {filter === 'all' ? 'Start organizing your day by creating your first task!' : 
               'Tasks will appear here when you have some.'}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTasks.map((task, index) => (
              <div
                key={task._id}
                className={`group p-6 rounded-2xl shadow-xl backdrop-blur-sm border transition-all duration-300 hover:shadow-2xl hover:scale-105 animate-in slide-in-from-bottom-4 ${
                  darkMode
                    ? task.completed
                      ? 'bg-emerald-950/80 border-emerald-800 shadow-emerald-900/30'
                      : 'bg-gray-900/80 border-gray-700 shadow-gray-900/50'
                    : task.completed
                    ? 'bg-emerald-50/80 border-emerald-200 shadow-emerald-200/50'
                    : 'bg-white/90 border-gray-200 shadow-gray-200/50'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {editingTask === task._id ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editForm.title}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all duration-200 ${
                        darkMode 
                          ? 'bg-gray-800/50 border-gray-600 text-white focus:bg-gray-800' 
                          : 'bg-white border-gray-300 text-gray-900 focus:bg-gray-50'
                      }`}
                    />
                    <textarea
                      value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      rows="3"
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 resize-none text-sm transition-all duration-200 ${
                        darkMode 
                          ? 'bg-gray-800/50 border-gray-600 text-white focus:bg-gray-800' 
                          : 'bg-white border-gray-300 text-gray-900 focus:bg-gray-50'
                      }`}
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleUpdateTask(task._id)}
                        disabled={!editForm.title.trim()}
                        className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:transform-none shadow-lg"
                      >
                        ✅ Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
                      >
                        ❌ Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Task status indicator */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-2 rounded-xl ${
                        task.completed
                          ? darkMode ? 'bg-emerald-800' : 'bg-emerald-100'
                          : darkMode ? 'bg-amber-800' : 'bg-amber-100'
                      }`}>
                        <span className={`text-lg ${
                          task.completed
                            ? darkMode ? 'text-emerald-300' : 'text-emerald-600'
                            : darkMode ? 'text-amber-300' : 'text-amber-600'
                        }`}>
                          {task.completed ? '✅' : '⏳'}
                        </span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                          task.completed
                            ? darkMode 
                              ? 'bg-emerald-900/50 text-emerald-300 border border-emerald-700' 
                              : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                            : darkMode 
                              ? 'bg-amber-900/50 text-amber-300 border border-amber-700' 
                              : 'bg-amber-100 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>

                    <h3
                      className={`text-lg sm:text-xl font-bold leading-tight mb-3 ${
                        task.completed 
                          ? darkMode 
                            ? 'line-through text-gray-400' 
                            : 'line-through text-gray-500'
                          : darkMode 
                            ? 'text-white' 
                            : 'text-gray-800'
                      }`}
                    >
                      {task.title}
                    </h3>
                    {task.description && (
                      <p
                        className={`text-sm leading-relaxed mb-4 ${
                          task.completed 
                            ? darkMode 
                              ? 'line-through text-gray-500' 
                              : 'line-through text-gray-400'
                            : darkMode 
                              ? 'text-gray-300' 
                              : 'text-gray-600'
                        }`}
                      >
                        {task.description}
                      </p>
                    )}

                    {/* Date and Time Information - Enhanced */}
                    <div className={`mt-4 p-4 rounded-xl border-2 border-dashed space-y-2 ${
                      darkMode ? 'border-gray-700 bg-gray-800/30' : 'border-gray-200 bg-gray-50/50'
                    }`}>
                      <div className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-blue-500">🕒</span>
                          <span className="font-semibold">Created:</span>
                        </div>
                        {(() => {
                          const created = formatDateTime(task.createdAt);
                          return (
                            <div className="pl-6 space-y-1">
                              <div className="flex items-center gap-1">
                                <span className="text-xs">📅</span>
                                <span>{created.date}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="text-xs">⏰</span>
                                <span>{created.time}</span>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                      {task.completed && task.completedAt && (
                        <div className={`text-xs font-medium pt-2 border-t ${
                          darkMode ? 'border-gray-700 text-emerald-400' : 'border-gray-200 text-emerald-600'
                        }`}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-emerald-500">✅</span>
                            <span className="font-semibold">Completed:</span>
                          </div>
                          {(() => {
                            const completed = formatDateTime(task.completedAt);
                            return (
                              <div className="pl-6 space-y-1">
                                <div className="flex items-center gap-1">
                                  <span className="text-xs">📅</span>
                                  <span>{completed.date}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-xs">⏰</span>
                                  <span>{completed.time}</span>
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                      )}
                    </div>

                    {/* Action buttons - Updated layout */}
                    <div className="mt-6 flex flex-col gap-2">
                      {/* First row: Edit and Delete buttons side by side */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditTask(task)}
                          className={`flex-1 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg ${
                            darkMode 
                              ? 'bg-blue-600 text-white hover:bg-blue-700' 
                              : 'bg-blue-500 text-white hover:bg-blue-600'
                          }`}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task._id)}
                          className={`flex-1 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg ${
                            darkMode 
                              ? 'bg-red-600 text-white hover:bg-red-700' 
                              : 'bg-red-500 text-white hover:bg-red-600'
                          }`}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                      
                      {/* Second row: Mark Completed button full width */}
                      <button
                        onClick={() => handleToggleComplete(task._id, task.completed)}
                        className={`w-full px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl ${
                          task.completed
                            ? darkMode 
                              ? 'bg-gradient-to-r from-gray-700 to-gray-800 text-gray-300 hover:from-gray-600 hover:to-gray-700' 
                              : 'bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 hover:from-gray-300 hover:to-gray-400'
                            : 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800'
                        }`}
                      >
                        {task.completed ? '↩️ Mark Pending' : '✅ Mark Completed'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoApp;