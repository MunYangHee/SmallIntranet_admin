import { Wallet, Menu, Bell, User } from 'lucide-react'
import Button from '../shared/Button'

interface HeaderProps {
  onMenuToggle?: () => void
}

export default function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* 로고 및 브랜드 */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              icon={<Menu size={20} />}
              onClick={onMenuToggle}
              className="lg:hidden"
            ></Button>
            <div className="flex items-center space-x-2">
              <Wallet className="w-8 h-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">SuperWallet</span>
            </div>
          </div>

          {/* 네비게이션 메뉴 (데스크톱) */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
              대시보드
            </a>
            <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
              거래내역
            </a>
            <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
              송금하기
            </a>
            <a href="#" className="text-gray-700 hover:text-primary-600 font-medium">
              카드관리
            </a>
          </nav>

          {/* 우측 액션 버튼들 */}
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              icon={<Bell size={20} />}
              className="text-gray-600 hover:text-primary-600"
            ></Button>
            <Button 
              variant="ghost" 
              icon={<User size={20} />}
              className="text-gray-600 hover:text-primary-600"
            ></Button>
          </div>
        </div>
      </div>
    </header>
  )
} 