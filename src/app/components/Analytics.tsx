import Sidebar from './Sidebar';
import {
  TrendingUp,
  Users,
  CheckCircle,
  Clock,
  Target,
  Award,
  Calendar
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

interface AnalyticsProps {
  onLogout: () => void;
  userRole: string;
}

export default function Analytics({ onLogout }: AnalyticsProps) {
  const acceptanceData = [
    { month: 'Jan', accepted: 45, rejected: 12, pending: 8 },
    { month: 'Feb', accepted: 52, rejected: 10, pending: 6 },
    { month: 'Mar', accepted: 61, rejected: 15, pending: 10 },
    { month: 'Apr', accepted: 58, rejected: 8, pending: 12 },
    { month: 'May', accepted: 68, rejected: 11, pending: 9 },
  ];

  const hiringFunnelData = [
    { stage: 'Applied', count: 850 },
    { stage: 'Screened', count: 520 },
    { stage: 'Interviewed', count: 280 },
    { stage: 'Offered', count: 156 },
    { stage: 'Accepted', count: 118 },
  ];

  const departmentData = [
    { name: 'Engineering', value: 45 },
    { name: 'Product', value: 25 },
    { name: 'Design', value: 18 },
    { name: 'Marketing', value: 12 },
  ];

  const responseTimeData = [
    { week: 'Week 1', time: 4.2 },
    { week: 'Week 2', time: 3.8 },
    { week: 'Week 3', time: 3.5 },
    { week: 'Week 4', time: 3.2 },
  ];

  const COLORS = ['#2563eb', '#8b5cf6', '#06b6d4', '#10b981'];

  const metrics = [
    {
      label: 'Offer Acceptance Rate',
      value: '75.6%',
      change: '+5.2%',
      trend: 'up',
      icon: Target,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      label: 'Avg. Response Time',
      value: '3.2 days',
      change: '-24%',
      trend: 'down',
      icon: Clock,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      label: 'Conversion Rate',
      value: '13.9%',
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      label: 'Total Hires (YTD)',
      value: '284',
      change: '+18%',
      trend: 'up',
      icon: Award,
      color: 'text-cyan-600',
      bg: 'bg-cyan-50'
    },
  ];

  const performanceData = [
    { recruiter: 'Jessica Martinez', offers: 42, accepted: 35, rate: '83%' },
    { recruiter: 'Michael Chen', offers: 38, accepted: 29, rate: '76%' },
    { recruiter: 'Sarah Williams', offers: 35, accepted: 27, rate: '77%' },
    { recruiter: 'David Park', offers: 41, accepted: 27, rate: '66%' },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">Track hiring performance and offer metrics</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-4 gap-6 mb-8">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 ${metric.bg} rounded-lg`}>
                      <Icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                    <span className={`text-sm font-semibold ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</div>
                  <div className="text-sm text-gray-600">{metric.label}</div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Offer Acceptance Timeline</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={acceptanceData}>
                  <defs>
                    <linearGradient id="colorAccepted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="accepted"
                    stroke="#2563eb"
                    fillOpacity={1}
                    fill="url(#colorAccepted)"
                    name="Accepted"
                  />
                  <Line type="monotone" dataKey="rejected" stroke="#dc2626" name="Rejected" />
                  <Line type="monotone" dataKey="pending" stroke="#f59e0b" name="Pending" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Users className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Hiring Funnel</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={hiringFunnelData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" stroke="#6b7280" />
                  <YAxis dataKey="stage" type="category" stroke="#6b7280" width={100} />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Bar dataKey="count" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Target className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Hiring by Department</h2>
              </div>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Average Response Time</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="week" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: 'Days', angle: -90, position: 'insideLeft' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                  <Line
                    type="monotone"
                    dataKey="time"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ fill: '#2563eb', r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">HR Recruiter Performance</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Recruiter</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Offers Sent</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Accepted</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Acceptance Rate</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {performanceData.map((recruiter, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {recruiter.recruiter.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-gray-900">{recruiter.recruiter}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-900">{recruiter.offers}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-gray-900">{recruiter.accepted}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                          parseInt(recruiter.rate) >= 80 ? 'bg-green-100 text-green-700' :
                          parseInt(recruiter.rate) >= 70 ? 'bg-blue-100 text-blue-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {recruiter.rate}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div
                            className={`h-2.5 rounded-full ${
                              parseInt(recruiter.rate) >= 80 ? 'bg-green-600' :
                              parseInt(recruiter.rate) >= 70 ? 'bg-blue-600' :
                              'bg-amber-600'
                            }`}
                            style={{ width: recruiter.rate }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
