// import React, { useState } from 'react';
// import { 
//   Play, Trophy, Star, Users, Map, Settings,
//   Sword, Shield, Zap, Crown, Target, Gift,
//   ArrowRight, Volume2, Gamepad2, Medal, ChevronLeft, ChevronRight, Search
// } from 'lucide-react';

// export function SkillVerse() {
//   const [selectedAvatar, setSelectedAvatar] = useState(1);
//   const [currentWorld, setCurrentWorld] = useState('tutorial');

//   const avatars = [
//     { id: 1, name: 'Tech Warrior', level: 12, xp: 2450, image: '🦸‍♂️' },
//     { id: 2, name: 'Code Mage', level: 8, xp: 1890, image: '🧙‍♀️' },
//     { id: 3, name: 'Data Knight', level: 15, xp: 3200, image: '⚔️' }
//   ];

//   const worlds = [
//     {
//       id: 'tutorial',
//       name: 'Tutorial Island',
//       difficulty: 'Beginner',
//       completed: true,
//       progress: 100,
//       color: 'bg-green-500',
//       description: 'Learn the basics of coding in a safe environment'
//     },
//     {
//       id: 'javascript',
//       name: 'JavaScript Kingdom',
//       difficulty: 'Intermediate', 
//       completed: false,
//       progress: 65,
//       color: 'bg-yellow-500',
//       description: 'Master JavaScript through epic quests and challenges'
//     },
//     {
//       id: 'react',
//       name: 'React Realm',
//       difficulty: 'Advanced',
//       completed: false,
//       progress: 30,
//       color: 'bg-blue-500',
//       description: 'Build powerful applications in the React dimension'
//     },
//     {
//       id: 'backend',
//       name: 'Backend Battlegrounds',
//       difficulty: 'Expert',
//       completed: false,
//       progress: 0,
//       color: 'bg-purple-500',
//       description: 'Server-side adventures await the brave'
//     }
//   ];

//   const currentTasks = [
//     {
//       id: 1,
//       title: 'Complete Array Methods Quest',
//       type: 'Main Quest',
//       xp: 150,
//       difficulty: 'Medium',
//       progress: 75,
//       icon: Target
//     },
//     {
//       id: 2,
//       title: 'Debug the Mysterious Function',
//       type: 'Side Quest',
//       xp: 80,
//       difficulty: 'Easy',
//       progress: 0,
//       icon: Sword
//     },
//     {
//       id: 3,
//       title: 'Daily Coding Challenge',
//       type: 'Daily',
//       xp: 50,
//       difficulty: 'Easy',
//       progress: 100,
//       icon: Star
//     }
//   ];

//   const achievements = [
//     { name: 'First Steps', description: 'Completed tutorial', icon: '🏆', earned: true },
//     { name: 'Bug Hunter', description: 'Fixed 10 bugs', icon: '🐛', earned: true },
//     { name: 'Speed Coder', description: 'Completed task in under 5 min', icon: '⚡', earned: false },
//     { name: 'Team Player', description: 'Helped 5 other players', icon: '🤝', earned: true },
//     { name: 'Master Builder', description: 'Created 3 projects', icon: '🏗️', earned: false },
//     { name: 'Streak Keeper', description: '7-day login streak', icon: '🔥', earned: true }
//   ];

//   const leaderboard = [
//     { rank: 1, name: 'CodeMaster2024', level: 28, xp: 8450, avatar: '👑' },
//     { rank: 2, name: 'ReactNinja', level: 25, xp: 7200, avatar: '🥷' },
//     { rank: 3, name: 'JSWizard', level: 23, xp: 6800, avatar: '🧙‍♂️' },
//     { rank: 4, name: 'DataDragon', level: 22, xp: 6500, avatar: '🐉' },
//     { rank: 5, name: 'You', level: 12, xp: 2450, avatar: '🦸‍♂️' }
//   ];

//   return (
//     <>
//       <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white pt-8">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent mb-4">
//               SkillVerse
//             </h1>
//             <p className="text-xl text-purple-200">Enter the gamified world of learning</p>
//           </div>

//           <div className="grid lg:grid-cols-4 gap-8">
//             {/* Main Game Area */}
//             <div className="lg:col-span-3 space-y-8">
//               {/* Avatar & Stats */}
//               <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
//                 <div className="flex items-center justify-between mb-6">
//                   <div className="flex items-center space-x-4">
//                     <div className="text-6xl">{avatars.find(a => a.id === selectedAvatar)?.image}</div>
//                     <div>
//                       <h2 className="text-2xl font-bold">{avatars.find(a => a.id === selectedAvatar)?.name}</h2>
//                       <div className="flex items-center space-x-4 text-purple-200">
//                         <span>Level {avatars.find(a => a.id === selectedAvatar)?.level}</span>
//                         <span>•</span>
//                         <span>{avatars.find(a => a.id === selectedAvatar)?.xp} XP</span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="flex items-center space-x-4">
//                     <button className="p-3 bg-purple-600/50 rounded-xl hover:bg-purple-600/70 transition-colors">
//                       <Settings className="w-6 h-6" />
//                     </button>
//                     <button className="p-3 bg-green-600/50 rounded-xl hover:bg-green-600/70 transition-colors">
//                       <Volume2 className="w-6 h-6" />
//                     </button>
//                   </div>
//                 </div>

//                 {/* XP Progress */}
//                 <div className="mb-6">
//                   <div className="flex justify-between text-sm mb-2">
//                     <span>Progress to Level {(avatars.find(a => a.id === selectedAvatar)?.level || 0) + 1}</span>
//                     <span>2450 / 3000 XP</span>
//                   </div>
//                   <div className="w-full bg-white/20 rounded-full h-3">
//                     <div className="bg-gradient-to-r from-yellow-400 to-pink-400 h-3 rounded-full" style={{ width: '82%' }} />
//                   </div>
//                 </div>

//                 {/* Quick Stats */}
//                 <div className="grid grid-cols-4 gap-4">
//                   <div className="text-center">
//                     <div className="text-2xl font-bold text-yellow-400">15</div>
//                     <div className="text-sm text-purple-200">Quests Complete</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-2xl font-bold text-green-400">8</div>
//                     <div className="text-sm text-purple-200">Achievements</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-2xl font-bold text-blue-400">23</div>
//                     <div className="text-sm text-purple-200">Skills Learned</div>
//                   </div>
//                   <div className="text-center">
//                     <div className="text-2xl font-bold text-pink-400">5</div>
//                     <div className="text-sm text-purple-200">Rank</div>
//                   </div>
//                 </div>
//               </div>

//               {/* World Map */}
//               <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
//                 <h3 className="text-2xl font-bold mb-6">Choose Your Adventure</h3>
//                 <div className="grid md:grid-cols-2 gap-6">
//                   {worlds.map((world) => (
//                     <div 
//                       key={world.id}
//                       onClick={() => setCurrentWorld(world.id)}
//                       className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
//                         currentWorld === world.id 
//                           ? 'border-yellow-400 bg-white/20' 
//                           : 'border-white/30 hover:border-white/50 bg-white/10'
//                       }`}
//                     >
//                       <div className="flex items-center justify-between mb-4">
//                         <h4 className="text-xl font-semibold">{world.name}</h4>
//                         {world.completed && (
//                           <Crown className="w-6 h-6 text-yellow-400" />
//                         )}
//                       </div>
                      
//                       <p className="text-purple-200 text-sm mb-4">{world.description}</p>
                      
//                       <div className="flex items-center justify-between mb-3">
//                         <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                           world.difficulty === 'Beginner' ? 'bg-green-500/30 text-green-300' :
//                           world.difficulty === 'Intermediate' ? 'bg-yellow-500/30 text-yellow-300' :
//                           world.difficulty === 'Advanced' ? 'bg-orange-500/30 text-orange-300' :
//                           'bg-red-500/30 text-red-300'
//                         }`}>
//                           {world.difficulty}
//                         </span>
//                         <span className="text-sm">{world.progress}%</span>
//                       </div>
                      
//                       <div className="w-full bg-white/20 rounded-full h-2 mb-4">
//                         <div 
//                           className={`h-2 rounded-full ${world.color}`}
//                           style={{ width: `${world.progress}%` }}
//                         />
//                       </div>
                      
//                       <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center space-x-2">
//                         <Play className="w-4 h-4" />
//                         <span>{world.progress === 0 ? 'Start Adventure' : 'Continue'}</span>
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Current Tasks */}
//               <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
//                 <h3 className="text-2xl font-bold mb-6">Active Quests</h3>
//                 <div className="space-y-4">
//                   {currentTasks.map((task) => {
//                     const Icon = task.icon;
//                     return (
//                       <div key={task.id} className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
//                         <div className="flex items-center space-x-4">
//                           <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
//                             <Icon className="w-6 h-6" />
//                           </div>
//                           <div>
//                             <h4 className="font-semibold">{task.title}</h4>
//                             <div className="flex items-center space-x-3 text-sm text-purple-200">
//                               <span>{task.type}</span>
//                               <span>•</span>
//                               <span>+{task.xp} XP</span>
//                               <span>•</span>
//                               <span className={`${
//                                 task.difficulty === 'Easy' ? 'text-green-400' :
//                                 task.difficulty === 'Medium' ? 'text-yellow-400' :
//                                 'text-red-400'
//                               }`}>
//                                 {task.difficulty}
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="flex items-center space-x-4">
//                           <div className="text-right">
//                             <div className="text-sm text-purple-200">{task.progress}%</div>
//                             <div className="w-20 bg-white/20 rounded-full h-2">
//                               <div 
//                                 className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full"
//                                 style={{ width: `${task.progress}%` }}
//                               />
//                             </div>
//                           </div>
//                           <button className="bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all">
//                             {task.progress === 100 ? 'Claim' : 'Continue'}
//                           </button>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>

//             {/* Sidebar */}
//             <div className="space-y-6">
//               {/* Leaderboard */}
//               <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
//                 <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
//                   <Trophy className="w-6 h-6 text-yellow-400" />
//                   <span>Leaderboard</span>
//                 </h3>
//                 <div className="space-y-3">
//                   {leaderboard.map((player) => (
//                     <div key={player.rank} className={`flex items-center space-x-3 p-3 rounded-lg ${
//                       player.name === 'You' ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30' : 'bg-white/10'
//                     }`}>
//                       <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
//                         player.rank === 1 ? 'bg-yellow-500 text-black' :
//                         player.rank === 2 ? 'bg-gray-400 text-black' :
//                         player.rank === 3 ? 'bg-orange-500 text-black' :
//                         'bg-white/20 text-white'
//                       }`}>
//                         {player.rank}
//                       </div>
//                       <div className="text-2xl">{player.avatar}</div>
//                       <div className="flex-1 min-w-0">
//                         <div className="font-medium truncate">{player.name}</div>
//                         <div className="text-sm text-purple-200">Level {player.level}</div>
//                       </div>
//                       <div className="text-sm text-purple-200">{player.xp}</div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Achievements */}
//               <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
//                 <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
//                   <Medal className="w-6 h-6 text-purple-400" />
//                   <span>Achievements</span>
//                 </h3>
//                 <div className="grid grid-cols-3 gap-3">
//                   {achievements.map((achievement, index) => (
//                     <div 
//                       key={index}
//                       className={`p-3 rounded-lg text-center ${
//                         achievement.earned ? 'bg-gradient-to-b from-yellow-500/30 to-orange-500/30' : 'bg-white/10 opacity-50'
//                       }`}
//                     >
//                       <div className="text-2xl mb-1">{achievement.icon}</div>
//                       <div className="text-xs font-medium mb-1">{achievement.name}</div>
//                       <div className="text-xs text-purple-200">{achievement.description}</div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Daily Rewards */}
//               <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-lg rounded-2xl p-6 border border-green-400/30">
//                 <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
//                   <Gift className="w-6 h-6 text-green-400" />
//                   <span>Daily Reward</span>
//                 </h3>
//                 <div className="text-center">
//                   <div className="text-4xl mb-2">🎁</div>
//                   <div className="font-medium mb-2">Day 3 Streak!</div>
//                   <div className="text-sm text-green-300 mb-4">+150 XP waiting for you</div>
//                   <button className="w-full bg-gradient-to-r from-green-500 to-blue-500 py-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all">
//                     Claim Reward
//                   </button>
//                 </div>
//               </div>

//               {/* Quick Actions */}
//               <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
//                 <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
//                 <div className="space-y-3">
//                   <button className="w-full flex items-center space-x-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
//                     <Users className="w-5 h-5 text-blue-400" />
//                     <span>Find Party</span>
//                   </button>
//                   <button className="w-full flex items-center space-x-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
//                     <Map className="w-5 h-5 text-green-400" />
//                     <span>World Map</span>
//                   </button>
//                   <button className="w-full flex items-center space-x-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
//                     <Gamepad2 className="w-5 h-5 text-purple-400" />
//                     <span>Mini Games</span>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }