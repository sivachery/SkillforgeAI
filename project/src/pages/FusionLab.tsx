// import { useState } from 'react';
// import {
//   Users, Code, Lightbulb, GitBranch, Share2, Clock, Star, Plus, CheckCircle,
//   FileText, Video, Mic, Send, Paperclip, FolderOpen, Download, UserPlus
// } from 'lucide-react';

// export function FusionLab() {
//   const [activeProject, setActiveProject] = useState(1);
//   const [selectedTab, setSelectedTab] = useState('overview');
//   const [newMessage, setNewMessage] = useState('');

//   // --- Demo Data (replace with API/backend integration as needed) ---
//   const projects = [
//     {
//       id: 1,
//       title: 'E-commerce Platform',
//       description: 'Build a full-stack e-commerce solution with React and Node.js',
//       difficulty: 'Intermediate',
//       duration: '4 weeks',
//       team: 4,
//       progress: 65,
//       technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
//       status: 'In Progress',
//       deadline: '2024-02-15',
//       portfolioReady: true
//     },
//     {
//       id: 2,
//       title: 'AI Chat Assistant',
//       description: 'Create an intelligent chatbot using machine learning',
//       difficulty: 'Advanced',
//       duration: '6 weeks',
//       team: 3,
//       progress: 30,
//       technologies: ['Python', 'TensorFlow', 'Flask', 'React'],
//       status: 'Active',
//       deadline: '2024-03-01',
//       portfolioReady: false
//     },
//     {
//       id: 3,
//       title: 'Mobile Fitness App',
//       description: 'Cross-platform fitness tracking application',
//       difficulty: 'Beginner',
//       duration: '3 weeks',
//       team: 5,
//       progress: 90,
//       technologies: ['React Native', 'Firebase', 'Redux'],
//       status: 'Almost Done',
//       deadline: '2024-01-30',
//       portfolioReady: true
//     }
//   ];

//   const teamMembers = [
//     { id: 1, name: 'Sarah Chen', role: 'Frontend Lead', avatar: '👩‍💻', online: true, skills: ['React', 'UI/UX'] },
//     { id: 2, name: 'Mike Johnson', role: 'Backend Dev', avatar: '👨‍💼', online: true, skills: ['Node.js', 'MongoDB'] },
//     { id: 3, name: 'Alex Rivera', role: 'DevOps', avatar: '🧑‍💻', online: false, skills: ['AWS', 'Docker'] },
//     { id: 4, name: 'Emma Davis', role: 'Designer', avatar: '👩‍🎨', online: true, skills: ['Figma', 'Design'] }
//   ];

//   const chatMessages = [
//     { id: 1, sender: 'Sarah Chen', message: 'Hey team! I just pushed the latest UI updates to the develop branch.', time: '10:30 AM', avatar: '👩‍💻' },
//     { id: 2, sender: 'Mike Johnson', message: 'Great! I\'ll review and test the API integration today.', time: '10:32 AM', avatar: '👨‍💼' },
//     { id: 3, sender: 'AI Assistant', message: '💡 Suggestion: Consider implementing error boundaries for better user experience.', time: '10:35 AM', avatar: '🤖', isAI: true },
//     { id: 4, sender: 'Emma Davis', message: 'I\'ve updated the design system. Check Figma for the latest components.', time: '11:15 AM', avatar: '👩‍🎨' }
//   ];

//   const tasks = [
//     { id: 1, title: 'Implement user authentication', assignee: 'Mike Johnson', status: 'In Progress', priority: 'High' },
//     { id: 2, title: 'Design shopping cart UI', assignee: 'Emma Davis', status: 'Completed', priority: 'Medium' },
//     { id: 3, title: 'Set up payment integration', assignee: 'Sarah Chen', status: 'Todo', priority: 'High' },
//     { id: 4, title: 'Write unit tests', assignee: 'Alex Rivera', status: 'In Progress', priority: 'Low' }
//   ];

//   const aiSuggestions = [
//     { id: 1, type: 'Code Review', message: 'Consider using React.memo for the ProductCard component to optimize performance' },
//     { id: 2, type: 'Architecture', message: 'Implement caching layer for frequently accessed product data' },
//     { id: 3, type: 'Security', message: 'Add input validation for user registration form' },
//     { id: 4, type: 'Testing', message: 'Coverage is at 75%. Focus on testing payment flow next' }
//   ];

//   // --- UI Render Functions ---
//   const renderOverview = () => (
//     <div className="space-y-6">
//       {/* Project Progress Cards */}
//       <div className="grid md:grid-cols-3 gap-6">
//         <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6">
//           <div className="flex items-center space-x-3 mb-3">
//             <CheckCircle className="w-6 h-6 text-blue-600" />
//             <span className="font-semibold text-blue-900">Tasks Completed</span>
//           </div>
//           <div className="text-2xl font-bold text-blue-600">12/18</div>
//           <div className="text-sm text-blue-700">66% Complete</div>
//         </div>
//         <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6">
//           <div className="flex items-center space-x-3 mb-3">
//             <Clock className="w-6 h-6 text-green-600" />
//             <span className="font-semibold text-green-900">Time Remaining</span>
//           </div>
//           <div className="text-2xl font-bold text-green-600">12 days</div>
//           <div className="text-sm text-green-700">On track</div>
//         </div>
//         <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-6">
//           <div className="flex items-center space-x-3 mb-3">
//             <Star className="w-6 h-6 text-purple-600" />
//             <span className="font-semibold text-purple-900">Team Score</span>
//           </div>
//           <div className="text-2xl font-bold text-purple-600">4.8/5</div>
//           <div className="text-sm text-purple-700">Excellent</div>
//         </div>
//       </div>

//       {/* Tasks & AI Suggestions */}
//       <div className="grid lg:grid-cols-2 gap-6">
//         <div className="bg-white rounded-lg p-6 border border-gray-200">
//           <h3 className="font-semibold text-gray-900 mb-4">Current Sprint Tasks</h3>
//           <div className="space-y-3">
//             {tasks.map((task) => (
//               <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                 <div>
//                   <div className="font-medium text-gray-900">{task.title}</div>
//                   <div className="text-sm text-gray-600">{task.assignee}</div>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                     task.priority === 'High' ? 'bg-red-100 text-red-800' :
//                     task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                     'bg-green-100 text-green-800'
//                   }`}>
//                     {task.priority}
//                   </span>
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                     task.status === 'Completed' ? 'bg-green-100 text-green-800' :
//                     task.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
//                     'bg-gray-100 text-gray-800'
//                   }`}>
//                     {task.status}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div className="bg-white rounded-lg p-6 border border-gray-200">
//           <h3 className="font-semibold text-gray-900 mb-4">AI Suggestions</h3>
//           <div className="space-y-3">
//             {aiSuggestions.map((suggestion) => (
//               <div key={suggestion.id} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
//                 <div className="flex items-start space-x-3">
//                   <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5" />
//                   <div>
//                     <div className="font-medium text-blue-900 mb-1">{suggestion.type}</div>
//                     <div className="text-sm text-blue-800">{suggestion.message}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   const renderTeam = () => (
//     <div className="space-y-6">
//       {/* Team Members */}
//       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {teamMembers.map((member) => (
//           <div key={member.id} className="bg-white rounded-lg p-6 border border-gray-200 text-center">
//             <div className="relative mb-4">
//               <div className="text-4xl mb-2">{member.avatar}</div>
//               <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full ${
//                 member.online ? 'bg-green-500' : 'bg-gray-400'
//               }`}></div>
//             </div>
//             <h3 className="font-semibold text-gray-900 mb-1">{member.name}</h3>
//             <p className="text-sm text-gray-600 mb-3">{member.role}</p>
//             <div className="flex flex-wrap gap-1 justify-center">
//               {member.skills.map((skill) => (
//                 <span key={skill} className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium">
//                   {skill}
//                 </span>
//               ))}
//             </div>
//           </div>
//         ))}
//         {/* Add Team Member Button */}
//         <button className="flex flex-col items-center justify-center bg-gray-50 border-2 border-dashed border-primary-200 rounded-lg p-6 hover:bg-primary-50 transition-colors">
//           <UserPlus className="w-8 h-8 text-primary-500 mb-2" />
//           <span className="text-primary-700 font-medium">Invite Member</span>
//         </button>
//       </div>

//       {/* Team Chat */}
//       <div className="bg-white rounded-lg p-6 border border-gray-200">
//         <h3 className="font-semibold text-gray-900 mb-4">Team Chat</h3>
//         <div className="space-y-4 max-h-96 overflow-y-auto mb-4">
//           {chatMessages.map((message) => (
//             <div key={message.id} className={`flex space-x-3 ${message.isAI ? 'bg-blue-50 p-3 rounded-lg' : ''}`}>
//               <div className="text-2xl">{message.avatar}</div>
//               <div className="flex-1">
//                 <div className="flex items-center space-x-2 mb-1">
//                   <span className="font-medium text-gray-900">{message.sender}</span>
//                   <span className="text-xs text-gray-500">{message.time}</span>
//                 </div>
//                 <p className="text-gray-700">{message.message}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="flex items-center space-x-3">
//           <input
//             type="text"
//             value={newMessage}
//             onChange={(e) => setNewMessage(e.target.value)}
//             placeholder="Type your message..."
//             className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
//           />
//           <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors">
//             <Paperclip className="w-5 h-5" />
//           </button>
//           <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors">
//             <Mic className="w-5 h-5" />
//           </button>
//           <button className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 transition-colors">
//             <Send className="w-5 h-5" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   const renderPortfolio = () => (
//     <div className="space-y-6">
//       <div className="bg-white rounded-lg p-6 border border-gray-200 flex flex-col items-center">
//         <FolderOpen className="w-12 h-12 text-primary-500 mb-4" />
//         <h3 className="text-xl font-bold text-gray-900 mb-2">Project Portfolio</h3>
//         <p className="text-gray-600 mb-4 text-center max-w-lg">
//           All your completed team projects are automatically saved here. Download or share your best work with recruiters and mentors!
//         </p>
//         <div className="w-full flex flex-col gap-4">
//           {projects.filter(p => p.portfolioReady).map((proj) => (
//             <div key={proj.id} className="flex items-center justify-between bg-primary-50 rounded-lg px-4 py-3">
//               <div>
//                 <div className="font-semibold text-primary-800">{proj.title}</div>
//                 <div className="text-xs text-primary-600">{proj.technologies.join(', ')}</div>
//               </div>
//               <div className="flex gap-2">
//                 <button className="flex items-center px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
//                   <Download className="w-4 h-4 mr-1" /> Download
//                 </button>
//                 <button className="flex items-center px-3 py-1 bg-white border border-primary-200 text-primary-700 rounded-lg hover:bg-primary-50 transition">
//                   <Share2 className="w-4 h-4 mr-1" /> Share
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );

//   const project = projects.find(p => p.id === activeProject);
//   const tabs = [
//     { id: 'overview', name: 'Overview', icon: FileText },
//     { id: 'team', name: 'Team', icon: Users },
//     { id: 'portfolio', name: 'Portfolio', icon: FolderOpen },
//     { id: 'code', name: 'Code', icon: Code },
//     { id: 'tasks', name: 'Tasks', icon: CheckCircle }
//   ];

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-10">
//       <div className="mb-8 text-center">
//         <h1 className="text-4xl font-bold text-gray-900">Fusion Lab</h1>
//         <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
//           Collaborate on real-world projects, get AI-powered guidance, and build your portfolio — all in one interactive lab.
//         </p>
//       </div>
//       <div className="grid lg:grid-cols-3 gap-8">
//         {/* Project Sidebar */}
//         <div className="space-y-6">
//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="font-semibold text-gray-900">Active Projects</h3>
//               <button className="p-2 bg-primary-100 text-primary-600 rounded-lg hover:bg-primary-200 transition-colors">
//                 <Plus className="w-4 h-4" />
//               </button>
//             </div>
//             <div className="space-y-3">
//               {projects.map((project) => (
//                 <button
//                   key={project.id}
//                   onClick={() => setActiveProject(project.id)}
//                   className={`w-full text-left p-3 rounded-lg transition-colors ${
//                     activeProject === project.id 
//                       ? 'bg-primary-50 border border-primary-200' 
//                       : 'bg-gray-50 hover:bg-gray-100'
//                   }`}
//                 >
//                   <div className="font-medium text-gray-900 mb-1">{project.title}</div>
//                   <div className="text-sm text-gray-600 mb-2">{project.team} members</div>
//                   <div className="flex justify-between items-center">
//                     <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                       project.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
//                       project.status === 'Active' ? 'bg-green-100 text-green-800' :
//                       'bg-yellow-100 text-yellow-800'
//                     }`}>
//                       {project.status}
//                     </span>
//                     <span className="text-sm text-gray-500">{project.progress}%</span>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//           <div className="bg-white rounded-xl shadow-sm p-6">
//             <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
//             <div className="space-y-2">
//               <button className="w-full flex items-center space-x-2 p-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
//                 <GitBranch className="w-4 h-4" />
//                 <span>Create Branch</span>
//               </button>
//               <button className="w-full flex items-center space-x-2 p-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
//                 <Video className="w-4 h-4" />
//                 <span>Start Meeting</span>
//               </button>
//               <button className="w-full flex items-center space-x-2 p-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
//                 <Share2 className="w-4 h-4" />
//                 <span>Share Project</span>
//               </button>
//             </div>
//           </div>
//         </div>
//         {/* Main Content */}
//         <div className="lg:col-span-3">
//           {/* Project Header */}
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
//             <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-900 mb-2">{project?.title}</h2>
//                 <p className="text-gray-600 mb-4">{project?.description}</p>
//                 <div className="flex flex-wrap gap-2">
//                   {project?.technologies.map((tech) => (
//                     <span key={tech} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
//                       {tech}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//               <div className="text-right">
//                 <div className="text-3xl font-bold text-primary-600 mb-1">{project?.progress}%</div>
//                 <div className="text-sm text-gray-600">Complete</div>
//                 <div className="w-32 bg-gray-200 rounded-full h-2 mt-2">
//                   <div
//                     className="bg-primary-500 h-2 rounded-full"
//                     style={{ width: `${project?.progress}%` }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//           {/* Tabs */}
//           <div className="bg-white rounded-xl shadow-sm overflow-hidden">
//             <div className="border-b border-gray-200">
//               <nav className="flex space-x-8 px-6">
//                 {tabs.map((tab) => {
//                   const Icon = tab.icon;
//                   return (
//                     <button
//                       key={tab.id}
//                       onClick={() => setSelectedTab(tab.id)}
//                       className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
//                         selectedTab === tab.id
//                           ? 'border-primary-500 text-primary-600'
//                           : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                       }`}
//                     >
//                       <Icon className="w-4 h-4" />
//                       <span>{tab.name}</span>
//                     </button>
//                   );
//                 })}
//               </nav>
//             </div>
//             <div className="p-6">
//               {selectedTab === 'overview' && renderOverview()}
//               {selectedTab === 'team' && renderTeam()}
//               {selectedTab === 'portfolio' && renderPortfolio()}
//               {selectedTab === 'code' && (
//                 <div className="text-center py-12 text-gray-500">
//                   <Code className="w-12 h-12 mx-auto mb-4" />
//                   <p>Code repository integration coming soon...</p>
//                 </div>
//               )}
//               {selectedTab === 'tasks' && (
//                 <div className="text-center py-12 text-gray-500">
//                   <CheckCircle className="w-12 h-12 mx-auto mb-4" />
//                   <p>Advanced task management coming soon...</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }