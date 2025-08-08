import { ArrowUpRight, ArrowDownLeft, CreditCard, Clock } from 'lucide-react'
import Card from '@/components/shared/Card'

interface Activity {
  id: string
  type: 'transfer' | 'receive' | 'payment'
  amount: number
  description: string
  date: string
  status: 'completed' | 'pending' | 'failed'
}

interface RecentActivityListProps {
  activities: Activity[]
}

export default function RecentActivityList({ activities }: RecentActivityListProps) {
  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'transfer':
        return <ArrowUpRight size={20} className="text-red-500" />
      case 'receive':
        return <ArrowDownLeft size={20} className="text-green-500" />
      case 'payment':
        return <CreditCard size={20} className="text-blue-500" />
      default:
        return <Clock size={20} className="text-gray-500" />
    }
  }

  const getStatusColor = (status: Activity['status']) => {
    switch (status) {
      case 'completed':
        return 'text-green-600'
      case 'pending':
        return 'text-yellow-600'
      case 'failed':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getStatusText = (status: Activity['status']) => {
    switch (status) {
      case 'completed':
        return '완료'
      case 'pending':
        return '처리중'
      case 'failed':
        return '실패'
      default:
        return '알 수 없음'
    }
  }

  return (
    <Card title="최근 활동">
      <div className="space-y-4">
        {activities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Clock size={48} className="mx-auto mb-4 text-gray-300" />
            <p>최근 활동이 없습니다.</p>
          </div>
        ) : (
          activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {getActivityIcon(activity.type)}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{activity.description}</p>
                  <p className="text-sm text-gray-500">{activity.date}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className={`font-semibold ${
                  activity.type === 'transfer' ? 'text-red-600' : 'text-green-600'
                }`}>
                  {activity.type === 'transfer' ? '-' : '+'}
                  {activity.amount.toLocaleString()}원
                </p>
                <p className={`text-sm ${getStatusColor(activity.status)}`}>
                  {getStatusText(activity.status)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
} 