import DashboardLayout from '@/components/layout/DashboardLayout'
import Card from '@/components/shared/Card'
import Button from '@/components/shared/Button'
import { Shield, Upload as UploadIcon, Download, FileText, CheckCircle, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

interface BulkJob {
  id: string
  fileName: string
  totalCount: number
  processedCount: number
  successCount: number
  failedCount: number
  status: 'processing' | 'completed' | 'failed' | 'pending'
  createdAt: string
}

export default function DIDBlukPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // 모의 대량 발급 작업 데이터
  const allBulkJobs: BulkJob[] = [
    {
      id: 'BULK001',
      fileName: 'users_batch_001.xlsx',
      totalCount: 1000,
      processedCount: 950,
      successCount: 945,
      failedCount: 5,
      status: 'processing',
      createdAt: '2024-01-20 14:30',
    },
    {
      id: 'BULK002',
      fileName: 'users_batch_002.xlsx',
      totalCount: 500,
      processedCount: 500,
      successCount: 498,
      failedCount: 2,
      status: 'completed',
      createdAt: '2024-01-19 09:15',
    },
    {
      id: 'BULK003',
      fileName: 'users_batch_003.xlsx',
      totalCount: 750,
      processedCount: 750,
      successCount: 750,
      failedCount: 0,
      status: 'completed',
      createdAt: '2024-01-18 16:20',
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
      case 'processing':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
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
            대기
          </span>
        )
    }
  }

  // 페이지네이션
  const totalPages = Math.ceil(allBulkJobs.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedJobs = allBulkJobs.slice(startIndex, startIndex + itemsPerPage)

  const handleUpload = () => {
    setUploading(true)
    // 모의 업로드 처리
    setTimeout(() => {
      setUploading(false)
      setCurrentStep(1)
    }, 2000)
  }

  const steps = [
    {
      title: '파일 업로드',
      description: '사용자 정보가 포함된 파일을 업로드',
      icon: <UploadIcon size={16} />,
    },
    {
      title: '데이터 검증',
      description: '업로드된 데이터의 유효성 검사',
      icon: <CheckCircle size={16} />,
    },
    {
      title: 'DID 발급',
      description: '검증된 사용자에게 DID 발급',
      icon: <Shield size={16} />,
    },
  ]

  return (
    <DashboardLayout title="DID 대량 발급 (B2B)">
      <div className="space-y-6">
        {/* 대량 발급 프로세스 */}
        <Card>
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">새 대량 발급 작업</h3>
                <p className="text-sm text-gray-500">B2B 고객을 위한 DID 대량 발급</p>
              </div>
            </div>
            
            {/* 스텝 표시 */}
            <div className="flex items-center mb-8">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        index <= currentStep
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      {step.icon}
                    </div>
                    <div className="mt-2 text-center">
                      <div className={`text-sm font-medium ${
                        index <= currentStep ? 'text-blue-600' : 'text-gray-400'
                      }`}>
                        {step.title}
                      </div>
                      <div className="text-xs text-gray-500">{step.description}</div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-px mx-4 ${
                      index < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">파일 형식 안내</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• 지원 형식: Excel (.xlsx, .xls), CSV (.csv)</li>
                  <li>• 필수 컬럼: 이름, 이메일, 전화번호, 생년월일</li>
                  <li>• 최대 파일 크기: 10MB</li>
                  <li>• 최대 처리 건수: 10,000건</li>
                </ul>
              </div>

              <div className="flex items-center justify-center space-x-4">
                <Button 
                  variant="outline"
                  icon={<Download size={16} />}
                >
                  템플릿 다운로드
                </Button>
                
                <div className="relative">
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleUpload}
                    disabled={uploading}
                  />
                  <Button
                    variant="primary"
                    size="lg"
                    icon={<UploadIcon size={16} />}
                    loading={uploading}
                  >
                    {uploading ? '업로드 중...' : '파일 업로드'}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="text-center space-y-4">
              <div className="text-lg font-medium text-gray-900">데이터 검증 중...</div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <p className="text-sm text-gray-500">
                업로드된 데이터의 유효성을 검사하고 있습니다.
              </p>
              <Button 
                variant="primary"
                onClick={() => setCurrentStep(2)}
              >
                다음 단계
              </Button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="text-center space-y-4">
              <div className="text-lg font-medium text-gray-900">DID 발급 진행 중...</div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
              <p className="text-sm text-gray-500">
                검증된 사용자에게 DID를 발급하고 있습니다.
              </p>
              <Button 
                variant="primary"
                onClick={() => setCurrentStep(0)}
              >
                새 작업 시작
              </Button>
            </div>
          )}
        </Card>

        {/* 대량 발급 작업 목록 */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">대량 발급 작업 목록</h3>
                <p className="text-sm text-gray-500">진행 중이거나 완료된 작업들</p>
              </div>
            </div>
            
            <Button variant="outline" icon={<Download size={16} />}>
              전체 결과 다운로드
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    작업 ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    파일명
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    진행률
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    성공/실패
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    상태
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    생성일시
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    작업
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedJobs.map((job) => {
                  const percentage = Math.round((job.processedCount / job.totalCount) * 100)
                  
                  return (
                    <tr key={job.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-mono text-sm text-blue-600">{job.id}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <FileText size={16} className="text-gray-400" />
                          <span className="text-sm text-gray-900">{job.fileName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                job.status === 'failed' ? 'bg-red-500' : 'bg-blue-600'
                              }`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <div className="text-xs text-gray-500">
                            {job.processedCount} / {job.totalCount} ({percentage}%)
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <CheckCircle size={14} className="text-green-500" />
                            <span className="text-sm text-gray-900">{job.successCount}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <AlertCircle size={14} className="text-red-500" />
                            <span className="text-sm text-gray-900">{job.failedCount}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(job.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{job.createdAt}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 hover:text-blue-900 text-sm">
                            상세
                          </button>
                          {job.status === 'completed' && (
                            <button className="text-blue-600 hover:text-blue-900 text-sm flex items-center space-x-1">
                              <Download size={14} />
                              <span>다운로드</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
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
                    총 <span className="font-medium">{allBulkJobs.length}</span>개 작업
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