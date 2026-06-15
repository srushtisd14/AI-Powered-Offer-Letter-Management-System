import Sidebar from './Sidebar';
import {
  Users,
  Send,
  Clock,
  CheckCircle,
  TrendingUp,
  Sparkles,
  AlertCircle,
  FileText,
  Target
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface HRDashboardProps {
  onLogout: () => void;
  userRole: string;
}

export default function HRDashboard({ onLogout }: HRDashboardProps) {
  const stats = [
    { label: 'Active Candidates', value: '248', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', change: '+12%' },
    { label: 'Pending Offers', value: '23', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', change: '+5%' },
    { label: 'Offer Acceptance Rate', value: '75.6%', icon: Target, color: 'text-green-600', bg: 'bg-green-50', change: '+8%' },
    { label: 'Avg. Time to Hire', value: '12 days', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50', change: '-15%' },
  ];

  const trendData = [
    { month: 'Jan', accepted: 45, rejected: 12 },
    { month: 'Feb', accepted: 52, rejected: 10 },
    { month: 'Mar', accepted: 61, rejected: 15 },
    { month: 'Apr', accepted: 58, rejected: 8 },
    { month: 'May', accepted: 68, rejected: 11 },
  ];

  const departmentData = [
    { name: 'Engineering', value: 45, color: '#2563eb' },
    { name: 'Product', value: 25, color: '#8b5cf6' },
    { name: 'Design', value: 18, color: '#06b6d4' },
    { name: 'Marketing', value: 12, color: '#10b981' },
  ];

  const recentActivity = [
    { type: 'applied', candidate: 'Sarah Johnson', role: 'Software Engineering Intern', time: '2 min ago', icon: Users, color: 'text-blue-600' },
    { type: 'sent', candidate: 'Michael Chen', role: 'Product Design Intern', time: '15 min ago', icon: Send, color: 'text-purple-600' },
    { type: 'accepted', candidate: 'Emily Rodriguez', role: 'Data Science Intern', time: '1 hour ago', icon: CheckCircle, color: 'text-green-600' },
    { type: 'signed', candidate: 'David Kim', role: 'Marketing Intern', time: '2 hours ago', icon: FileText, color: 'text-cyan-600' },
  ];

  const aiInsights = [
    {
      type: 'warning',
      message: '12 offer letters missing joining dates',
      action: 'Review & update',
      icon: AlertCircle,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    },
    {
      type: 'suggestion',
      message: 'Recommended template: "Tech Internship 2026" for engineering roles',
      action: 'Apply template',
      icon: Sparkles,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      type: 'insight',
      message: '87% acceptance probability for pending offers',
      action: 'View details',
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
  ];

  const pendingSignatures = [
    { candidate: 'Jessica Wang', role: 'Business Analyst', deadline: '2 days left', urgent: true },
    { candidate: 'Alex Thompson', role: 'UX Research Intern', deadline: '5 days left', urgent: false },
    { candidate: 'Ryan Martinez', role: 'DevOps Intern', deadline: '1 day left', urgent: true },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
              <p className="text-sm text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Jessica Martinez</p>
                <p className="text-xs text-gray-500">HR Manager</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                JM
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 ${stat.bg} rounded-lg`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <span className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Offer Acceptance Trend</h2>
                <select className="text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-700">
                  <option>Last 6 months</option>
                  <option>Last year</option>
                </select>
              </div>

              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="accepted" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb', r: 4 }} name="Accepted" />
                  <Line type="monotone" dataKey="rejected" stroke="#dc2626" strokeWidth={3} dot={{ fill: '#dc2626', r: 4 }} name="Rejected" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Hiring by Department</h2>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Recent Activities</h2>
              </div>

              <div className="space-y-4">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
                      <div className={`p-2 bg-gray-50 rounded-lg ${activity.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-sm">{activity.candidate}</p>
                        <p className="text-xs text-gray-600 truncate">{activity.role}</p>
                        <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">AI Insights</h2>
              </div>

              <div className="space-y-3">
                {aiInsights.map((insight, index) => {
                  const Icon = insight.icon;
                  return (
                    <div key={index} className={`${insight.bg} border border-${insight.color.replace('text-', '')}/20 rounded-lg p-4`}>
                      <div className="flex items-start gap-3">
                        <Icon className={`w-5 h-5 ${insight.color} mt-0.5 flex-shrink-0`} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 mb-2">{insight.message}</p>
                          <button className="text-xs text-blue-600 font-semibold hover:underline">
                            {insight.action} →
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <FileText className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Pending Signatures</h2>
              </div>

              <div className="space-y-3">
                {pendingSignatures.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{item.candidate}</p>
                        <p className="text-xs text-gray-600">{item.role}</p>
                      </div>
                      {item.urgent && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded">
                          Urgent
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{item.deadline}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
