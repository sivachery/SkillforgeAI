import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import CourseExplorer from './pages/CourseExplorer';
import { CourseDetail } from './pages/CourseDetail';
import { Playground } from './pages/Playground';
import { Flashcards } from './pages/Flashcards';
import ResumeBuilder from './pages/ResumeBuilder';
import { JobSuggestions } from './pages/JobSuggestions';
import MockInterview from './pages/MockInterview';
import { Certificates } from './pages/Certificates';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
// import { SkillVerse } from './pages/SkillVerse';
// import { FusionLab } from './pages/FusionLab';
import Quiz from './pages/Quiz';


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<Dashboard />} />
            { <Route path="/quiz" element={<Quiz courseSlug={''} lessonId={''} userId={''} />} /> }
            <Route path="/courses" element={<CourseExplorer />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/course/:courseId/lesson/:lessonId" element={<CourseDetail />} />
            {/* Uncomment if you have a quiz component */}
             <Route path="/course/:courseId/lesson/:lessonId/quiz" element={<Quiz courseSlug={''} lessonId={''} userId={''} />} /> 
            <Route path="/playground" element={<Playground />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/resume-builder" element={<ResumeBuilder />} />
            <Route path="/jobs" element={<JobSuggestions />} />
            <Route path="/mock-interview" element={<MockInterview />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/profile" element={<Profile />} />
            {/* <Route path="/skillverse" element={<SkillVerse />} />
            <Route path="/fusion-lab" element={<FusionLab />} /> */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;