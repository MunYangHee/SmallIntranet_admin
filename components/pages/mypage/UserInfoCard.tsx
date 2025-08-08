import { User, Mail, Phone, Calendar } from 'lucide-react'
import Card from '@/components/shared/Card'
import Button from '@/components/shared/Button'

interface UserInfoCardProps {
  user: {
    name: string
    email: string
    phone: string
    joinDate: string
    avatar?: string
  }
}

export default function UserInfoCard({ user }: UserInfoCardProps) {
  return (
    <Card title="내 정보" className="mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
        {/* 프로필 이미지 */}
        <div className="flex-shrink-0">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
            {user.avatar ? (
              <img 
                src={user.avatar} 
                alt="프로필" 
                className="w-20 h-20 rounded-full object-cover"
              />
            ) : (
              <User size={32} className="text-primary-600" />
            )}
          </div>
        </div>

        {/* 사용자 정보 */}
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
            <p className="text-gray-500">SuperWallet 회원</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <Mail size={16} />
              <span className="text-sm">{user.email}</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Phone size={16} />
              <span className="text-sm">{user.phone}</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Calendar size={16} />
              <span className="text-sm">가입일: {user.joinDate}</span>
            </div>
          </div>
        </div>

        {/* 액션 버튼 */}
        <div className="flex-shrink-0">
          <Button variant="outline" size="sm">
            정보 수정
          </Button>
        </div>
      </div>
    </Card>
  )
} 