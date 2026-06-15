import Sidebar from './Sidebar';
import {
  ShieldCheck,
  Clock,
  FileText,
  CheckCircle,
  AlertCircle,
  Download,
  Filter,
  Search
} from 'lucide-react';
import { useState } from 'react';

interface AuditComplianceProps {
  onLogout: () => void;
  userRole: string;
}

export default function AuditCompliance({ onLogout }: AuditComplianceProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const complianceMetrics = [
    {
      label: 'Compliance Score',
      value: '98.5%',
      status: 'good',
      icon: ShieldCheck,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      label: 'Pending Reviews',
      value: '3',
      status: 'warning',
      icon: Clock,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    },
    {
      label: 'Documents Verified',
      value: '156',
      status: 'good',
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      label: 'Issues Detected',
      value: '2',
      status: 'alert',
      icon: AlertCircle,
      color: 'text-red-600',
      bg: 'bg-red-50'
    },
  ];

  const activityLogs = [
    {
      id: 1,
      action: 'Offer Letter Sent',
      user: 'Jessica Martinez',
      candidate: 'Sarah Johnson',
      role: 'Software Engineering Intern',
      timestamp: '2026-05-28 14:32:18',
      status: 'success',
      ipAddress: '192.168.1.45',
      details: 'Offer letter sent via email'
    },
    {
      id: 2,
      action: 'Offer Accepted',
      user: 'Michael Chen',
      candidate: 'Emily Rodriguez',
      role: 'Data Science Intern',
      timestamp: '2026-05-28 13:15:42',
      status: 'success',
      ipAddress: '192.168.1.38',
      details: 'Digital signature verified'
    },
    {
      id: 3,
      action: 'Template Modified',
      user: 'Sarah Williams',
      candidate: '-',
      role: 'Tech Internship 2026',
      timestamp: '2026-05-28 11:20:05',
      status: 'info',
      ipAddress: '192.168.1.52',
      details: 'Updated compensation clause'
    },
    {
      id: 4,
      action: 'Compliance Check Failed',
      user: 'System',
      candidate: 'David Kim',
      role: 'Marketing Intern',
      timestamp: '2026-05-28 10:45:33',
      status: 'warning',
      ipAddress: 'N/A',
      details: 'Missing joining date in offer letter'
    },
    {
      id: 5,
      action: 'Offer Rejected',
      user: 'David Park',
      candidate: 'Alex Thompson',
      role: 'UX Research Intern',
      timestamp: '2026-05-28 09:18:27',
      status: 'error',
      ipAddress: '192.168.1.61',
      details: 'Candidate declined offer'
    },
    {
      id: 6,
      action: 'Document Downloaded',
      user: 'Jessica Martinez',
      candidate: 'Sarah Johnson',
      role: 'Software Engineering Intern',
      timestamp: '2026-05-28 08:52:19',
      status: 'success',
      ipAddress: '192.168.1.45',
      details: 'Offer letter PDF downloaded'
    },
    {
      id: 7,
      action: 'Candidate Profile Created',
      user: 'Michael Chen',
      candidate: 'Jessica Wang',
      role: 'Business Analyst Intern',
      timestamp: '2026-05-27 16:30:44',
      status: 'success',
      ipAddress: '192.168.1.38',
      details: 'New candidate added to system'
    },
    {
      id: 8,
      action: 'Compliance Audit Passed',
      user: 'System',
      candidate: 'All Offers',
      role: 'Monthly Audit',
      timestamp: '2026-05-27 00:00:00',
      status: 'success',
      ipAddress: 'N/A',
      details: 'Automated compliance check completed'
    },
  ];

  const complianceChecks = [
    {
      check: 'All offer letters signed',
      status: 'passed',
      count: '118/118',
      lastCheck: '2026-05-28 12:00'
    },
    {
      check: 'Joining dates specified',
      status: 'failed',
      count: '144/156',
      lastCheck: '2026-05-28 12:00'
    },
    {
      check: 'Compensation within range',
      status: 'passed',
      count: '156/156',
      lastCheck: '2026-05-28 12:00'
    },
    {
      check: 'Legal clauses included',
      status: 'passed',
      count: '156/156',
      lastCheck: '2026-05-28 12:00'
    },
    {
      check: 'Background checks completed',
      status: 'warning',
      count: '115/118',
      lastCheck: '2026-05-28 12:00'
    },
  ];

  const statusColors = {
    success: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', icon: CheckCircle },
    error: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: AlertCircle },
    warning: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: AlertCircle },
    info: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: FileText },
  };

  const filteredLogs = activityLogs.filter(log =>
    (filterType === 'all' || log.status === filterType) &&
    (log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
     log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
     log.candidate.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex h-screen bg-background">
      <Sidebar onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-gray-900">Audit & Compliance</h1>
          <p className="text-sm text-gray-600 mt-1">Track activity logs and ensure compliance with regulations</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-4 gap-6 mb-8">
            {complianceMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 ${metric.bg} rounded-lg`}>
                      <Icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</div>
                  <div className="text-sm text-gray-600">{metric.label}</div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Activity Logs</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                  <Download className="w-4 h-4" />
                  Export Logs
                </button>
              </div>

              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search logs..."
                    className="w-full bg-white border border-gray-300 rounded-lg pl-11 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-900"
                  />
                </div>

                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="bg-white border border-gray-300 rounded-lg pl-11 pr-8 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer min-w-[150px] text-sm text-gray-900"
                  >
                    <option value="all">All Status</option>
                    <option value="success">Success</option>
                    <option value="warning">Warning</option>
                    <option value="error">Error</option>
                    <option value="info">Info</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {filteredLogs.map((log) => {
                  const statusStyle = statusColors[log.status as keyof typeof statusColors];
                  const StatusIcon = statusStyle.icon;

                  return (
                    <div key={log.id} className={`${statusStyle.bg} border ${statusStyle.border} rounded-lg p-4 hover:shadow-md transition-all`}>
                      <div className="flex items-start gap-4">
                        <div className={`p-2 bg-white rounded-lg`}>
                          <StatusIcon className={`w-4 h-4 ${statusStyle.text}`} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-900">{log.action}</h4>
                              <p className="text-sm text-gray-600">{log.details}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle.bg} ${statusStyle.text}`}>
                              {log.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-4 gap-4 text-xs text-gray-600 mb-2">
                            <div>
                              <span className="block text-gray-500">User</span>
                              <span className="font-medium text-gray-900">{log.user}</span>
                            </div>
                            <div>
                              <span className="block text-gray-500">Candidate</span>
                              <span className="font-medium text-gray-900">{log.candidate}</span>
                            </div>
                            <div>
                              <span className="block text-gray-500">Role</span>
                              <span className="font-medium text-gray-900 truncate">{log.role}</span>
                            </div>
                            <div>
                              <span className="block text-gray-500">IP Address</span>
                              <span className="font-medium text-gray-900">{log.ipAddress}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3 text-gray-500" />
                            <span className="text-xs text-gray-600">{log.timestamp}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Compliance Status</h2>
              </div>

              <div className="space-y-4">
                {complianceChecks.map((check, index) => {
                  const statusConfig = {
                    passed: { color: 'text-green-600', bg: 'bg-green-500', icon: CheckCircle },
                    failed: { color: 'text-red-600', bg: 'bg-red-500', icon: AlertCircle },
                    warning: { color: 'text-amber-600', bg: 'bg-amber-500', icon: AlertCircle },
                  };
                  const config = statusConfig[check.status as keyof typeof statusConfig];
                  const Icon = config.icon;

                  return (
                    <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <Icon className={`w-5 h-5 ${config.color} mt-0.5`} />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-1">{check.check}</h4>
                          <p className="text-sm text-gray-600">{check.count} compliant</p>
                        </div>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className={`h-2 rounded-full ${config.bg}`}
                          style={{
                            width: `${(parseInt(check.count.split('/')[0]) / parseInt(check.count.split('/')[1])) * 100}%`
                          }}
                        ></div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Clock className="w-3 h-3" />
                        <span>Last checked: {check.lastCheck}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button className="w-full mt-6 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm shadow-md">
                Run Full Compliance Audit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
