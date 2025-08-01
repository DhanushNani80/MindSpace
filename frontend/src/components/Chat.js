import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Chat = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [selectedCounselor, setSelectedCounselor] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const counselors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialization: 'Anxiety & Depression',
      status: 'online',
      avatar: '👩‍⚕️',
      rating: 4.9,
      experience: '8 years'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialization: 'Stress Management',
      status: 'online',
      avatar: '👨‍⚕️',
      rating: 4.8,
      experience: '6 years'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialization: 'Relationship Issues',
      status: 'away',
      avatar: '👩‍⚕️',
      rating: 4.7,
      experience: '10 years'
    },
    {
      id: 4,
      name: 'Dr. David Kim',
      specialization: 'Trauma & PTSD',
      status: 'offline',
      avatar: '👨‍⚕️',
      rating: 4.9,
      experience: '12 years'
    }
  ];

  useEffect(() => {
    // Load chat history from localStorage
    const savedMessages = localStorage.getItem('chatMessages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedCounselor) return;

    const message = {
      id: Date.now(),
      text: newMessage,
      sender: 'user',
      timestamp: new Date().toISOString(),
      counselorId: selectedCounselor.id
    };

    const updatedMessages = [...messages, message];
    setMessages(updatedMessages);
    localStorage.setItem('chatMessages', JSON.stringify(updatedMessages));
    setNewMessage('');

    // Simulate counselor typing
    setIsTyping(true);
    setTimeout(() => {
      const counselorResponse = {
        id: Date.now() + 1,
        text: generateCounselorResponse(newMessage),
        sender: 'counselor',
        timestamp: new Date().toISOString(),
        counselorId: selectedCounselor.id,
        counselorName: selectedCounselor.name
      };

      const finalMessages = [...updatedMessages, counselorResponse];
      setMessages(finalMessages);
      localStorage.setItem('chatMessages', JSON.stringify(finalMessages));
      setIsTyping(false);
    }, 2000);
  };

  const generateCounselorResponse = (userMessage) => {
    const responses = [
      "Thank you for sharing that with me. How are you feeling about this situation right now?",
      "I understand this must be difficult for you. Can you tell me more about what's been on your mind?",
      "It sounds like you're going through a challenging time. What support systems do you have in place?",
      "I hear you, and your feelings are completely valid. Have you tried any coping strategies that have helped before?",
      "That's a lot to process. Let's take this one step at a time. What feels most urgent to you right now?",
      "Thank you for trusting me with this. How long have you been experiencing these feelings?",
      "I appreciate your openness. What would you like to focus on in our conversation today?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredMessages = selectedCounselor
    ? messages.filter(msg => msg.counselorId === selectedCounselor.id)
    : [];

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">💬 Chat with Counselors</h1>
          <p className="text-gray-600">
            Connect with professional counselors for real-time support and guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Counselors List */}
          <div className="lg:col-span-1">
            <div className="card">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Counselors</h2>

              <div className="space-y-3">
                {counselors.map((counselor) => (
                  <div
                    key={counselor.id}
                    onClick={() => setSelectedCounselor(counselor)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedCounselor?.id === counselor.id
                        ? 'bg-blue-100 border-2 border-blue-500'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="text-2xl">{counselor.avatar}</div>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(counselor.status)}`}></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {counselor.name}
                        </p>
                        <p className="text-xs text-gray-600 truncate">
                          {counselor.specialization}
                        </p>
                        <div className="flex items-center space-x-1 mt-1">
                          <span className="text-xs">⭐ {counselor.rating}</span>
                          <span className="text-xs text-gray-500">• {counselor.experience}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <div className="card h-96 flex flex-col">
              {selectedCounselor ? (
                <>
                  {/* Chat Header */}
                  <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="text-2xl">{selectedCounselor.avatar}</div>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(selectedCounselor.status)}`}></div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{selectedCounselor.name}</h3>
                        <p className="text-sm text-gray-600">{selectedCounselor.specialization}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                        📞
                      </button>
                      <button className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                        📹
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {filteredMessages.length === 0 ? (
                      <div className="text-center py-8">
                        <div className="text-4xl mb-2">👋</div>
                        <p className="text-gray-600">Start a conversation with {selectedCounselor.name}</p>
                        <p className="text-sm text-gray-500 mt-2">
                          Remember: This is a safe space to share your thoughts and feelings.
                        </p>
                      </div>
                    ) : (
                      filteredMessages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.sender === 'user'
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-200 text-gray-900'
                          }`}>
                            {message.sender === 'counselor' && (
                              <p className="text-xs font-medium mb-1 opacity-75">
                                {message.counselorName}
                              </p>
                            )}
                            <p className="text-sm">{message.text}</p>
                            <p className={`text-xs mt-1 ${
                              message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                            }`}>
                              {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                      ))
                    )}

                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type your message..."
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="btn btn-primary px-6"
                      >
                        Send
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      💡 Tip: Be open and honest about your feelings. Your counselor is here to help.
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">💬</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Counselor</h3>
                    <p className="text-gray-600">Choose a counselor from the list to start chatting</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Emergency Notice */}
        <div className="card mt-8 bg-red-50 border-l-4 border-red-500">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🚨</div>
            <div>
              <h3 className="text-lg font-semibold text-red-900">Crisis Support</h3>
              <p className="text-red-800">
                If you're experiencing a mental health emergency, please contact:
              </p>
              <div className="mt-2 space-y-1 text-sm text-red-700">
                <p>• National Suicide Prevention Lifeline: 988</p>
                <p>• Crisis Text Line: Text HOME to 741741</p>
                <p>• Emergency Services: 911</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
