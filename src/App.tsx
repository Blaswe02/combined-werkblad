import { useState, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import LessonShell from './components/LessonShell';

export type LessonId = 'japan' | 'racism' | null;

export default function App() {
  const [activeLesson, setActiveLesson] = useState<LessonId>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeLesson]);

  if (!activeLesson) {
    return <HomeScreen onSelect={setActiveLesson} />;
  }

  return (
    <LessonShell
      lessonId={activeLesson}
      onBack={() => setActiveLesson(null)}
    />
  );
}
