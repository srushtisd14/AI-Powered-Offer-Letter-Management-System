import { useState } from 'react';
import Sidebar from './Sidebar';
import {
  MessageSquare,
  Send,
  Search,
  ThumbsUp,
  ThumbsDown,
  Clock,
  CheckCircle,
  AlertCircle,
  Sparkles
} from 'lucide-react';

interface QAHubProps {
  onLogout: () => void;
  userRole: string;
}

export default function QAHub({ onLogout }: QAHubProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Hello! I\'m your HR AI assistant. How can I help you today?' }
  ]);

  const commonQuestions = [
    {
      id: 1,
      question: 'What are the standard clauses in an offer letter?',
      category: 'Templates',
      askedBy: 'Jessica Martinez',
      date: '2026-05-27',
      status: 'answered',
      answer: 'Standard clauses include: Position title, start date, compensation details, benefits, work location, reporting structure, confidentiality agreement, non-compete clause, at-will employment statement, and signature section.'
    },
    {
      id: 2,
      question: 'How do I handle offer letter revisions?',
      category: 'Process',
      askedBy: 'Michael Chen',
      date: '2026-05-26',
      status: 'answered',
      answer: 'To handle revisions: 1) Create a new version in the Offer Management section, 2) Track changes in the audit log, 3) Get necessary approvals, 4) Resend to candidate with revision notes, 5) Archive previous versions for compliance.'
    },
    {
      id: 3,
      question: 'What is the average time for offer acceptance?',
      category: 'Analytics',
      askedBy: 'Sarah Williams',
      date: '2026-05-25',
      status: 'answered',
      answer: 'Based on our current data, the average offer acceptance time is 3.2 days. Engineering roles average 2.8 days, Design roles 3.5 days, and Business roles 3.9 days.'
    },
    {
      id: 4,
      question: 'Can I customize email templates for offer letters?',
      category: 'Templates',
      askedBy: 'David Park',
      date: '2026-05-24',
      status: 'pending',
      answer: 'Yes! Go to Templates > Email Templates. You can customize subject lines, body content, and attachments. Use variables like {{candidate_name}}, {{role}}, and {{start_date}} for personalization.'
    },
    {
      id: 5,
      question: 'How do I track compliance violations?',
      category: 'Compliance',
      askedBy: 'Jessica Martinez',
      date: '2026-05-23',
      status: 'answered',
      answer: 'Navigate to Compliance section to view all violations. The system automatically flags missing information, expired documents, and policy violations. Set up email alerts for critical issues.'
    },
  ];

  const aiSuggestions = [
    'How to create a new offer template?',
    'What are the internship compensation ranges?',
    'How to set up automated reminders?',
    'Best practices for remote offer letters',
  ];

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { type: 'user', text: chatInput }]);
      setChatInput('');

      setTimeout(() => {
        setChatMessages(prev => [...prev, {
          type: 'bot',
          text: 'Great question! Based on your query, I recommend checking the Analytics section for detailed metrics. Would you like me to guide you through the specific steps?'
        }]);
      }, 1000);
    }
  };

  const filteredQuestions = commonQuestions.filter(q =>
    q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-background">
      <Sidebar onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-gray-900">Q&A Hub</h1>
          <p className="text-sm text-gray-600 mt-1">Get answers to your HR questions with AI assistance</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-bold text-gray-900">Common Questions</h2>
                </div>

                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search questions..."
                      className="w-full bg-white border border-gray-300 rounded-lg pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredQuestions.map((q) => (
                    <div
                      key={q.id}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                      onClick={() => setSelectedQuestion(selectedQuestion === q.id ? null : q.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{q.question}</h3>
                          <div className="flex items-center gap-3 text-xs text-gray-600">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded font-medium">
                              {q.category}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {q.date}
                            </span>
                            <span>Asked by {q.askedBy}</span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          q.status === 'answered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {q.status === 'answered' ? (
                            <span className="flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              Answered
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              Pending
                            </span>
                          )}
                        </span>
                      </div>

                      {selectedQuestion === q.id && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <p className="text-sm text-gray-700 mb-3">{q.answer}</p>
                          <div className="flex items-center gap-3">
                            <button className="flex items-center gap-1 text-xs text-gray-600 hover:text-green-600">
                              <ThumbsUp className="w-4 h-4" />
                              Helpful
                            </button>
                            <button className="flex items-center gap-1 text-xs text-gray-600 hover:text-red-600">
                              <ThumbsDown className="w-4 h-4" />
                              Not helpful
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-bold text-gray-900">AI Assistant</h2>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4 max-h-[400px] overflow-y-auto space-y-3">
                  {chatMessages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-lg p-3 text-sm ${
                        msg.type === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-gray-200 text-gray-900'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 mb-4">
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
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Suggested Questions:</p>
                  <div className="space-y-2">
                    {aiSuggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => setChatInput(suggestion)}
                        className="w-full text-left text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-2 rounded transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-600 rounded-lg">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Need More Help?</h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Our AI assistant is continuously learning. If you can't find the answer you're looking for, submit a ticket to our support team.
                    </p>
                    <button className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
                      Contact Support
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
