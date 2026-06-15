import React, { useState } from 'react';
import { Heart, Users, Calendar, MapPin, Clock, CheckCircle2, AlertCircle, Star, MessageCircle, Search, Filter, Plus } from 'lucide-react';

type CareTaskStatus = 'open' | 'matched' | 'in_progress' | 'completed';
type VolunteerSkill = 'medical' | 'errands' | 'companionship' | 'transport' | 'cooking' | 'childcare' | 'technology' | 'home_repair';
type TaskUrgency = 'low' | 'medium' | 'high' | 'critical';

interface CareTask {
  id: string;
  title: string;
  description: string;
  requester: {
    id: string;
    name: string;
    location: { address: string; lat: number; lng: number };
    avatar: string;
  };
  skills: VolunteerSkill[];
  urgency: TaskUrgency;
  status: CareTaskStatus;
  createdAt: Date;
  scheduledDate?: string;
  scheduledTime?: string;
  volunteer?: {
    id: string;
    name: string;
    rating: number;
    avatar: string;
  };
  matchedAt?: Date;
  completedAt?: Date;
  notes?: string;
  distance?: number;
}

interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: { address: string; lat: number; lng: number };
  skills: VolunteerSkill[];
  availability: { days: string[]; hours: { start: string; end: string } };
  rating: number;
  tasksCompleted: number;
  hoursContributed: number;
  bio: string;
  avatar: string;
  verified: boolean;
}

const SAMPLE_TASKS: CareTask[] = [
  {
    id: 'TASK-001',
    title: 'Grocery Shopping for Elderly Neighbor',
    description: 'Mrs. Kamau (82) needs someone to pick up groceries from the local market. She has a list ready and lives near the main road.',
    requester: {
      id: 'REQ-001',
      name: 'Grace Muthoni',
      location: { address: 'Kibera, Nairobi', lat: -1.3133, lng: 36.7865 },
      avatar: '👩'
    },
    skills: ['errands', 'transport'],
    urgency: 'high',
    status: 'open',
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    scheduledDate: '2026-06-16',
    scheduledTime: '10:00'
  },
  {
    id: 'TASK-002',
    title: 'Medication Pickup and Delivery',
    description: 'Daily medication pickup from Kenyatta Hospital pharmacy. Elderly patient unable to travel.',
    requester: {
      id: 'REQ-002',
      name: 'James Ochieng',
      location: { address: 'South B, Nairobi', lat: -1.3112, lng: 36.8467 },
      avatar: '👨'
    },
    skills: ['errands', 'transport', 'medical'],
    urgency: 'critical',
    status: 'matched',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    volunteer: {
      id: 'VOL-101',
      name: 'Sarah Wanjiku',
      rating: 4.9,
      avatar: '👩‍⚕️'
    },
    matchedAt: new Date(Date.now() - 1000 * 60 * 30),
    scheduledDate: '2026-06-16',
    scheduledTime: '09:00'
  },
  {
    id: 'TASK-003',
    title: 'Companionship Visit for Isolated Senior',
    description: 'Weekly visit to chat and keep company. Elderly person living alone, family away.',
    requester: {
      id: 'REQ-003',
      name: 'Mary Wambui',
      location: { address: 'Embakasi, Nairobi', lat: -1.3242, lng: 36.8789 },
      avatar: '👵'
    },
    skills: ['companionship'],
    urgency: 'medium',
    status: 'in_progress',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    volunteer: {
      id: 'VOL-102',
      name: 'David Kimani',
      rating: 5.0,
      avatar: '👨‍💼'
    },
    matchedAt: new Date(Date.now() - 1000 * 60 * 60 * 23),
    notes: 'First visit went well. Discussed gardening and family.',
    completedAt: new Date(Date.now() - 1000 * 60 * 60 * 22)
  },
  {
    id: 'TASK-004',
    title: 'Home Repair - Fix Leaking Tap',
    description: 'Senior citizen needs help fixing a leaking kitchen tap. Tools available on site.',
    requester: {
      id: 'REQ-004',
      name: 'Peter Njogu',
      location: { address: 'Runda, Nairobi', lat: -1.2467, lng: 36.8123 },
      avatar: '👴'
    },
    skills: ['home_repair'],
    urgency: 'low',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
    volunteer: {
      id: 'VOL-103',
      name: 'Mike Omondi',
      rating: 4.8,
      avatar: '🔧'
    },
    matchedAt: new Date(Date.now() - 1000 * 60 * 60 * 47),
    completedAt: new Date(Date.now() - 1000 * 60 * 60 * 46),
    notes: 'Completed successfully. Replaced washer and seal.'
  }
];

const SAMPLE_VOLUNTEERS: Volunteer[] = [
  {
    id: 'VOL-101',
    name: 'Sarah Wanjiku',
    email: 'sarah@example.com',
    phone: '+254700000001',
    location: { address: 'Westlands, Nairobi', lat: -1.2646, lng: 36.8167 },
    skills: ['medical', 'errands', 'transport'],
    availability: {
      days: ['Monday', 'Wednesday', 'Friday'],
      hours: { start: '09:00', end: '17:00' }
    },
    rating: 4.9,
    tasksCompleted: 127,
    hoursContributed: 340,
    bio: 'Nurse by profession, passionate about community care.',
    avatar: '👩‍⚕️',
    verified: true
  },
  {
    id: 'VOL-102',
    name: 'David Kimani',
    email: 'david@example.com',
    phone: '+254700000002',
    location: { address: 'Karen, Nairobi', lat: -1.3197, lng: 36.7136 },
    skills: ['companionship', 'technology'],
    availability: {
      days: ['Saturday', 'Sunday'],
      hours: { start: '10:00', end: '15:00' }
    },
    rating: 5.0,
    tasksCompleted: 89,
    hoursContributed: 210,
    bio: 'Retired teacher who enjoys spending time with seniors.',
    avatar: '👨‍💼',
    verified: true
  },
  {
    id: 'VOL-103',
    name: 'Mike Omondi',
    email: 'mike@example.com',
    phone: '+254700000003',
    location: { address: 'Kasarani, Nairobi', lat: -1.2481, lng: 36.8821 },
    skills: ['home_repair', 'technology'],
    availability: {
      days: ['Monday', 'Tuesday', 'Thursday'],
      hours: { start: '08:00', end: '16:00' }
    },
    rating: 4.8,
    tasksCompleted: 64,
    hoursContributed: 180,
    bio: 'Handyman available for minor home repairs.',
    avatar: '🔧',
    verified: true
  }
];

const URGENCY_COLORS: Record<TaskUrgency, { bg: string; text: string; border: string }> = {
  critical: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
  high: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' },
  medium: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-300' },
  low: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' }
};

const SKILL_LABELS: Record<VolunteerSkill, string> = {
  medical: 'Medical',
  errands: 'Errands',
  companionship: 'Companionship',
  transport: 'Transport',
  cooking: 'Cooking',
  childcare: 'Childcare',
  technology: 'Technology',
  home_repair: 'Home Repair'
};

export default function CareLoop() {
  const [view, setView] = useState<'tasks' | 'volunteers' | 'dashboard'>('tasks');
  const [tasks, setTasks] = useState<CareTask[]>(SAMPLE_TASKS);
  const [volunteers] = useState<Volunteer[]>(SAMPLE_VOLUNTEERS);
  const [selectedTask, setSelectedTask] = useState<CareTask | null>(null);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newTask, setNewTask] = useState<Partial<CareTask>>({
    title: '',
    description: '',
    skills: [],
    urgency: 'medium'
  });

  const openTasks = tasks.filter(t => t.status === 'open').length;
  const matchedTasks = tasks.filter(t => t.status === 'matched' || t.status === 'in_progress').length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalVolunteers = volunteers.length;
  const totalHours = volunteers.reduce((sum, v) => sum + v.hoursContributed, 0);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'open') return task.status === 'open';
    if (filter === 'matched') return task.status === 'matched' || task.status === 'in_progress';
    if (filter === 'completed') return task.status === 'completed';
    if (filter === 'my_tasks') return task.volunteer?.id === 'VOL-101';
    return true;
  }).filter(task => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query) ||
      task.skills.some(s => s.toLowerCase().includes(query))
    );
  });

  const submitTask = () => {
    if (!newTask.title || !newTask.description) return;
    const task: CareTask = {
      id: `TASK-${String(tasks.length + 1).padStart(3, '0')}`,
      title: newTask.title,
      description: newTask.description,
      requester: {
        id: 'REQ-NEW',
        name: 'You',
        location: { address: 'Your Location', lat: -1.2921, lng: 36.8219 },
        avatar: '👤'
      },
      skills: newTask.skills as VolunteerSkill[] || [],
      urgency: (newTask.urgency as TaskUrgency) || 'medium',
      status: 'open',
      createdAt: new Date(),
      scheduledDate: newTask.scheduledDate,
      scheduledTime: newTask.scheduledTime
    };
    setTasks([task, ...tasks]);
    setShowTaskForm(false);
    setNewTask({
      title: '',
      description: '',
      skills: [],
      urgency: 'medium'
    });
  };

  const matchVolunteer = (taskId: string, volunteerId: string) => {
    const volunteer = volunteers.find(v => v.id === volunteerId);
    if (!volunteer) return;
    setTasks(prev => prev.map(task => {
      if (task.id === taskId && task.status === 'open') {
        return {
          ...task,
          status: 'matched' as CareTaskStatus,
          volunteer: {
            id: volunteer.id,
            name: volunteer.name,
            rating: volunteer.rating,
            avatar: volunteer.avatar
          },
          matchedAt: new Date()
        };
      }
      return task;
    }));
    setSelectedTask(null);
  };

  const completeTask = (taskId: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        return {
          ...task,
          status: 'completed' as CareTaskStatus,
          completedAt: new Date()
        };
      }
      return task;
    }));
    setSelectedTask(null);
  };

  const timeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-pink-500 to-purple-600 text-white p-2 rounded-xl">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">CareLoop</h1>
                <p className="text-sm text-gray-500">Community Care Coordination</p>
              </div>
            </div>
            <nav className="flex gap-2">
              <button onClick={() => setView('tasks')} className={`px-4 py-2 rounded-lg font-medium transition ${view === 'tasks' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Users className="w-4 h-4 inline mr-1" />
                Tasks
              </button>
              <button onClick={() => setView('volunteers')} className={`px-4 py-2 rounded-lg font-medium transition ${view === 'volunteers' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Heart className="w-4 h-4 inline mr-1" />
                Volunteers
              </button>
              <button onClick={() => setView('dashboard')} className={`px-4 py-2 rounded-lg font-medium transition ${view === 'dashboard' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Activity className="w-4 h-4 inline mr-1" />
                Dashboard
              </button>
            </nav>
          </div>
        </div>
      </header>

      {view === 'dashboard' && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Community Impact Dashboard</h2>
            <p className="text-gray-600">Track the collective impact of our care network</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="bg-red-100 p-3 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-sm text-gray-500">Open</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{openTasks}</div>
              <div className="text-sm text-gray-600">Tasks Awaiting Help</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-sm text-gray-500">In Progress</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{matchedTasks}</div>
              <div className="text-sm text-gray-600">Active Care</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="bg-green-100 p-3 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-sm text-gray-500">Done</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{completedTasks}</div>
              <div className="text-sm text-gray-600">Tasks Completed</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-sm text-gray-500">Active</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{totalVolunteers}</div>
              <div className="text-sm text-gray-600">Volunteers</div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
            <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {tasks.slice(0, 5).map(task => (
                <div key={task.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{task.title}</p>
                    <p className="text-sm text-gray-500">by {task.requester.name} • {timeAgo(task.createdAt)}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                    task.status === 'open' ? 'bg-blue-100 text-blue-800' :
                    task.status === 'matched' ? 'bg-yellow-100 text-yellow-800' :
                    task.status === 'in_progress' ? 'bg-purple-100 text-purple-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {view === 'tasks' && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Care Tasks</h2>
              <p className="text-gray-600">Find ways to help neighbors in need</p>
            </div>
            <button
              onClick={() => setShowTaskForm(true)}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-lg transition"
            >
              <Plus className="w-5 h-5" />
              Request Help
            </button>
          </div>

          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filter}
                onChange={e => setFilter(e.target.value)}
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Tasks</option>
                <option value="open">Open</option>
                <option value="matched">In Progress</option>
                <option value="completed">Completed</option>
                <option value="my_tasks">My Tasks</option>
              </select>
            </div>
          </div>

          {showTaskForm && (
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 mb-6">
              <h3 className="text-lg font-bold mb-4">Request Care Help</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Task Title</label>
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Brief description of what you need"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    value={newTask.description}
                    onChange={e => setNewTask({ ...newTask, description: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg h-24"
                    placeholder="Provide details about the task"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Skills Needed</label>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(SKILL_LABELS).map(skill => (
                      <button
                        key={skill}
                        onClick={() => {
                          const skills = newTask.skills as string[] || [];
                          const updated = skills.includes(skill)
                            ? skills.filter(s => s !== skill)
                            : [...skills, skill];
                          setNewTask({ ...newTask, skills: updated });
                        }}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize ${
                          (newTask.skills as string[] || []).includes(skill)
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {SKILL_LABELS[skill as VolunteerSkill]}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Urgency</label>
                  <select
                    value={newTask.urgency}
                    onChange={e => setNewTask({ ...newTask, urgency: e.target.value as TaskUrgency })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option value="low">Low - Flexible timing</option>
                    <option value="medium">Medium - Within 2-3 days</option>
                    <option value="high">High - Within 24 hours</option>
                    <option value="critical">Critical - Immediate help needed</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <button onClick={submitTask} disabled={!newTask.title || !newTask.description} className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-lg font-bold hover:shadow-lg disabled:bg-gray-300 disabled:cursor-not-allowed transition">
                    Submit Request
                  </button>
                  <button onClick={() => setShowTaskForm(false)} className="px-6 py-3 border rounded-lg font-medium hover:bg-gray-50">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {filteredTasks.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No tasks found</p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <div
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-0.5 text-xs font-bold rounded ${URGENCY_COLORS[task.urgency].bg} ${URGENCY_COLORS[task.urgency].text}`}>
                          {task.urgency.toUpperCase()}
                        </span>
                        <span className="text-sm text-gray-500">{task.id}</span>
                        <span className={`px-2 py-0.5 text-xs border rounded ${
                          task.status === 'open' ? 'bg-blue-100 text-blue-800' :
                          task.status === 'matched' ? 'bg-yellow-100 text-yellow-800' :
                          task.status === 'in_progress' ? 'bg-purple-100 text-purple-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {task.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-800 mb-1">{task.title}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {task.requester.location.address}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {timeAgo(task.createdAt)}
                        </span>
                      </div>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {task.skills.map(skill => (
                          <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {SKILL_LABELS[skill]}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      )}

      {view === 'volunteers' && (
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Volunteer Network</h2>
            <p className="text-gray-600">Connect with verified community helpers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {volunteers.map(volunteer => (
              <div key={volunteer.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{volunteer.avatar}</div>
                    <div>
                      <h3 className="font-bold text-gray-800">{volunteer.name}</h3>
                      <div className="flex items-center gap-1">
                        {renderStars(volunteer.rating)}
                        <span className="text-sm text-gray-600 ml-1">{volunteer.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                  {volunteer.verified && (
                    <span className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{volunteer.location.address}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{volunteer.tasksCompleted} tasks</span>
                    <span>{volunteer.hoursContributed}h contributed</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4">{volunteer.bio}</p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {volunteer.skills.map(skill => (
                      <span key={skill} className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                        {SKILL_LABELS[skill]}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-gray-500 mb-4">
                  <p className="font-medium text-gray-700">Availability:</p>
                  <p>{volunteer.availability.days.join(', ')} • {volunteer.availability.hours.start} - {volunteer.availability.hours.end}</p>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700 flex items-center justify-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    Contact
                  </button>
                  <button className="flex-1 border border-purple-600 text-purple-600 py-2 rounded-lg font-medium hover:bg-purple-50">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedTask(null)}>
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className={`px-2 py-1 text-xs font-bold rounded inline-block mb-2 ${URGENCY_COLORS[selectedTask.urgency].bg} ${URGENCY_COLORS[selectedTask.urgency].text}`}>
                    {selectedTask.urgency.toUpperCase()}
                  </span>
                  <h3 className="text-xl font-bold text-gray-800">{selectedTask.title}</h3>
                  <p className="text-sm text-gray-500">{selectedTask.id}</p>
                </div>
                <button onClick={() => setSelectedTask(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Description</h4>
                  <p className="text-gray-600">{selectedTask.description}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Requester</h4>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{selectedTask.requester.avatar}</span>
                    <div>
                      <p className="font-medium">{selectedTask.requester.name}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {selectedTask.requester.location.address}
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Skills Required</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTask.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded capitalize">
                        {SKILL_LABELS[skill]}
                      </span>
                    ))}
                  </div>
                </div>
                {selectedTask.scheduledDate && (
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Scheduled</h4>
                    <p className="text-gray-600">
                      {new Date(selectedTask.scheduledDate + 'T' + (selectedTask.scheduledTime || '00:00')).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      at {selectedTask.scheduledTime}
                    </p>
                  </div>
                )}
                {selectedTask.volunteer && (
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-1">Assigned Volunteer</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{selectedTask.volunteer.avatar}</span>
                      <span className="font-medium">{selectedTask.volunteer.name}</span>
                      <div className="flex items-center gap-1">
                        {renderStars(selectedTask.volunteer.rating)}
                        <span className="text-sm text-gray-600">({selectedTask.volunteer.rating.toFixed(1)})</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                {selectedTask.status === 'open' && (
                  <>
                    <button
                      onClick={() => {
                        const matchedVolunteer = volunteers[0];
                        matchVolunteer(selectedTask.id, matchedVolunteer.id);
                      }}
                      className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700"
                    >
                      Assign Volunteer
                    </button>
                    <button
                      onClick={completeTask}
                      className="px-6 py-3 border border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50"
                    >
                      Complete
                    </button>
                  </>
                )}
                {(selectedTask.status === 'matched' || selectedTask.status === 'in_progress') && (
                  <button
                    onClick={completeTask}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
                  >
                    Mark as Completed
                  </button>
                )}
                <button onClick={() => setSelectedTask(null)} className="px-6 py-3 border rounded-lg font-medium hover:bg-gray-50">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
