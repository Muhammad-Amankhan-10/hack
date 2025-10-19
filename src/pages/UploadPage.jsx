import React from 'react'
import { useAuth } from '../hooks/authContext'
import UploadReport from '../components/upload/UploadReport'

const UploadPage = () => {
  const { isLoggedIn } = useAuth()

  if (!isLoggedIn) {
    return (
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="text-center">
            <p className="text-gray-500">Please log in to upload reports.</p>
          </div>
        </div>
      </div>
    )
  }

  return <UploadReport />
}

export default UploadPage