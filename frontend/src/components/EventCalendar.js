import React, { useState, useEffect } from 'react';
import { showToast } from '../utils/toast';

const EventCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showEventForm, setShowEventForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    type: 'appointment',
    time: '',
    description: '',
    reminder: true
  });

  const eventTypes = [
    { id: 'appointment', name: 'Therapy Appointment', icon: '👨‍⚕️', color: 'bg-blue-500' },
    { id: 'group', name: 'Group Session', icon: '👥', color: 'bg-green-500' },
    { id: 'medication', name: 'Medication Reminder', icon: '💊', color: 'bg-purple-500' },
    { id: 'exercise', name: 'Exercise/Wellness', icon: '💪', color: 'bg-orange-500' },
    { id: 'mindfulness', name: 'Mindfulness Practice', icon: '🧘‍♀️', color: 'bg-indigo-500' },
    { id: 'social', name: 'Social Activity', icon: '🎉', color: 'bg-pink-500' },
    { id: 'personal', name: 'Personal Goal', icon: '🎯', color: 'bg-yellow-500' },
    { id: 'other', name: 'Other', icon: '📅', color: 'bg-gray-500' }
  ];

  useEffect(() => {
    // Load events from localStorage
    const savedEvents = localStorage.getItem('calendarEvents');
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    } else {
      // Add some sample events
      const sampleEvents = [
        {
          id: 1,
          title: 'Therapy Session with Dr. Johnson',
          type: 'appointment',
          date: new Date().toISOString().split('T')[0],
          time: '14:00',
          description: 'Weekly therapy session',
          reminder: true
        },
        {
          id: 2,
          title: 'Morning Meditation',
          type: 'mindfulness',
          date: new Date().toISOString().split('T')[0],
          time: '08:00',
          description: '15-minute mindfulness practice',
          reminder: true
        },
        {
          id: 3,
          title: 'Group Therapy',
          type: 'group',
          date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          time: '10:00',
          description: 'Weekly group therapy session',
          reminder: true
        }
      ];
      setEvents(sampleEvents);
      localStorage.setItem('calendarEvents', JSON.stringify(sampleEvents));
    }
  }, []);

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getEventsForDate = (date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDateClick = (day) => {
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(clickedDate);
  };

  const handleAddEvent = () => {
    if (!selectedDate || !newEvent.title.trim()) {
      showToast.validation('Please select a date and enter an event title');
      return;
    }

    const event = {
      id: Date.now(),
      ...newEvent,
      date: selectedDate.toISOString().split('T')[0]
    };

    const updatedEvents = [...events, event];
    setEvents(updatedEvents);
    localStorage.setItem('calendarEvents', JSON.stringify(updatedEvents));

    setNewEvent({ title: '', type: 'appointment', time: '', description: '', reminder: true });
    setShowEventForm(false);
    showToast.saved('Event');
  };

  const handleDeleteEvent = (eventId) => {
    const updatedEvents = events.filter(event => event.id !== eventId);
    setEvents(updatedEvents);
    localStorage.setItem('calendarEvents', JSON.stringify(updatedEvents));
    showToast.deleted('Event');
  };

  const getEventTypeInfo = (type) => {
    return eventTypes.find(t => t.id === type) || eventTypes[eventTypes.length - 1];
  };

  const formatTime = (time) => {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📅 Event Calendar</h1>
          <p className="text-gray-600">
            Schedule and track your therapy appointments, wellness activities, and personal goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="card">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={handlePrevMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  ←
                </button>
                <h2 className="text-xl font-semibold text-gray-900">
                  {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </h2>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  →
                </button>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-0 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="p-2 text-center text-sm font-medium text-gray-600">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-0 border border-gray-200">
                {Array.from({ length: getFirstDayOfMonth(currentDate) }, (_, i) => (
                  <div key={`empty-${i}`} className="h-24 border border-gray-200"></div>
                ))}

                {Array.from({ length: getDaysInMonth(currentDate) }, (_, i) => {
                  const day = i + 1;
                  const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                  const dayEvents = getEventsForDate(date);
                  const isToday = date.toDateString() === new Date().toDateString();
                  const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();

                  return (
                    <div
                      key={day}
                      onClick={() => handleDateClick(day)}
                      className={`h-24 border border-gray-200 p-1 cursor-pointer hover:bg-gray-50 ${
                        isToday ? 'bg-blue-50 border-blue-300' : ''
                      } ${isSelected ? 'bg-blue-100 border-blue-500' : ''}`}
                    >
                      <div className={`text-sm font-medium ${isToday ? 'text-blue-600' : 'text-gray-900'}`}>
                        {day}
                      </div>
                      <div className="mt-1 space-y-1">
                        {dayEvents.slice(0, 2).map((event) => {
                          const eventType = getEventTypeInfo(event.type);
                          return (
                            <div
                              key={event.id}
                              className={`text-xs p-1 rounded text-white truncate ${eventType.color}`}
                              title={event.title}
                            >
                              {event.time && formatTime(event.time)} {event.title}
                            </div>
                          );
                        })}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-gray-500">+{dayEvents.length - 2} more</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Add Event */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Add Event</h3>
                <button
                  onClick={() => setShowEventForm(!showEventForm)}
                  className="btn btn-primary text-sm"
                >
                  {showEventForm ? 'Cancel' : 'New Event'}
                </button>
              </div>

              {selectedDate && (
                <p className="text-sm text-gray-600 mb-4">
                  Selected: {selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              )}

              {showEventForm && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Title
                    </label>
                    <input
                      type="text"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter event title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Type
                    </label>
                    <select
                      value={newEvent.type}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {eventTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.icon} {type.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Time (optional)
                    </label>
                    <input
                      type="time"
                      value={newEvent.time}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description (optional)
                    </label>
                    <textarea
                      value={newEvent.description}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Add event details"
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="reminder"
                      checked={newEvent.reminder}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, reminder: e.target.checked }))}
                      className="mr-2"
                    />
                    <label htmlFor="reminder" className="text-sm text-gray-700">
                      Set reminder
                    </label>
                  </div>

                  <button
                    onClick={handleAddEvent}
                    className="btn btn-primary w-full"
                  >
                    Add Event
                  </button>
                </div>
              )}
            </div>

            {/* Selected Date Events */}
            {selectedDate && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Events for {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </h3>

                {getEventsForDate(selectedDate).length === 0 ? (
                  <p className="text-gray-600 text-sm">No events scheduled for this date.</p>
                ) : (
                  <div className="space-y-3">
                    {getEventsForDate(selectedDate).map((event) => {
                      const eventType = getEventTypeInfo(event.type);
                      return (
                        <div key={event.id} className="border border-gray-200 rounded-lg p-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-2">
                              <div className="text-lg">{eventType.icon}</div>
                              <div>
                                <h4 className="font-medium text-gray-900">{event.title}</h4>
                                {event.time && (
                                  <p className="text-sm text-gray-600">{formatTime(event.time)}</p>
                                )}
                                {event.description && (
                                  <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                                )}
                              </div>
                            </div>
                            <button
                              onClick={() => handleDeleteEvent(event.id)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;
