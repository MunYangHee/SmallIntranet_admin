import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/shared/Card'
import Button from '@/components/shared/Button'
import { Wallet, Search, Download, RefreshCw, CreditCard, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

interface Payment {
  id: string
  userId: string
  userName: string
  amount: number
  method: 'card' | 'transfer' | 'wallet'
  status: 'completed' | 'pending' | 'failed'
  createdAt: string
  merchantName: string
}

export default function PaymentsPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // 모의 결제 데이터
  const allPayments: Payment[] = [
    {
      id: 'PAY001',
      userId: 'USER001',
      userName: '김수퍼',
      amount: 50000,
      method: 'card',
      status: 'completed',
      createdAt: '2024-01-20 14:30:25',
      merchantName: '온라인쇼핑몰',
    },
    {
      id: 'PAY002',
      userId: 'USER002',
      userName: '이월렛',
      amount: 25000,
      method: 'transfer',
      status: 'pending',
      createdAt: '2024-01-20 13:15:10',
      merchantName: '카페베네',
    },
    {
      id: 'PAY003',
      userId: 'USER003',
      userName: '박결제',
      amount: 75000,
      method: 'wallet',
      status: 'completed',
      createdAt: '2024-01-20 12:45:30',
      merchantName: '편의점',
    },
    {
      id: 'PAY004',
      userId: 'USER004',
      userName: '최송금',
      amount: 15000,
      method: 'card',
      status: 'failed',
      createdAt: '2024-01-20 11:20:15',
      merchantName: '주유소',
    },
    {
      id: 'PAY005',
      userId: 'USER005',
      userName: '정입금',
      amount: 85000,
      method: 'transfer',
      status: 'completed',
      createdAt: '2024-01-20 10:30:45',
      merchantName: '백화점',
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            완료
          </span>
        )
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            처리중
          </span>
        )
      case 'failed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            실패
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            알 수 없음
          </span>
        )
    }
  }

  const getMethodBadge = (method: string) => {
    const methodText = {
      card: '카드',
      transfer: '계좌이체',
      wallet: '월렛'
    }[method] || '기타'

    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
        {methodText}
      </span>
    )
  }

  // 필터링된 결제 목록
  const filteredPayments = allPayments.filter(payment => {
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter
    const matchesMethod = methodFilter === 'all' || payment.method === methodFilter
    return matchesStatus && matchesMethod
  })

  // 페이지네이션
  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedPayments = filteredPayments.slice(startIndex, startIndex + itemsPerPage)

  // 통계 계산
  const todayPayments = allPayments.filter(p => p.status === 'completed')
  const totalAmount = todayPayments.reduce((sum, p) => sum + p.amount, 0)
  const successRate = (todayPayments.length / allPayments.length) * 100
  const avgAmount = totalAmount / todayPayments.length || 0

  return (
    <DashboardLayout title="결제 관리">
      <div className="space-y-6">
        {/* 결제 통계 카드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <div className="ml-3">
                <div className="text-sm font-medium text-gray-500">오늘 결제액</div>
                <div className="text-2xl font-bold text-green-600">
                  ₩{totalAmount.toLocaleString()}
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="ml-3">
                <div className="text-sm font-medium text-gray-500">오늘 결제 건수</div>
                <div className="text-2xl font-bold text-blue-600">
                  {allPayments.length}건
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Search className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="ml-3">
                <div className="text-sm font-medium text-gray-500">성공률</div>
                <div className="text-2xl font-bold text-purple-600">
                  {successRate.toFixed(1)}%
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-pink-600" />
                </div>
              </div>
              <div className="ml-3">
                <div className="text-sm font-medium text-gray-500">평균 결제액</div>
                <div className="text-2xl font-bold text-pink-600">
                  ₩{Math.round(avgAmount).toLocaleString()}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* 필터 및 검색 */}
        <Card>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">결제 내역</h3>
                <p className="text-sm text-gray-500">전체 결제 거래를 관리합니다</p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">전체 상태</option>
                <option value="completed">완료</option>
                <option value="pending">처리중</option>
                <option value="failed">실패</option>
              </select>
              
              <select
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">전체 수단</option>
                <option value="card">카드</option>
                <option value="transfer">계좌이체</option>
                <option value="wallet">월렛</option>
              </select>
              
              <Button variant="outline" icon={<RefreshCw size={16} />}>
                새로고침
              </Button>
              <Button variant="primary" icon={<Download size={16} />}>
                엑셀 내보내기
              </Button>
            </div>
          </div>
        </Card>

        {/* 결제 테이블 */}
        <Card>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    결제 ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    사용자
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    결제액
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    결제수단
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    가맹점
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    상태
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    결제일시
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    작업
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono text-sm text-blue-600">{payment.id}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{payment.userName}</div>
                        <div className="text-xs text-gray-500">{payment.userId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="text-sm font-medium text-gray-900">
                        {payment.amount.toLocaleString()}원
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getMethodBadge(payment.method)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{payment.merchantName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(payment.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm text-gray-900">{payment.createdAt.split(' ')[0]}</div>
                        <div className="text-xs text-gray-500">{payment.createdAt.split(' ')[1]}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 text-sm">
                          상세
                        </button>
                        <button className="text-red-600 hover:text-red-900 text-sm">
                          환불
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 페이지네이션 */}
          {totalPages > 1 && (
            <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  이전
                </button>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  다음
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    총 <span className="font-medium">{filteredPayments.length}</span>건 중{' '}
                    <span className="font-medium">{startIndex + 1}</span>-
                    <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredPayments.length)}</span> 표시
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                          page === currentPage
                            ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  )
} 