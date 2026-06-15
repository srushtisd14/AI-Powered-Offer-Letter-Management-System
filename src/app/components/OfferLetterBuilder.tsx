import { useState } from 'react';
import { useParams } from 'react-router';
import Sidebar from './Sidebar';
import {
  Sparkles,
  Download,
  Send,
  DollarSign,
  Calendar,
  MapPin,
  Briefcase,
  FileText,
  CheckCircle,
  Circle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface OfferLetterBuilderProps {
  onLogout: () => void;
  userRole: string;
}

export default function OfferLetterBuilder({ onLogout }: OfferLetterBuilderProps) {
  const { candidateId } = useParams();
  const [formData, setFormData] = useState({
    candidateName: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    role: 'Software Engineering Intern',
    department: 'Engineering',
    baseSalary: '85000',
    bonus: '10000',
    equity: '5000',
    joiningDate: '2026-07-01',
    workMode: 'Hybrid',
    location: 'San Francisco, CA',
  });

  const salaryBreakdown = [
    { name: 'Base', value: parseInt(formData.baseSalary) || 0 },
    { name: 'Bonus', value: parseInt(formData.bonus) || 0 },
    { name: 'Equity', value: parseInt(formData.equity) || 0 },
  ];

  const workflowSteps = [
    { label: 'Profile Creation', status: 'completed' },
    { label: 'Resume Screening', status: 'completed' },
    { label: 'Offer Generation', status: 'current' },
    { label: 'Approval', status: 'pending' },
    { label: 'Sent', status: 'pending' },
    { label: 'Viewed', status: 'pending' },
    { label: 'Accepted', status: 'pending' },
  ];

  const totalCompensation = parseInt(formData.baseSalary || '0') +
                           parseInt(formData.bonus || '0') +
                           parseInt(formData.equity || '0');

  return (
    <div className="flex h-screen bg-background">
      <Sidebar onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-gray-900">Offer Letter Builder</h1>
          <p className="text-sm text-gray-600 mt-1">Create and customize offer letters with AI assistance</p>
        </div>

        <div className="p-8">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mb-6">
            <div className="flex items-center gap-2 mb-6">
              <FileText className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">Offer Workflow Tracker</h2>
            </div>

            <div className="flex items-center justify-between">
              {workflowSteps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                      step.status === 'completed' ? 'bg-green-100 text-green-700' :
                      step.status === 'current' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-400'
                    }`}>
                      {step.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </div>
                    <span className="text-xs text-center max-w-[80px] text-gray-700">{step.label}</span>
                  </div>
                  {index < workflowSteps.length - 1 && (
                    <div className={`h-0.5 w-16 mx-2 ${
                      step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Candidate Details</h2>
                <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Auto-fill</span>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Candidate Name</label>
                  <input
                    type="text"
                    value={formData.candidateName}
                    onChange={(e) => setFormData({...formData, candidateName: e.target.value})}
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Internship Role</label>
                    <input
                      type="text"
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Department</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({...formData, department: e.target.value})}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    >
                      <option>Engineering</option>
                      <option>Product</option>
                      <option>Design</option>
                      <option>Marketing</option>
                      <option>Sales</option>
                    </select>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-5">
                  <h3 className="font-semibold mb-4 flex items-center gap-2 text-gray-900">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    Compensation Details
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Annual Stipend ($)</label>
                      <input
                        type="number"
                        value={formData.baseSalary}
                        onChange={(e) => setFormData({...formData, baseSalary: e.target.value})}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Performance Bonus ($)</label>
                      <input
                        type="number"
                        value={formData.bonus}
                        onChange={(e) => setFormData({...formData, bonus: e.target.value})}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Equity Package ($)</label>
                      <input
                        type="number"
                        value={formData.equity}
                        onChange={(e) => setFormData({...formData, equity: e.target.value})}
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Joining Date</label>
                    <input
                      type="date"
                      value={formData.joiningDate}
                      onChange={(e) => setFormData({...formData, joiningDate: e.target.value})}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Work Mode</label>
                    <select
                      value={formData.workMode}
                      onChange={(e) => setFormData({...formData, workMode: e.target.value})}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    >
                      <option>Remote</option>
                      <option>Hybrid</option>
                      <option>On-site</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">Office Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">AI Suggestion</p>
                      <p className="text-xs text-gray-600 mb-2">Based on similar roles, we recommend adding:</p>
                      <div className="flex gap-2">
                        <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 font-medium">
                          Health Insurance
                        </button>
                        <button className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 font-medium">
                          Learning Budget
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-gray-900">Offer Letter Preview</h2>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                      <Download className="w-4 h-4" />
                      Download PDF
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                      <Send className="w-4 h-4" />
                      Send Offer
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-6 max-h-[600px] overflow-y-auto">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-4"></div>
                    <h3 className="text-2xl font-bold text-gray-900">TechCorp Inc.</h3>
                    <p className="text-sm text-gray-600">Innovating the Future</p>
                  </div>

                  <div className="border-t border-b border-gray-200 py-4">
                    <p className="text-sm text-gray-600">Date: {new Date().toLocaleDateString()}</p>
                  </div>

                  <div>
                    <p className="mb-4 text-gray-900">Dear {formData.candidateName},</p>
                    <p className="mb-4 text-sm leading-relaxed text-gray-700">
                      We are pleased to offer you the position of <strong>{formData.role}</strong> in our {formData.department} department.
                      We believe your skills and experience will be a valuable asset to our team.
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                    <h4 className="font-semibold text-gray-900">Position Details</h4>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="text-gray-600 text-xs">Role</p>
                          <p className="font-medium text-gray-900">{formData.role}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="text-gray-600 text-xs">Start Date</p>
                          <p className="font-medium text-gray-900">{new Date(formData.joiningDate).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="text-gray-600 text-xs">Location</p>
                          <p className="font-medium text-gray-900">{formData.location}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="text-gray-600 text-xs">Total Package</p>
                          <p className="font-medium text-gray-900">${totalCompensation.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 text-gray-900">Compensation Breakdown</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Annual Stipend</span>
                        <span className="font-medium text-gray-900">${parseInt(formData.baseSalary).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Performance Bonus</span>
                        <span className="font-medium text-gray-900">${parseInt(formData.bonus).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Equity Package</span>
                        <span className="font-medium text-gray-900">${parseInt(formData.equity).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-gray-200">
                        <span className="font-semibold text-gray-900">Total Compensation</span>
                        <span className="font-bold text-blue-600">${totalCompensation.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm leading-relaxed space-y-2 text-gray-700">
                    <p><strong>Work Mode:</strong> {formData.workMode}</p>
                    <p><strong>Benefits:</strong> Health insurance, dental coverage, 401(k) matching, unlimited PTO, professional development budget</p>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <p className="text-sm text-gray-600 mb-4">
                      Please sign below to accept this offer. This offer is valid until June 15, 2026.
                    </p>
                    <div className="border-t border-dashed border-gray-300 pt-4">
                      <p className="text-xs text-gray-500">Digital Signature</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold mb-4 text-gray-900">Salary Breakdown</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={salaryBreakdown}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb' }}
                      formatter={(value: number) => `$${value.toLocaleString()}`}
                    />
                    <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
