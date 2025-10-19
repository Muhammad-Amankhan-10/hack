import React, { useState } from 'react'
import Card from '../common/Card'
import { reportTypes } from '../../data/mockData'

const UploadReport = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploadDate, setUploadDate] = useState('')
  const [reportType, setReportType] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleAnalyze = async (e) => {
    e.preventDefault()
    
    if (!selectedFile || !uploadDate || !reportType) {
      alert('Tamam details bharna zaroori hai - All details are required')
      return
    }

    setIsAnalyzing(true)
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setIsAnalyzing(false)
    setAnalysisComplete(true)
  }

  const handleNewUpload = () => {
    setSelectedFile(null)
    setUploadDate('')
    setReportType('')
    setAnalysisComplete(false)
  }

  return (
    <div className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 py-6 sm:px-0">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Upload Report - Report Upload Karo</h1>
          <p className="text-gray-600 mt-2">Apni medical reports upload karen aur AI analysis hasil karen</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Form */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Report Upload Karen</h2>
            
            {!analysisComplete ? (
              <form onSubmit={handleAnalyze} className="space-y-6">
                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Report File - Report ki File
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-health-green transition-colors duration-200">
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer block"
                    >
                      <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        {selectedFile ? selectedFile.name : 'File Select Karen - Click to select file'}
                      </span>
                      <span className="mt-1 block text-xs text-gray-500">
                        PDF, JPG, PNG (5MB tak - up to 5MB)
                      </span>
                    </label>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                    Report Date - Report ki Tareekh
                  </label>
                  <input
                    type="date"
                    id="date"
                    value={uploadDate}
                    onChange={(e) => setUploadDate(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green"
                    required
                  />
                </div>

                {/* Report Type */}
                <div>
                  <label htmlFor="reportType" className="block text-sm font-medium text-gray-700">
                    Report Type - Report ki Qisam
                  </label>
                  <select
                    id="reportType"
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-health-green focus:border-health-green"
                    required
                  >
                    <option value="">Select Type - Qisam Chunen</option>
                    {reportTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Analyze Button */}
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-health-green hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-health-green transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAnalyzing ? (
                    <div className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing... - Jaiza Ho Raha Hai
                    </div>
                  ) : (
                    'Analyze with AI - Gemini se Samjho'
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-health-green/20">
                  <svg className="h-8 w-8 text-health-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">Analysis Complete - Jaiza Mukammal</h3>
                <p className="mt-2 text-sm text-gray-500">
                  AI analysis mukammal ho gaya hai. Summary neeche dekhen.
                </p>
                <button
                  onClick={handleNewUpload}
                  className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-health-blue bg-health-blue/10 hover:bg-health-blue/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-health-blue transition-colors duration-200"
                >
                  Naya Report Upload Karen - Upload New Report
                </button>
              </div>
            )}
          </Card>

          {/* AI Summary */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">AI Summary - AI Khulasa</h2>
            
            {isAnalyzing ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-health-green mx-auto"></div>
                <p className="mt-4 text-gray-600">AI analysis ho raha hai... - AI analysis in progress...</p>
              </div>
            ) : analysisComplete ? (
              <div className="space-y-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-medium text-green-800">Normal Readings - Aam Padh</h3>
                  <ul className="mt-2 text-sm text-green-700 list-disc list-inside">
                    <li>Complete Blood Count - Aam hadayat</li>
                    <li>Liver Function Tests - Theek</li>
                    <li>Kidney Function - Bila-uzar</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-medium text-yellow-800">Abnormal Values - Ghair Mamooli Ankaar</h3>
                  <ul className="mt-2 text-sm text-yellow-700 list-disc list-inside">
                    <li>Cholesterol: 240 mg/dL (High - Zyada)</li>
                    <li>LDL: 160 mg/dL (Borderline High - Hadd se Zyada)</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-medium text-blue-800">Suggestions - Mashwary</h3>
                  <ul className="mt-2 text-sm text-blue-700 list-disc list-inside">
                    <li>Regular exercise karen - Do regular exercise</li>
                    <li>Healthy diet lain - Take healthy diet</li>
                    <li>Doctor se mashwara karen - Consult with doctor</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="mt-4">AI summary yahan dikhega - AI summary will appear here</p>
                <p className="text-sm mt-2">Report upload karen aur analyze karen</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

export default UploadReport