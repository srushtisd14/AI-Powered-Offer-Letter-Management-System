import { useState } from 'react';
import { useNavigate } from 'react-router';
import Sidebar from './Sidebar';
import {
  Search,
  Filter,
  Eye,
  FileText,
  Send,
  Edit,
  Download,
  Mail,
  Phone,
  Calendar
} from 'lucide-react';

interface CandidateManagementProps {
  onLogout: () => void;
  userRole: string;
}

export default function CandidateManagement({ onLogout }: CandidateManagementProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const candidates = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 123-4567',
      role: 'Software Engineering Intern',
      status: 'offer-sent',
      appliedDate: '2026-05-15',
      education: 'BS Computer Science, MIT'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'mchen@email.com',
      phone: '+1 (555) 234-5678',
      role: 'Product Design Intern',
      status: 'screening',
      appliedDate: '2026-05-20',
      education: 'BFA Design, RISD'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      phone: '+1 (555) 345-6789',
      role: 'Data Science Intern',
      status: 'accepted',
      appliedDate: '2026-05-10',
      education: 'MS Data Science, Stanford'
    },
    {
      id: 4,
      name: 'David Kim',
      email: 'dkim@email.com',
      phone: '+1 (555) 456-7890',
      role: 'Marketing Intern',
      status: 'offer-sent',
      appliedDate: '2026-05-18',
      education: 'BA Marketing, NYU'
    },
    {
      id: 5,
      name: 'Jessica Wang',
      email: 'jwang@email.com',
      phone: '+1 (555) 567-8901',
      role: 'Business Analyst Intern',
      status: 'new',
      appliedDate: '2026-05-25',
      education: 'MBA, Harvard'
    },
    {
      id: 6,
      name: 'Alex Thompson',
      email: 'athompson@email.com',
      phone: '+1 (555) 678-9012',
      role: 'UX Research Intern',
      status: 'screening',
      appliedDate: '2026-05-22',
      education: 'MS HCI, Carnegie Mellon'
    },
  ];

  const statusColors = {
    'new': { bg: 'bg-blue-50', text: 'text-blue-700', label: 'New' },
    'screening': { bg: 'bg-amber-50', text: 'text-amber-700', label: 'Screening' },
    'offer-sent': { bg: 'bg-purple-50', text: 'text-purple-700', label: 'Offer Sent' },
    'accepted': { bg: 'bg-green-50', text: 'text-green-700', label: 'Accepted' },
    'rejected': { bg: 'bg-red-50', text: 'text-red-700', label: 'Rejected' },
  };

  const filteredCandidates = candidates.filter(c =>
    (filterStatus === 'all' || c.status === filterStatus) &&
    (c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
     c.role.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex h-screen bg-background">
      <Sidebar onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-gray-900">Candidate Management</h1>
          <p className="text-sm text-gray-600 mt-1">Manage and track all candidate applications</p>
        </div>

        <div className="p-8">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mb-6">
            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name, email, or role..."
                  className="w-full bg-white border border-gray-300 rounded-lg pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-white border border-gray-300 rounded-lg pl-11 pr-8 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer min-w-[180px] text-gray-900"
                >
                  <option value="all">All Status</option>
                  <option value="new">New</option>
                  <option value="screening">Screening</option>
                  <option value="offer-sent">Offer Sent</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {filteredCandidates.map((candidate) => {
                const status = statusColors[candidate.status as keyof typeof statusColors];

                return (
                  <div key={candidate.id} className="bg-gray-50 border border-gray-200 rounded-lg p-5 hover:border-blue-300 hover:shadow-md transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {candidate.name.split(' ').map(n => n[0]).join('')}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-bold text-lg text-gray-900">{candidate.name}</h3>
                            <p className="text-sm text-gray-600">{candidate.role}</p>
                          </div>

                          <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${status.bg} ${status.text}`}>
                            {status.label}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Mail className="w-4 h-4" />
                            <span className="truncate">{candidate.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Phone className="w-4 h-4" />
                            <span>{candidate.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span>Applied: {new Date(candidate.appliedDate).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                            <Eye className="w-4 h-4" />
                            View Profile
                          </button>

                          <button
                            onClick={() => navigate(`/hr/offer-builder/${candidate.id}`)}
                            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
                          >
                            <FileText className="w-4 h-4" />
                            Create Offer
                          </button>

                          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                            <Send className="w-4 h-4" />
                            Send Offer
                          </button>

                          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                            <Download className="w-4 h-4" />
                            Resume
                          </button>

                          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                            <Edit className="w-4 h-4" />
                            Edit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
