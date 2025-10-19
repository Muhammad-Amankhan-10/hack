import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/authContext'
import Card from '../common/Card'
import { recentReports, recentVitals } from '../../data/mockData'

const Dashboard = () => {
  const { isLoggedIn } = useAuth()

  if (!isLoggedIn) {
    return (
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="text-center">
            <p className="text-gray-500">Please log in to view your dashboard.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard - Apna Dashboard</h1>
          <p className="text-gray-600 mt-2">Aapki sehat ki jankari ek jagah - All your health information in one place</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Quick Actions */}
          <Card hover={true}>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Jaldi Karo - Quick Actions</h2>
            <div className="space-y-3">
              <Link 
                to="/upload" 
                className="flex items-center p-3 bg-health-green/10 rounded-lg hover:bg-health-green/20 transition-colors duration-200"
              >
                <div className="flex-shrink-0 h-10 w-10 bg-health-green rounded-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-900">Report Upload Karo</p>
                  <p className="text-sm text-gray-500">AI analysis ke liye</p>
                </div>
              </Link>

              <Link 
                to="/vitals" 
                className="flex items-center p-3 bg-health-blue/10 rounded-lg hover:bg-health-blue/20 transition-colors duration-200"
              >
                <div className="flex-shrink-0 h-10 w-10 bg-health-blue rounded-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-900">Vitals Daalain</p>
                  <p className="text-sm text-gray-500">Naye readings add karen</p>
                </div>
              </Link>
            </div>
          </Card>

          {/* Health Summary */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Sehat ka Summary - Health Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Reports</span>
                <span className="font-semibold">{recentReports.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Last Checkup</span>
                <span className="font-semibold">2 weeks ago</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Next Appointment</span>
                <span className="font-semibold text-health-green">15 March</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Reports */}
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Recent Reports - Haliya Reports</h2>
              <Link to="/reports" className="text-health-blue hover:text-blue-500 text-sm font-medium">
                Sab Dekho - View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentReports.slice(0, 3).map((report) => (
                <div key={report.id} className="flex items-center p-3 border border-gray-200 rounded-lg">
                  <div className={`flex-shrink-0 h-10 w-10 rounded-lg flex items-center justify-center ${
                    report.type === 'Blood Test' ? 'bg-red-100' : 
                    report.type === 'X-Ray' ? 'bg-blue-100' : 'bg-green-100'
                  }`}>
                    <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-900">{report.type}</p>
                    <p className="text-sm text-gray-500">{report.date}</p>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    report.status === 'Analyzed' ? 'bg-health-green/20 text-health-green' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {report.status}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Vitals */}
          <Card>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Recent Vitals - Haliya Vitals</h2>
              <Link to="/vitals" className="text-health-blue hover:text-blue-500 text-sm font-medium">
                Sab Dekho - View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentVitals.slice(0, 3).map((vital, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-900">{vital.date}</span>
                    <span className="text-xs text-gray-500">{vital.time}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-xs text-gray-500">BP</p>
                      <p className="text-sm font-semibold">{vital.bp}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Sugar</p>
                      <p className="text-sm font-semibold">{vital.sugar}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Weight</p>
                      <p className="text-sm font-semibold">{vital.weight}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Dashboard