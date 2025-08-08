import { Users, Activity, Wallet, CreditCard, TrendingUp, TrendingDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import Card from '@/components/shared/Card'

interface KPIData {
  title: string
  value: number | string
  prefix?: string
  suffix?: string
  precision?: number
  trend?: 'up' | 'down' | 'stable'
  trendValue?: number
  icon: React.ReactNode
  color: string
}

interface KPICardsProps {
  data?: {
    totalUsers: number
    dau: number
    totalTransactionAmount: number
    transactionCount: number
  }
}

export default function KPICards({ data }: KPICardsProps) {
  const [isClient, setIsClient] = useState(false)
  
  // 기본 데이터 (실제로는 API에서 받아올 데이터)
  const defaultData = {
    totalUsers: 125690,
    dau: 45230,
    totalTransactionAmount: 1250000000,
    transactionCount: 8924,
  }

  const kpiData = data || defaultData

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((index) => (
          <Card
            key={index}
            className="animate-pulse"
          >
            <div className="h-24"></div>
          </Card>
        ))}
      </div>
    )
  }

  const kpis: KPIData[] = [
    {
      title: '총 이용자 수',
      value: kpiData.totalUsers.toLocaleString(),
      suffix: '명',
      trend: 'up',
      trendValue: 12.5,
      icon: <Users className="w-8 h-8" />,
      color: 'text-blue-600',
    },
    {
      title: 'DAU (일활성 사용자)',
      value: kpiData.dau.toLocaleString(),
      suffix: '명',
      trend: 'up',
      trendValue: 8.3,
      icon: <Activity className="w-8 h-8" />,
      color: 'text-green-600',
    },
    {
      title: '총 거래액',
      value: (kpiData.totalTransactionAmount / 100000000).toFixed(1),
      suffix: '억원',
      trend: 'up',
      trendValue: 15.2,
      icon: <Wallet className="w-8 h-8" />,
      color: 'text-purple-600',
    },
    {
      title: '거래 건수',
      value: kpiData.transactionCount.toLocaleString(),
      suffix: '건',
      trend: 'down',
      trendValue: -2.1,
      icon: <CreditCard className="w-8 h-8" />,
      color: 'text-orange-600',
    },
  ]

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') {
      return <TrendingUp className="w-4 h-4 text-green-500" />
    } else if (trend === 'down') {
      return <TrendingDown className="w-4 h-4 text-red-500" />
    }
    return null
  }

  const getTrendColor = (trend: string) => {
    if (trend === 'up') return 'text-green-500'
    if (trend === 'down') return 'text-red-500'
    return 'text-gray-500'
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {kpis.map((kpi, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`${kpi.color} bg-gray-50 p-3 rounded-lg`}>
                  {kpi.icon}
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm text-gray-600 font-medium">{kpi.title}</p>
                <div className="flex items-baseline space-x-2">
                  <div className="text-2xl font-bold text-gray-900">
                    {kpi.value}{kpi.suffix}
                  </div>
                </div>
                
                {kpi.trend && kpi.trendValue && (
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(kpi.trend)}
                    <span className={`text-sm font-medium ${getTrendColor(kpi.trend)}`}>
                      {Math.abs(kpi.trendValue)}%
                    </span>
                    <span className="text-xs text-gray-500">전월 대비</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
} 