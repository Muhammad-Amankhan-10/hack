import { useNavigate } from 'react-router-dom'

export function useNavigation() {
  const navigate = useNavigate()

  const goToDashboard = () => navigate('/dashboard')
  const goToLogin = () => navigate('/')
  const goToUpload = () => navigate('/upload')
  const goToReports = () => navigate('/reports')
  const goToVitals = () => navigate('/vitals')
  const goToTimeline = () => navigate('/timeline')

  return {
    goToDashboard,
    goToLogin,
    goToUpload,
    goToReports,
    goToVitals,
    goToTimeline,
    navigate
  }
}