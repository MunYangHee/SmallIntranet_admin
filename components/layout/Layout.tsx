import { ReactNode, useState } from 'react'
import Header from './Header'

interface LayoutProps {
  children: ReactNode
  title?: string
}

export default function Layout({ children, title }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuToggle={handleMenuToggle} />
      
      {/* 모바일 메뉴 오버레이 */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={handleMenuToggle}>
          <div className="fixed left-0 top-16 w-64 h-full bg-white shadow-lg">
            <nav className="p-4 space-y-4">
              <a href="#" className="block text-gray-700 hover:text-primary-600 font-medium py-2">
                대시보드
              </a>
              <a href="#" className="block text-gray-700 hover:text-primary-600 font-medium py-2">
                거래내역
              </a>
              <a href="#" className="block text-gray-700 hover:text-primary-600 font-medium py-2">
                송금하기
              </a>
              <a href="#" className="block text-gray-700 hover:text-primary-600 font-medium py-2">
                카드관리
              </a>
            </nav>
          </div>
        </div>
      )}

      {/* 메인 콘텐츠 */}
      <main className="container-custom py-8">
        {title && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          </div>
        )}
        {children}
      </main>
    </div>
  )
} 