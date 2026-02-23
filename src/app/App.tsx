import { Routes, Route } from 'react-router-dom';
import { Layout } from './Layout';
import { Landing } from '../pages/Landing/Landing';
import { Explore } from '../pages/Explore/Explore';
import { CourseDetail } from '../pages/CourseDetail/CourseDetail';
import { Player } from '../pages/Player/Player';
import { Quiz } from '../pages/Quiz/Quiz';
import { QuizList } from '../pages/Quiz/QuizList';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { Pricing } from '../pages/Pricing/Pricing';
import { SignIn } from '../pages/Auth/SignIn';
import { SignUp } from '../pages/Auth/SignUp';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="explore" element={<Explore />} />
        <Route path="course/:slug" element={<CourseDetail />} />
        <Route path="learn/:courseSlug" element={<Player />} />
        <Route path="quiz" element={<QuizList />} />
        <Route path="quiz/:quizId" element={<Quiz />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="sign-in" element={<SignIn />} />
        <Route path="sign-up" element={<SignUp />} />
      </Route>
    </Routes>
  );
}
