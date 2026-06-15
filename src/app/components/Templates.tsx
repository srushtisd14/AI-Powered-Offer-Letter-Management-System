import { useState } from 'react';
import Sidebar from './Sidebar';
import { FileText, Plus, Edit, Copy, Trash2, Eye, Sparkles, Download, X } from 'lucide-react';

interface TemplatesProps {
  onLogout: () => void;
  userRole: string;
}

export default function Templates({ onLogout }: TemplatesProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    category: 'Engineering',
    description: '',
    includeEquity: true,
    includeBenefits: true,
    includeBonus: true,
  });
  const templates = [
    {
      id: 1,
      name: 'Tech Internship 2026',
      category: 'Engineering',
      description: 'Standard template for software engineering interns with equity and benefits',
      lastModified: '2026-05-20',
      usedCount: 45,
      status: 'active'
    },
    {
      id: 2,
      name: 'Product Design Intern',
      category: 'Design',
      description: 'Creative role template with portfolio requirements and design tools access',
      lastModified: '2026-05-18',
      usedCount: 28,
      status: 'active'
    },
    {
      id: 3,
      name: 'Data Science Internship',
      category: 'Engineering',
      description: 'Template for data science roles with research stipend and publication rights',
      lastModified: '2026-05-15',
      usedCount: 32,
      status: 'active'
    },
    {
      id: 4,
      name: 'Marketing Intern - Summer',
      category: 'Marketing',
      description: 'Seasonal marketing internship with performance bonus structure',
      lastModified: '2026-05-10',
      usedCount: 19,
      status: 'active'
    },
    {
      id: 5,
      name: 'Business Analyst Intern',
      category: 'Business',
      description: 'MBA intern template with project-based compensation',
      lastModified: '2026-05-05',
      usedCount: 15,
      status: 'draft'
    },
    {
      id: 6,
      name: 'Remote Engineering Intern',
      category: 'Engineering',
      description: 'Fully remote internship template with home office stipend',
      lastModified: '2026-04-28',
      usedCount: 22,
      status: 'active'
    },
  ];

  const categoryColors = {
    'Engineering': 'bg-blue-100 text-blue-700',
    'Design': 'bg-purple-100 text-purple-700',
    'Marketing': 'bg-amber-100 text-amber-700',
    'Business': 'bg-green-100 text-green-700',
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Offer Letter Templates</h1>
              <p className="text-sm text-gray-600 mt-1">Manage and customize your offer letter templates</p>
            </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md"
            >
              <Plus className="w-5 h-5" />
              Create New Template
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6 mb-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-600 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-2">AI-Powered Template Suggestions</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Based on your recent hiring patterns, we recommend creating a "Frontend Engineering Intern" template.
                  You've hired 12 frontend interns in the last 3 months without a dedicated template.
                </p>
                <button className="text-sm text-blue-600 font-semibold hover:underline">
                  Generate Template with AI →
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {templates.map((template) => (
              <div key={template.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">{template.name}</h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        categoryColors[template.category as keyof typeof categoryColors]
                      }`}>
                        {template.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      template.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {template.status}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4">{template.description}</p>

                <div className="flex items-center justify-between text-sm mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <span className="text-gray-600">Last modified: </span>
                    <span className="text-gray-900">{new Date(template.lastModified).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Used: </span>
                    <span className="font-semibold text-gray-900">{template.usedCount} times</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedTemplate(template.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>

                  <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>

                  <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    <Copy className="w-4 h-4" />
                  </button>

                  <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    <Download className="w-4 h-4" />
                  </button>

                  <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-50 border border-red-200 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Create New Template</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="p-8 overflow-y-auto max-h-[calc(90vh-80px)]">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Template Name</label>
                    <input
                      type="text"
                      value={newTemplate.name}
                      onChange={(e) => setNewTemplate({...newTemplate, name: e.target.value})}
                      placeholder="e.g., Summer Engineering Intern 2026"
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Category</label>
                    <select
                      value={newTemplate.category}
                      onChange={(e) => setNewTemplate({...newTemplate, category: e.target.value})}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    >
                      <option value="Engineering">Engineering</option>
                      <option value="Design">Design</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Business">Business</option>
                      <option value="Product">Product</option>
                      <option value="Sales">Sales</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-900">Description</label>
                    <textarea
                      value={newTemplate.description}
                      onChange={(e) => setNewTemplate({...newTemplate, description: e.target.value})}
                      placeholder="Brief description of this template and when to use it..."
                      rows={3}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 resize-none"
                    />
                  </div>

                  <div className="border-t border-gray-200 pt-5">
                    <label className="block text-sm font-semibold mb-3 text-gray-900">Include in Template</label>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newTemplate.includeEquity}
                          onChange={(e) => setNewTemplate({...newTemplate, includeEquity: e.target.checked})}
                          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Equity Package</p>
                          <p className="text-xs text-gray-600">Include stock options or equity clause</p>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newTemplate.includeBenefits}
                          onChange={(e) => setNewTemplate({...newTemplate, includeBenefits: e.target.checked})}
                          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Benefits Package</p>
                          <p className="text-xs text-gray-600">Health insurance, dental, 401(k), etc.</p>
                        </div>
                      </label>

                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newTemplate.includeBonus}
                          onChange={(e) => setNewTemplate({...newTemplate, includeBonus: e.target.checked})}
                          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="font-medium text-gray-900">Performance Bonus</p>
                          <p className="text-xs text-gray-600">Include performance-based bonus structure</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-900 mb-1">AI Suggestion</p>
                        <p className="text-xs text-gray-700">
                          Based on your selection, we recommend including remote work stipend and learning budget clauses for Engineering roles.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-8">
                  <button
                    onClick={() => {
                      // Handle template creation
                      setShowCreateModal(false);
                      setNewTemplate({
                        name: '',
                        category: 'Engineering',
                        description: '',
                        includeEquity: true,
                        includeBenefits: true,
                        includeBonus: true,
                      });
                    }}
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                  >
                    Create Template
                  </button>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedTemplate && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Template Preview</h2>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="p-8 overflow-y-auto max-h-[calc(90vh-80px)]">
                <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-6">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-4"></div>
                    <h3 className="text-2xl font-bold text-gray-900">TechCorp Inc.</h3>
                    <p className="text-sm text-gray-600">Innovating the Future</p>
                  </div>

                  <div className="border-t border-b border-gray-200 py-4">
                    <p className="text-sm text-gray-600">Date: {new Date().toLocaleDateString()}</p>
                  </div>

                  <div>
                    <p className="mb-4 text-gray-900">Dear [Candidate Name],</p>
                    <p className="mb-4 text-sm leading-relaxed text-gray-700">
                      We are pleased to offer you the position of <strong>[Job Title]</strong> in our [Department] department.
                      We believe your skills and experience will be a valuable asset to our team.
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6 space-y-3">
                    <h4 className="font-semibold text-gray-900">Position Details</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-600">Role</p>
                        <p className="font-medium text-gray-900">[Job Title]</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Start Date</p>
                        <p className="font-medium text-gray-900">[Start Date]</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Location</p>
                        <p className="font-medium text-gray-900">[Work Location]</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Work Mode</p>
                        <p className="font-medium text-gray-900">[Work Mode]</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 text-gray-900">Compensation Package</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Annual Stipend</span>
                        <span className="font-medium text-gray-900">$[Amount]</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Performance Bonus</span>
                        <span className="font-medium text-gray-900">$[Amount]</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Equity Package</span>
                        <span className="font-medium text-gray-900">$[Amount]</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-gray-200">
                        <span className="font-semibold text-gray-900">Total Compensation</span>
                        <span className="font-bold text-blue-600">$[Total]</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm space-y-2 text-gray-700">
                    <p><strong>Benefits:</strong> Health insurance, dental coverage, 401(k) matching, unlimited PTO, professional development budget</p>
                    <p className="text-xs text-gray-500 pt-4">This offer is valid for 15 days from the date of this letter.</p>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <p className="text-sm text-gray-600 mb-4">
                      Please sign below to accept this offer.
                    </p>
                    <div className="border-t border-dashed border-gray-300 pt-4">
                      <p className="text-xs text-gray-500">Digital Signature</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                    Use This Template
                  </button>
                  <button
                    onClick={() => setSelectedTemplate(null)}
                    className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
