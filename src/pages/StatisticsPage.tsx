import { useNavigate } from 'react-router-dom'
import Statistics from '../components/statistics/Statistics'
import BudgetTitle from '../components/ui/BudgetTitle'

const StatisticsPage = () => {
  const navigate = useNavigate()

  return (
    <>
      <div className="relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-700/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-zinc-600/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <BudgetTitle />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pb-12">
        <Statistics onClose={() => navigate('/')} />
      </div>
    </>
  )
}

export default StatisticsPage
