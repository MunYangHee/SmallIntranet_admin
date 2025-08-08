import DashboardLayout from '@/components/layout/DashboardLayout'
import KPICards from '@/components/pages/admin/dashboard/KPICards'
import Card from '@/components/shared/Card'
import { BarChart3, TrendingUp } from 'lucide-react'

export default function AdminDashboard() {
  return (
    <DashboardLayout title="대시보드">
      <div className="space-y-6">
        {/* KPI 카드들 */}
        <KPICards />

        {/* 간단한 차트 영역 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card 
            title={
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">거래 추이</h3>
                  <p className="text-sm text-gray-500">최근 7일간 거래 현황</p>
                </div>
              </div>
            }
          >
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">차트 영역</p>
                <p className="text-sm text-gray-400">데이터 시각화 준비 중</p>
              </div>
            </div>
          </Card>

          <Card title="최근 활동">
            <div className="space-y-4">
              {[
                { user: '김수퍼', action: '송금', amount: '50,000원', time: '방금 전' },
                { user: '이월렛', action: '입금', amount: '100,000원', time: '5분 전' },
                { user: '박결제', action: '결제', amount: '25,000원', time: '10분 전' },
                { user: '최송금', action: '송금', amount: '75,000원', time: '15분 전' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{activity.user}</div>
                    <div className="text-sm text-gray-500">{activity.action}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-gray-900">{activity.amount}</div>
                    <div className="text-sm text-gray-500">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* 상태 정보 */}
        <Card title="시스템 상태">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="font-medium text-gray-900">서버 상태</div>
              <div className="text-sm text-green-600">정상 운영</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              </div>
              <div className="font-medium text-gray-900">데이터베이스</div>
              <div className="text-sm text-blue-600">연결됨</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              </div>
              <div className="font-medium text-gray-900">API 상태</div>
              <div className="text-sm text-yellow-600">모니터링 중</div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
} 