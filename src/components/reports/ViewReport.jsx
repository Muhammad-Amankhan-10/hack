import React, { useState } from 'react'
import Card from '../common/Card'
import { recentReports } from '../../data/mockData'

const ViewReport = () => {
  const [selectedReport, setSelectedReport] = useState(null)
  const [activeTab, setActiveTab] = useState('english')

  const mockReportSummary = {
    english: {
      abnormalValues: [
        'Cholesterol: 240 mg/dL (High)',
        'LDL: 160 mg/dL (Borderline High)',
        'Triglycerides: 200 mg/dL (Elevated)'
      ],
      doctorQuestions: [
        'Should I start medication for high cholesterol?',
        'How often should I get my lipid profile checked?',
        'Are there any specific dietary restrictions I should follow?'
      ],
      foodSuggestions: [
        'Increase fiber intake with oats and whole grains',
        'Include omega-3 rich foods like fish and walnuts',
        'Reduce saturated fats from red meat and dairy'
      ],
      homeRemedies: [
        'Daily 30-minute walk or light exercise',
        'Garlic and lemon in warm water every morning',
        'Green tea instead of regular tea/coffee'
      ]
    },
    urdu: {
      abnormalValues: [
        'Cholesterol: 240 mg/dL (Zyada)',
        'LDL: 160 mg/dL (Hadd se Zyada)',
        'Triglycerides: 200 mg/dL (Zyada)'
      ],
      doctorQuestions: [
        'Kya main high cholesterol ki dawai shuru karun?',
        'Mujhe apna lipid profile kitni dair baad check karwana chahiye?',
        'Kya koi khaas khaney ki pabandiyan hain jo main parhun?'
      ],
      foodSuggestions: [
        'Oats aur whole grains se fiber intake barhayein',
        'Machli aur akhrot jaisay omega-3 wali khurak lain',
        'Red meat aur dairy mein saturated fats kam karen'
      ],
      homeRemedies: [
        'Rozana 30 minute ki walk ya halki exercise',
        'Har subha garam pani mein lehsun aur lemon',
        'Regular chai/coffee ki jagah green tea'
      ]
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">View Reports - Reports Dekho</h1>
          <p className="text-gray-600 mt-2">Apni tamam medical reports aur unki AI summaries dekhen</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Reports List */}
          <div className="lg:col-span-1">
            <Card>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Meri Reports - My Reports</h2>
              <div className="space-y-3">
                {recentReports.map((report) => (
                  <button
                    key={report.id}
                    onClick={() => setSelectedReport(report)}
                    className={`w-full text-left p-4 rounded-lg border transition-colors duration-200 ${
                      selectedReport?.id === report.id
                        ? 'border-health-green bg-health-green/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{report.type}</p>
                        <p className="text-sm text-gray-500">{report.date}</p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        report.status === 'Analyzed' 
                          ? 'bg-health-green/20 text-health-green' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {report.status}
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2 truncate">{report.summary}</p>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Report Details */}
          <div className="lg:col-span-2">
            {selectedReport ? (
              <Card>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedReport.type}</h2>
                    <p className="text-gray-600">{selectedReport.date}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedReport.status === 'Analyzed' 
                      ? 'bg-health-green/20 text-health-green' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedReport.status}
                  </div>
                </div>

                {/* Language Tabs */}
                <div className="border-b border-gray-200 mb-6">
                  <nav className="-mb-px flex space-x-8">
                    <button
                      onClick={() => setActiveTab('english')}
                      className={`py-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'english'
                          ? 'border-health-green text-health-green'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      English Summary
                    </button>
                    <button
                      onClick={() => setActiveTab('urdu')}
                      className={`py-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'urdu'
                          ? 'border-health-green text-health-green'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Roman Urdu Summary
                    </button>
                  </nav>
                </div>

                {/* Summary Content */}
                <div className="space-y-6">
                  {/* Abnormal Values */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {activeTab === 'english' ? 'Abnormal Values' : 'Ghair Mamooli Ankaar'}
                    </h3>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <ul className="space-y-2">
                        {mockReportSummary[activeTab].abnormalValues.map((item, index) => (
                          <li key={index} className="text-sm text-red-700 flex items-start">
                            <span className="mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Doctor Questions */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {activeTab === 'english' ? 'Questions for Doctor' : 'Doctor ke Liye Sawalat'}
                    </h3>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <ul className="space-y-2">
                        {mockReportSummary[activeTab].doctorQuestions.map((item, index) => (
                          <li key={index} className="text-sm text-blue-700 flex items-start">
                            <span className="mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Food Suggestions */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {activeTab === 'english' ? 'Food Suggestions' : 'Khaney ke Mashwary'}
                    </h3>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <ul className="space-y-2">
                        {mockReportSummary[activeTab].foodSuggestions.map((item, index) => (
                          <li key={index} className="text-sm text-green-700 flex items-start">
                            <span className="mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Home Remedies */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {activeTab === 'english' ? 'Home Remedies' : 'Ghar ke Nuskhey'}
                    </h3>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <ul className="space-y-2">
                        {mockReportSummary[activeTab].homeRemedies.map((item, index) => (
                          <li key={index} className="text-sm text-purple-700 flex items-start">
                            <span className="mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              <Card>
                <div className="text-center py-12">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">Koi Report Select Nahin - No Report Selected</h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Report dekhnay ke liye left side se koi report select karen.
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewReport