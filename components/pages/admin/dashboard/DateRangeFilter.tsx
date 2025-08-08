import { DatePicker, Card, Space, Button } from 'antd'
import { Calendar, RefreshCw } from 'lucide-react'
import dayjs, { Dayjs } from 'dayjs'
import { useState } from 'react'

const { RangePicker } = DatePicker

interface DateRangeFilterProps {
  onDateRangeChange?: (dates: [Dayjs, Dayjs] | null) => void
  loading?: boolean
}

export default function DateRangeFilter({ onDateRangeChange, loading }: DateRangeFilterProps) {
  const [selectedRange, setSelectedRange] = useState<[Dayjs, Dayjs] | null>([
    dayjs().subtract(7, 'day'),
    dayjs()
  ])

  const handleDateChange = (dates: any, dateStrings: [string, string]) => {
    const range = dates as [Dayjs, Dayjs] | null
    setSelectedRange(range)
    onDateRangeChange?.(range)
  }

  const handleQuickSelect = (days: number) => {
    const range: [Dayjs, Dayjs] = [dayjs().subtract(days, 'day'), dayjs()]
    setSelectedRange(range)
    onDateRangeChange?.(range)
  }

  const handleReset = () => {
    const defaultRange: [Dayjs, Dayjs] = [dayjs().subtract(7, 'day'), dayjs()]
    setSelectedRange(defaultRange)
    onDateRangeChange?.(defaultRange)
  }

  return (
    <Card className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">기간 필터</h3>
            <p className="text-sm text-gray-500">조회할 기간을 선택하세요</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          {/* 빠른 선택 버튼들 */}
          <Space wrap>
            <Button
              size="small"
              onClick={() => handleQuickSelect(1)}
              className={selectedRange && 
                selectedRange[0].isSame(dayjs().subtract(1, 'day'), 'day') &&
                selectedRange[1].isSame(dayjs(), 'day') 
                ? 'bg-blue-50 border-blue-200 text-blue-600' : ''
              }
            >
              어제
            </Button>
            <Button
              size="small"
              onClick={() => handleQuickSelect(7)}
              className={selectedRange && 
                selectedRange[0].isSame(dayjs().subtract(7, 'day'), 'day') &&
                selectedRange[1].isSame(dayjs(), 'day') 
                ? 'bg-blue-50 border-blue-200 text-blue-600' : ''
              }
            >
              최근 7일
            </Button>
            <Button
              size="small"
              onClick={() => handleQuickSelect(30)}
              className={selectedRange && 
                selectedRange[0].isSame(dayjs().subtract(30, 'day'), 'day') &&
                selectedRange[1].isSame(dayjs(), 'day') 
                ? 'bg-blue-50 border-blue-200 text-blue-600' : ''
              }
            >
              최근 30일
            </Button>
            <Button
              size="small"
              onClick={() => handleQuickSelect(90)}
              className={selectedRange && 
                selectedRange[0].isSame(dayjs().subtract(90, 'day'), 'day') &&
                selectedRange[1].isSame(dayjs(), 'day') 
                ? 'bg-blue-50 border-blue-200 text-blue-600' : ''
              }
            >
              최근 3개월
            </Button>
          </Space>

          {/* 날짜 선택기 */}
          <div className="flex items-center space-x-2">
            <RangePicker
              value={selectedRange}
              onChange={handleDateChange}
              format="YYYY-MM-DD"
              allowClear={false}
              placeholder={['시작일', '종료일']}
              className="min-w-[260px]"
              disabledDate={(current) => current > dayjs()}
            />
            
            <Button
              icon={<RefreshCw size={16} />}
              onClick={handleReset}
              loading={loading}
              title="초기화"
              className="text-gray-600 hover:text-blue-600"
            />
          </div>
        </div>
      </div>

      {selectedRange && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              선택된 기간: <span className="font-medium text-gray-900">
                {selectedRange[0].format('YYYY년 MM월 DD일')} ~ {selectedRange[1].format('YYYY년 MM월 DD일')}
              </span>
            </span>
            <span className="text-gray-500">
              총 {selectedRange[1].diff(selectedRange[0], 'day') + 1}일
            </span>
          </div>
        </div>
      )}
    </Card>
  )
} 