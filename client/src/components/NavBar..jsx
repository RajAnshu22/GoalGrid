














// import { useNavigate } from 'react-router-dom';

// const NavBar = ({ user, darkMode, toggleDarkMode }) => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   return (
//     <nav className={`p-4 shadow-2xl backdrop-blur-sm border-b transition-all duration-300 ${
//       darkMode 
//         ? 'bg-black/90 text-white border-gray-800' 
//         : 'bg-white/90 text-gray-900 border-gray-200'
//     }`}>
//       <div className="max-w-7xl mx-auto flex justify-between items-center">
//         <div className="flex items-center gap-3">
//           <div className={`p-2 rounded-xl ${darkMode ? 'bg-blue-600' : 'bg-blue-100'}`}>
//             <svg className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
//             </svg>
//           </div>
//           <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             GoalGrid – Focus. Plan. Achieve.
//           </h1>
//         </div>
        
//         <div className="flex items-center gap-2 sm:gap-4">
//           <span className={`text-sm sm:text-base hidden sm:inline font-medium ${
//             darkMode ? 'text-gray-300' : 'text-gray-600'
//           }`}>
//             Welcome, <span className="font-semibold text-blue-600">{user?.email}</span>
//           </span>
          
//           {/* Dark mode toggle - Enhanced */}
//           <button
//             onClick={toggleDarkMode}
//             className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl ${
//               darkMode 
//                 ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400 shadow-yellow-400/25' 
//                 : 'bg-gray-100 hover:bg-gray-200 text-gray-600 shadow-gray-300/50'
//             }`}
//             title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
//           >
//             {darkMode ? (
//               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
//               </svg>
//             ) : (
//               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                 <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
//               </svg>
//             )}
//           </button>

//           <button
//             onClick={handleLogout}
//             className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl ${
//               darkMode 
//                 ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-red-500/25' 
//                 : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-red-500/25'
//             }`}
//           >
//             <span className="flex items-center gap-2">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//               </svg>
//               <span className="hidden sm:inline">Logout</span>
//             </span>
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default NavBar;





// import { useNavigate } from 'react-router-dom';

// const NavBar = ({ user, darkMode, toggleDarkMode }) => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   return (
//     <nav className={`p-4 shadow-2xl backdrop-blur-sm border-b transition-all duration-300 ${
//       darkMode 
//         ? 'bg-black/90 text-white border-gray-800' 
//         : 'bg-white/90 text-gray-900 border-gray-200'
//     }`}>
//       <div className="max-w-7xl mx-auto flex justify-between items-center">
//         <div className="flex items-center gap-3">
//           <div className={`p-2 rounded-xl ${darkMode ? 'bg-blue-600' : 'bg-blue-100'}`}>
//             <svg className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
//             </svg>
//           </div>
//           <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             GoalGrid – Focus. Plan. Achieve.
//           </h1>
//         </div>
        
//         <div className="flex items-center gap-2 sm:gap-4">
//           <span className={`text-sm sm:text-base hidden sm:inline font-medium ${
//             darkMode ? 'text-gray-300' : 'text-gray-600'
//           }`}>
//             Welcome, <span className="font-semibold text-blue-600">{user?.email}</span>
//           </span>
          
//           {/* Dark mode toggle - Enhanced */}
//           <button
//             onClick={toggleDarkMode}
//             className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl ${
//               darkMode 
//                 ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400 shadow-yellow-400/25' 
//                 : 'bg-gray-100 hover:bg-gray-200 text-gray-600 shadow-gray-300/50'
//             }`}
//             title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
//           >
//             {darkMode ? (
//               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
//               </svg>
//             ) : (
//               <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                 <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
//               </svg>
//             )}
//           </button>

//           {/* Animated logout button */}
//           <button
//             onClick={handleLogout}
//             className={`group relative overflow-hidden py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-700 ease-in-out transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl ${
//               darkMode 
//                 ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-red-500/25' 
//                 : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-red-500/25'
//             }`}
//           >
//             <div className="flex items-center justify-center transition-all duration-700 ease-in-out px-4 sm:px-6 group-hover:px-6 sm:group-hover:px-8">
//               <svg className="w-4 h-4 transition-all duration-700 ease-in-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//               </svg>
//               <span className="ml-0 transition-all duration-100000 ease-in-out opacity-0 w-0 overflow-hidden group-hover:opacity-100 group-hover:w-auto group-hover:ml-2 whitespace-nowrap">
//                 Logout
//               </span>
//             </div>
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default NavBar;




import { useNavigate } from 'react-router-dom';

const NavBar = ({ user, darkMode, toggleDarkMode }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className={`p-4 shadow-2xl backdrop-blur-sm border-b transition-all duration-300 ${
      darkMode 
        ? 'bg-black/90 text-white border-gray-800' 
        : 'bg-white/90 text-gray-900 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${darkMode ? 'bg-blue-600' : 'bg-blue-100'}`}>
            <svg className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            GoalGrid – Focus. Plan. Achieve.
          </h1>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <span className={`text-sm sm:text-base hidden sm:inline font-medium ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Welcome, <span className="font-semibold text-blue-600">{user?.email}</span>
          </span>
          
          {/* Dark mode toggle - Enhanced */}
          <button
            onClick={toggleDarkMode}
            className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl ${
              darkMode 
                ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400 shadow-yellow-400/25' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600 shadow-gray-300/50'
            }`}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>

          {/* Animated logout button */}
          <button
            onClick={handleLogout}
            className={`group relative overflow-hidden py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl ${
              darkMode 
                ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-red-500/25' 
                : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-red-500/25'
            }`}
          >
            <div className="flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] px-4 sm:px-6 group-hover:px-6 sm:group-hover:px-8">
              <svg className="w-4 h-4 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="ml-0 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] opacity-0 w-0 overflow-hidden group-hover:opacity-100 group-hover:w-auto group-hover:ml-2 whitespace-nowrap">
                Logout
              </span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;