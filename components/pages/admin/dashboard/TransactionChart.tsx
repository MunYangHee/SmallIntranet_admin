import { Card, Select, Spin } from 'antd'
import { TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useState, useEffect } from 'react'
import dayjs, { Dayjs } from 'dayjs'

interface ChartData {
  date: string
  amount: number
  count: number
}

interface TransactionChartProps {
  dateRange?: [Dayjs, Dayjs] | null
  loading?: boolean
}

export default function TransactionChart({ dateRange, loading }: TransactionChartProps) {
  const [chartType, setChartType] = useState<'amount' | 'count'>('amount')
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [isClient, setIsClient] = useState(false)

  // 모의 데이터 생성 (실제로는 API에서 받아올 데이터)
  const generateMockData = (): ChartData[] => {
    const data: ChartData[] = []
    const startDate = dateRange?.[0] || dayjs().subtract(7, 'day')
    const endDate = dateRange?.[1] || dayjs()
    
    let current = startDate
    while (current.isBefore(endDate) || current.isSame(endDate, 'day')) {
      data.push({
        date: current.format('MM/DD'),
        amount: Math.floor(Math.random() * 500000000) + 100000000, // 1억 ~ 6억
        count: Math.floor(Math.random() * 5000) + 1000, // 1000 ~ 6000
      })
      current = current.add(1, 'day')
    }
    return data
  }

  useEffect(() => {
    setIsClient(true)
    setChartData(generateMockData())
  }, [dateRange])

  if (!isClient) {
    return (
      <Card className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="h-96 flex items-center justify-center">
          <Spin size="large" />
        </div>
      </Card>
    )
  }

  const formatAmount = (value: number) => {
    return `${(value / 100000000).toFixed(1)}억원`
  }

  const formatCount = (value: number) => {
    return `${value.toLocaleString()}건`
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">거래액:</span>
              <span className="text-sm font-medium">{formatAmount(data.amount)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">거래 건수:</span>
              <span className="text-sm font-medium">{formatCount(data.count)}</span>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <Card 
      className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6"
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">거래 추이</h3>
              <p className="text-sm text-gray-500">기간별 거래 현황</p>
            </div>
          </div>
          <Select
            value={chartType}
            onChange={setChartType}
            className="w-32"
            size="small"
            options={[
              { value: 'amount', label: '거래액' },
              { value: 'count', label: '거래 건수' },
            ]}
          />
        </div>
      }
      bodyStyle={{ padding: '24px' }}
    >
      <Spin spinning={loading}>
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#666"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#666"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={chartType === 'amount' ? formatAmount : formatCount}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {chartType === 'amount' ? (
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#2563eb', strokeWidth: 2 }}
                  name="거래액"
                />
              ) : (
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
                  name="거래 건수"
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {formatAmount(chartData.reduce((sum, item) => sum + item.amount, 0))}
              </div>
              <div className="text-sm text-gray-500">총 거래액</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {formatCount(chartData.reduce((sum, item) => sum + item.count, 0))}
              </div>
              <div className="text-sm text-gray-500">총 거래 건수</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {formatAmount(chartData.reduce((sum, item) => sum + item.amount, 0) / chartData.length)}
              </div>
              <div className="text-sm text-gray-500">일평균 거래액</div>
            </div>
          </div>
        </div>
      </Spin>
    </Card>
  )
} 