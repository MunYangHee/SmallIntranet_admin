import { ReactNode, useState } from 'react'
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  FileText, 
  Wallet, 
  Receipt, 
  Upload, 
  BarChart3, 
  Code, 
  ScrollText, 
  Settings, 
  HelpCircle,
  Menu as MenuIcon,
  Bell,
  User,
  LogOut,
  Shield,
  Building,
  ChevronDown
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/router'

interface DashboardLayoutProps {
  children: ReactNode
  title?: string
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [didMenuOpen, setDidMenuOpen] = useState(false)
  const [documentsMenuOpen, setDocumentsMenuOpen] = useState(false)
  const router = useRouter()

  const menuItems = [
    {
      key: '/admin/dashboard',
      icon: <LayoutDashboard size={18} />,
      label: '대시보드',
      href: '/admin/dashboard',
    },
    {
      key: '/admin/users',
      icon: <Users size={18} />,
      label: '사용자 관리',
      href: '/admin/users',
    },
    {
      key: 'did-management',
      icon: <Shield size={18} />,
      label: 'DID 발급/관리',
      isSubmenu: true,
      children: [
        {
          key: '/admin/did/bulk',
          label: '대량 발급(B2B)',
          href: '/admin/did/bulk',
        },
      ],
    },
    {
      key: 'document-management',
      icon: <FileText size={18} />,
      label: '전자문서 관리',
      isSubmenu: true,
      children: [
        {
          key: '/admin/documents/public',
          label: '공공 문서(B2G)',
          href: '/admin/documents/public',
        },
      ],
    },
    {
      key: '/admin/payments',
      icon: <Wallet size={18} />,
      label: '결제 관리',
      href: '/admin/payments',
    },
    {
      key: '/admin/tax-refund',
      icon: <Receipt size={18} />,
      label: 'Tax Refund 관리',
      href: '/admin/tax-refund',
    },
    {
      key: '/admin/bulk-upload',
      icon: <Upload size={18} />,
      label: '일괄 업로드',
      href: '/admin/bulk-upload',
    },
    {
      key: '/admin/reports',
      icon: <BarChart3 size={18} />,
      label: '통계 & 리포트',
      href: '/admin/reports',
    },
    {
      key: '/admin/developer',
      icon: <Code size={18} />,
      label: '개발자/연동',
      href: '/admin/developer',
    },
    {
      key: '/admin/audit-logs',
      icon: <ScrollText size={18} />,
      label: '감사 로그',
      href: '/admin/audit-logs',
    },
    {
      key: '/admin/settings',
      icon: <Settings size={18} />,
      label: '시스템 설정',
      href: '/admin/settings',
    },
    {
      key: '/admin/support',
      icon: <HelpCircle size={18} />,
      label: '고객지원',
      href: '/admin/support',
    },
  ]

  const isActive = (href: string) => router.pathname === href

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 좌측 사이드바 */}
      <div
        className={`bg-white shadow-lg transition-all duration-300 ${
          collapsed ? 'w-16' : 'w-64'
        } flex flex-col`}
      >
        {/* 로고 영역 */}
        <div className="flex items-center justify-center h-16 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Building className="w-8 h-8 text-blue-600" />
            {!collapsed && (
              <span className="text-xl font-bold text-gray-900">Admin</span>
            )}
          </div>
        </div>

        {/* 메뉴 */}
        <nav className="flex-1 mt-4 px-2">
          {menuItems.map((item) => (
            <div key={item.key} className="mb-1">
              {item.isSubmenu ? (
                <div>
                  <button
                    onClick={() => {
                      if (item.key === 'did-management') setDidMenuOpen(!didMenuOpen)
                      if (item.key === 'document-management') setDocumentsMenuOpen(!documentsMenuOpen)
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      {item.icon}
                      {!collapsed && <span className="font-medium">{item.label}</span>}
                    </div>
                    {!collapsed && (
                      <ChevronDown 
                        size={16} 
                        className={`transition-transform ${
                          (item.key === 'did-management' && didMenuOpen) ||
                          (item.key === 'document-management' && documentsMenuOpen)
                            ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </button>
                  {!collapsed && (
                    <div 
                      className={`ml-6 mt-1 space-y-1 overflow-hidden transition-all duration-200 ${
                        (item.key === 'did-management' && didMenuOpen) ||
                        (item.key === 'document-management' && documentsMenuOpen)
                          ? 'max-h-40' : 'max-h-0'
                      }`}
                    >
                      {item.children?.map((child) => (
                        <Link
                          key={child.key}
                          href={child.href}
                          className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                            isActive(child.href)
                              ? 'bg-blue-100 text-blue-600 font-medium'
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href!}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive(item.href!)
                      ? 'bg-blue-100 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  {item.icon}
                  {!collapsed && <span className="font-medium">{item.label}</span>}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className="flex-1 flex flex-col">
        {/* 상단 헤더 */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-4 flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-gray-600 hover:text-blue-600 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <MenuIcon size={20} />
            </button>
            {title && (
              <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {/* 알림 */}
            <button className="relative text-gray-600 hover:text-blue-600 p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            {/* 사용자 메뉴 */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center space-x-2 hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-sm font-medium text-gray-900">관리자</div>
                  <div className="text-xs text-gray-500">admin@superwallet.com</div>
                </div>
                <ChevronDown size={16} className="text-gray-400" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <User size={16} />
                    <span>프로필</span>
                  </button>
                  <button className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <Settings size={16} />
                    <span>설정</span>
                  </button>
                  <hr className="my-1" />
                  <button className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                    <LogOut size={16} />
                    <span>로그아웃</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* 메인 콘텐츠 */}
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
} 