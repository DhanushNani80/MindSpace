import React, { useState, useEffect } from 'react';
import { showToast } from '../utils/toast';

const MindfulnessToolkit = () => {
  const [activeExercise, setActiveExercise] = useState(null);
  const [breathingTimer, setBreathingTimer] = useState(0);
  const [breathingPhase, setBreathingPhase] = useState('inhale');
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [meditationTimer, setMeditationTimer] = useState(300); // 5 minutes default
  const [isMeditating, setIsMeditating] = useState(false);
  const [meditationTimeLeft, setMeditationTimeLeft] = useState(0);

  const exercises = [
    {
      id: 'breathing',
      title: '4-7-8 Breathing',
      description: 'A calming breathing technique to reduce anxiety and promote relaxation.',
      icon: '🫁',
      duration: '2-5 minutes',
      difficulty: 'Beginner'
    },
    {
      id: 'body-scan',
      title: 'Body Scan Meditation',
      description: 'Progressive relaxation technique focusing on different parts of your body.',
      icon: '🧘‍♀️',
      duration: '10-20 minutes',
      difficulty: 'Intermediate'
    },
    {
      id: 'mindful-walking',
      title: 'Mindful Walking',
      description: 'Bring awareness to your steps and surroundings while walking.',
      icon: '🚶‍♀️',
      duration: '5-15 minutes',
      difficulty: 'Beginner'
    },
    {
      id: 'loving-kindness',
      title: 'Loving-Kindness Meditation',
      description: 'Cultivate compassion and positive feelings towards yourself and others.',
      icon: '💝',
      duration: '10-15 minutes',
      difficulty: 'Intermediate'
    },
    {
      id: 'gratitude',
      title: 'Gratitude Practice',
      description: 'Focus on things you\'re grateful for to shift your mindset positively.',
      icon: '🙏',
      duration: '5-10 minutes',
      difficulty: 'Beginner'
    },
    {
      id: 'visualization',
      title: 'Guided Visualization',
      description: 'Use your imagination to create peaceful, calming mental images.',
      icon: '🌅',
      duration: '10-20 minutes',
      difficulty: 'Advanced'
    }
  ];

  const breathingInstructions = {
    inhale: { text: 'Breathe In', duration: 4, color: 'bg-blue-500' },
    hold: { text: 'Hold', duration: 7, color: 'bg-yellow-500' },
    exhale: { text: 'Breathe Out', duration: 8, color: 'bg-green-500' }
  };

  useEffect(() => {
    let interval;
    if (isBreathingActive) {
      interval = setInterval(() => {
        setBreathingTimer(prev => {
          const currentPhase = breathingInstructions[breathingPhase];
          if (prev >= currentPhase.duration) {
            // Move to next phase
            if (breathingPhase === 'inhale') {
              setBreathingPhase('hold');
            } else if (breathingPhase === 'hold') {
              setBreathingPhase('exhale');
            } else {
              setBreathingPhase('inhale');
            }
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isBreathingActive, breathingPhase]);

  useEffect(() => {
    let interval;
    if (isMeditating && meditationTimeLeft > 0) {
      interval = setInterval(() => {
        setMeditationTimeLeft(prev => {
          if (prev <= 1) {
            setIsMeditating(false);
            showToast.success('Meditation session completed! 🧘‍♀️');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isMeditating, meditationTimeLeft]);

  const startBreathing = () => {
    setIsBreathingActive(true);
    setBreathingTimer(0);
    setBreathingPhase('inhale');
  };

  const stopBreathing = () => {
    setIsBreathingActive(false);
    setBreathingTimer(0);
    setBreathingPhase('inhale');
  };

  const startMeditation = () => {
    setMeditationTimeLeft(meditationTimer);
    setIsMeditating(true);
  };

  const stopMeditation = () => {
    setIsMeditating(false);
    setMeditationTimeLeft(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderBreathingExercise = () => (
    <div className="card">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">🫁 4-7-8 Breathing Exercise</h3>

      <div className="text-center mb-8">
        <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center text-white text-2xl font-bold transition-all duration-1000 ${breathingInstructions[breathingPhase].color}`}>
          {breathingInstructions[breathingPhase].text}
        </div>
        <div className="mt-4 text-lg font-medium">
          {breathingTimer} / {breathingInstructions[breathingPhase].duration}
        </div>
      </div>

      <div className="text-center space-y-4">
        <p className="text-gray-600">
          Inhale for 4 seconds, hold for 7 seconds, exhale for 8 seconds
        </p>
        <div className="space-x-4">
          {!isBreathingActive ? (
            <button onClick={startBreathing} className="btn btn-primary">
              Start Breathing Exercise
            </button>
          ) : (
            <button onClick={stopBreathing} className="btn btn-secondary">
              Stop Exercise
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const renderMeditationTimer = () => (
    <div className="card">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">🧘‍♀️ Meditation Timer</h3>

      <div className="text-center mb-8">
        <div className="text-6xl font-bold text-blue-600 mb-4">
          {formatTime(isMeditating ? meditationTimeLeft : meditationTimer)}
        </div>
        {isMeditating && (
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${((meditationTimer - meditationTimeLeft) / meditationTimer) * 100}%` }}
            ></div>
          </div>
        )}
      </div>

      {!isMeditating ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration (minutes)
            </label>
            <div className="flex space-x-2">
              {[5, 10, 15, 20, 30].map((minutes) => (
                <button
                  key={minutes}
                  onClick={() => setMeditationTimer(minutes * 60)}
                  className={`px-3 py-2 rounded-lg text-sm ${
                    meditationTimer === minutes * 60
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {minutes}m
                </button>
              ))}
            </div>
          </div>
          <button onClick={startMeditation} className="btn btn-primary w-full">
            Start Meditation
          </button>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-gray-600 mb-4">Focus on your breath and let thoughts pass by...</p>
          <button onClick={stopMeditation} className="btn btn-secondary">
            End Session
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🧘‍♀️ Mindfulness Toolkit</h1>
          <p className="text-gray-600">
            Practice mindfulness with guided exercises, breathing techniques, and meditation tools.
          </p>
        </div>

        {/* Active Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {renderBreathingExercise()}
          {renderMeditationTimer()}
        </div>

        {/* Exercise Library */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Exercise Library</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((exercise) => (
              <div key={exercise.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{exercise.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{exercise.title}</h3>
                <p className="text-gray-600 mb-4">{exercise.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>⏱️ {exercise.duration}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    exercise.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                    exercise.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {exercise.difficulty}
                  </span>
                </div>

                <button
                  onClick={() => setActiveExercise(exercise.id)}
                  className="btn btn-primary w-full text-sm"
                >
                  Start Exercise
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips */}
        <div className="card mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">💡 Mindfulness Tips</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Getting Started</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Start with just 5 minutes a day</li>
                <li>• Find a quiet, comfortable space</li>
                <li>• Be patient with yourself</li>
                <li>• Consistency is more important than duration</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">During Practice</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Focus on your breath as an anchor</li>
                <li>• Notice thoughts without judgment</li>
                <li>• Gently return attention when mind wanders</li>
                <li>• Use guided meditations if helpful</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MindfulnessToolkit;
