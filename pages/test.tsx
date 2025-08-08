export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          🎉 SuperWallet 테스트 페이지
        </h1>
        <p className="text-gray-600 mb-4">
          서버가 정상적으로 작동하고 있습니다!
        </p>
        <div className="space-y-2">
          <a 
            href="/admin/dashboard" 
            className="block text-blue-600 hover:text-blue-800 underline"
          >
            → 관리자 대시보드로 이동
          </a>
          <a 
            href="/admin/users" 
            className="block text-blue-600 hover:text-blue-800 underline"
          >
            → 사용자 관리로 이동
          </a>
          <a 
            href="/admin/payments" 
            className="block text-blue-600 hover:text-blue-800 underline"
          >
            → 결제 관리로 이동
          </a>
        </div>
      </div>
    </div>
  )
} 