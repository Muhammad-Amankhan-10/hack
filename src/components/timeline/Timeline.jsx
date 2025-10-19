import React from 'react'
import Card from '../common/Card'
import { timelineData } from '../../data/mockData'

const Timeline = () => {
  const getTypeColor = (type) => {
    return type === 'report' ? 'bg-health-green' : 'bg-health-blue'
  }

  const getTypeText = (type) => {
    return type === 'report' ? 'Report' : 'Vitals'
  }

  return (
    <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Health Timeline - Sehat ki Timeline</h1>
          <p className="text-gray-600 mt-2">Apnay tamam medical reports aur vitals ka time-wise record</p>
        </div>

        <Card>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            
            <div className="space-y-8">
              {timelineData.map((item) => (
                <div key={item.id} className="relative flex items-start space-x-4">
                  {/* Timeline Dot */}
                  <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-full ${getTypeColor(item.type)} flex items-center justify-center text-white font-bold text-lg`}>
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.type === 'report' 
                          ? 'bg-health-green/20 text-health-green' 
                          : 'bg-health-blue/20 text-health-blue'
                      }`}>
                        {getTypeText(item.type)}
                      </span>
                      <span className="text-sm text-gray-500">{item.date}</span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-3">
                      {item.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      {item.type === 'report' && (
                        <button className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-lg text-health-blue bg-health-blue/10 hover:bg-health-blue/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-health-blue transition-colors duration-200">
                          View Report - Report Dekho
                        </button>
                      )}
                      <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-xs font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-health-green transition-colors duration-200">
                        Share - Share Karen
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Start Point */}
            <div className="absolute left-8 -top-2 w-4 h-4 bg-health-green rounded-full border-4 border-white"></div>
            
            {/* End Point */}
            <div className="absolute left-8 -bottom-2 w-4 h-4 bg-gray-300 rounded-full border-4 border-white"></div>
          </div>

          {/* Summary Stats */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-health-green/10 rounded-lg">
                <p className="text-2xl font-bold text-health-green">{timelineData.length}</p>
                <p className="text-sm text-gray-600">Total Entries</p>
              </div>
              <div className="text-center p-4 bg-health-blue/10 rounded-lg">
                <p className="text-2xl font-bold text-health-blue">
                  {timelineData.filter(item => item.type === 'report').length}
                </p>
                <p className="text-sm text-gray-600">Reports</p>
              </div>
              <div className="text-center p-4 bg-purple-100 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">
                  {timelineData.filter(item => item.type === 'vitals').length}
                </p>
                <p className="text-sm text-gray-600">Vitals</p>
              </div>
              <div className="text-center p-4 bg-yellow-100 rounded-lg">
                <p className="text-2xl font-bold text-yellow-600">30</p>
                <p className="text-sm text-gray-600">Days Tracked</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Timeline