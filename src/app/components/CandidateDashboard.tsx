import { useState } from 'react';
import {
  Sparkles,
  LogOut,
  CheckCircle,
  Clock,
  FileText,
  Download,
  Upload,
  Bell,
  MessageCircle,
  CalendarCheck,
  AlertCircle
} from 'lucide-react';

interface CandidateDashboardProps {
  onLogout: () => void;
}

export default function CandidateDashboard({ onLogout }: CandidateDashboardProps) {
  const [signature, setSignature] = useState<File | null>(null);
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Hi! I\'m your HR assistant. How can I help you today?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const workflowSteps = [
    { label: 'Application Received', status: 'completed', date: '2026-05-15' },
    { label: 'Resume Screened', status: 'completed', date: '2026-05-18' },
    { label: 'Offer Generated', status: 'completed', date: '2026-05-20' },
    { label: 'Offer Sent', status: 'completed', date: '2026-05-22' },
    { label: 'Offer Viewed', status: 'completed', date: '2026-05-23' },
    { label: 'Pending Acceptance', status: 'current', date: '' },
  ];

  const nextSteps = [
    { task: 'Review offer letter details', completed: true },
    { task: 'Upload digital signature', completed: false },
    { task: 'Accept or decline offer', completed: false },
    { task: 'Complete onboarding forms', completed: false },
  ];

  const notifications = [
    { type: 'urgent', message: 'Offer expires in 3 days - Action required', time: '1 hour ago' },
    { type: 'info', message: 'New message from HR recruiter', time: '2 hours ago' },
    { type: 'reminder', message: 'Complete background check form', time: '1 day ago' },
  ];

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { type: 'user', text: chatInput }]);
      setChatInput('');
      setTimeout(() => {
        setChatMessages(prev => [...prev, {
          type: 'bot',
          text: 'Thanks for your question! An HR representative will respond within 24 hours.'
        }]);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-gray-200 px-8 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">AI OLMS</h1>
              <p className="text-xs text-gray-600">Candidate Portal</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                SJ
              </div>
              <div>
                <p className="font-medium text-sm text-gray-900">Sarah Johnson</p>
                <p className="text-xs text-gray-600">Candidate</p>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-700"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome, Sarah!</h1>
          <p className="text-gray-600">You have 1 pending offer waiting for your response</p>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Offer Status Tracker</h2>
                <span className="px-3 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold">
                  Pending Response
                </span>
              </div>

              <div className="space-y-4">
                {workflowSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      step.status === 'completed' ? 'bg-green-100 text-green-700' :
                      step.status === 'current' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-400'
                    }`}>
                      {step.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Clock className="w-5 h-5" />
                      )}
                    </div>

                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{step.label}</p>
                      {step.date && (
                        <p className="text-xs text-gray-600">
                          {new Date(step.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>

                    {step.status === 'current' && (
                      <AlertCircle className="w-5 h-5 text-amber-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">Offer Letter Preview</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-6 max-h-[500px] overflow-y-auto">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-4"></div>
                  <h3 className="text-2xl font-bold text-gray-900">TechCorp Inc.</h3>
                  <p className="text-sm text-gray-600">Innovating the Future</p>
                </div>

                <div className="border-t border-b border-gray-200 py-4">
                  <p className="text-sm text-gray-600">Date: May 22, 2026</p>
                </div>

                <div>
                  <p className="mb-4 text-gray-900">Dear Sarah Johnson,</p>
                  <p className="mb-4 text-sm leading-relaxed text-gray-700">
                    We are delighted to offer you the position of <strong>Software Engineering Intern</strong> in our Engineering department.
                    We believe your skills and experience will be a valuable asset to our team.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 space-y-3">
                  <h4 className="font-semibold text-gray-900">Position Details</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-gray-600">Role</p>
                      <p className="font-medium text-gray-900">Software Engineering Intern</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Start Date</p>
                      <p className="font-medium text-gray-900">July 1, 2026</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Location</p>
                      <p className="font-medium text-gray-900">San Francisco, CA</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Work Mode</p>
                      <p className="font-medium text-gray-900">Hybrid</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-gray-900">Compensation Package</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Annual Stipend</span>
                      <span className="font-medium text-gray-900">$85,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Performance Bonus</span>
                      <span className="font-medium text-gray-900">$10,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Equity Package</span>
                      <span className="font-medium text-gray-900">$5,000</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-200">
                      <span className="font-semibold text-gray-900">Total Compensation</span>
                      <span className="font-bold text-blue-600">$100,000</span>
                    </div>
                  </div>
                </div>

                <div className="text-sm space-y-2 text-gray-700">
                  <p><strong>Benefits:</strong> Health insurance, dental coverage, 401(k) matching, unlimited PTO, professional development budget</p>
                  <p className="text-xs text-gray-500 pt-4">This offer is valid until June 15, 2026</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <label className="block text-sm font-medium mb-3 text-gray-900">Digital Signature Upload</label>
                  <div className="flex items-center gap-4">
                    <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 cursor-pointer transition-colors">
                      <Upload className="w-5 h-5 text-gray-500" />
                      <span className="text-sm text-gray-700">{signature ? signature.name : 'Upload signature image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setSignature(e.target.files?.[0] || null)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    <CheckCircle className="w-5 h-5" />
                    Accept Offer
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors font-semibold">
                    Decline Offer
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Bell className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
              </div>

              <div className="space-y-3">
                {notifications.map((notif, index) => {
                  const typeStyles = {
                    urgent: { bg: 'bg-red-50', border: 'border-red-200', icon: 'text-red-600' },
                    info: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'text-blue-600' },
                    reminder: { bg: 'bg-amber-50', border: 'border-amber-200', icon: 'text-amber-600' },
                  };
                  const style = typeStyles[notif.type as keyof typeof typeStyles];

                  return (
                    <div key={index} className={`${style.bg} border ${style.border} rounded-lg p-4`}>
                      <div className="flex items-start gap-3">
                        <AlertCircle className={`w-4 h-4 ${style.icon} mt-0.5`} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 mb-1">{notif.message}</p>
                          <p className="text-xs text-gray-600">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <CalendarCheck className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Next Steps</h2>
              </div>

              <div className="space-y-3">
                {nextSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      step.completed ? 'bg-green-600 border-green-600' : 'border-gray-300'
                    }`}>
                      {step.completed && <CheckCircle className="w-3 h-3 text-white" />}
                    </div>
                    <span className={`text-sm ${step.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {step.task}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <MessageCircle className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Q&A Chatbot</h2>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-4 max-h-[250px] overflow-y-auto space-y-3">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-lg p-3 text-sm ${
                      msg.type === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-900'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask a question..."
                  className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
