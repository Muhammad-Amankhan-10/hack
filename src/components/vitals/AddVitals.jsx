import React, { useState } from 'react'
import Card from '../common/Card'
import { recentVitals } from '../../data/mockData'

const AddVitals = () => {
  const [formData, setFormData] = useState({
    systolic: '',
    diastolic: '',
    sugar: '',
    weight: '',
    notes: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Reset form
    setFormData({
      systolic: '',
      diastolic: '',
      sugar: '',
      weight: '',
      notes: ''
    })
    setIsSubmitting(false)

    // Show success message
    alert('Vitals successfully recorded! - Vitals ka record mukammal!')
  }

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Track Vitals - Vitals Record Karen</h1>
          <p className="text-gray-600 mt-2">Apnay blood pressure, sugar, weight aur dosray vitals track karen</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Vitals Form */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Naye Vitals Daalain - Add New Vitals</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Blood Pressure */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="systolic" className="block text-sm font-medium text-gray-700">
                    Systolic BP
                  </label>
                  <input
                    type="number"
                    id="systolic"
                    name="systolic"
                    value={formData.systolic}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green"
                    placeholder="120"
                    min="50"
                    max="200"
                  />
                </div>
                <div>
                  <label htmlFor="diastolic" className="block text-sm font-medium text-gray-700">
                    Diastolic BP
                  </label>
                  <input
                    type="number"
                    id="diastolic"
                    name="diastolic"
                    value={formData.diastolic}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green"
                    placeholder="80"
                    min="30"
                    max="150"
                  />
                </div>
              </div>

              {/* Sugar */}
              <div>
                <label htmlFor="sugar" className="block text-sm font-medium text-gray-700">
                  Blood Sugar - Khoon ka Sugar (mg/dL)
                </label>
                <input
                  type="number"
                  id="sugar"
                  name="sugar"
                  value={formData.sugar}
                  onChange={handleInputChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green"
                  placeholder="98"
                  min="50"
                  max="500"
                />
              </div>

              {/* Weight */}
              <div>
                <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
                  Weight - Wazan (kg)
                </label>
                <input
                  type="number"
                  id="weight"
                  name="weight"
                  value={formData.weight}
                  onChange={handleInputChange}
                  step="0.1"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green"
                  placeholder="70.5"
                  min="20"
                  max="200"
                />
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                  Notes - Notes (Optional - Ikhtiyari)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green"
                  placeholder="Khaas notes ya observations..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-health-green hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-health-green transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving... - Save Ho Raha Hai
                  </div>
                ) : (
                  'Add Record - Naya Record Daalain'
                )}
              </button>
            </form>
          </Card>

          {/* Vitals History */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Vitals History - Vitals ka Record</h2>
            
            <div className="space-y-4">
              {recentVitals.map((vital, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors duration-200">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium text-gray-900">{vital.date}</span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{vital.time}</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">BP</p>
                      <p className="text-sm font-semibold">{vital.bp}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Sugar</p>
                      <p className="text-sm font-semibold">{vital.sugar}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Weight</p>
                      <p className="text-sm font-semibold">{vital.weight}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Stats */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Summary - Khulasa</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-bold text-health-blue">120/80</p>
                  <p className="text-xs text-gray-600">Average BP</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-health-green">98</p>
                  <p className="text-xs text-gray-600">Avg Sugar</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default AddVitals