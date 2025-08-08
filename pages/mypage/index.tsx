import Layout from '@/components/layout/Layout'
import UserInfoCard from '@/components/pages/mypage/UserInfoCard'
import RecentActivityList from '@/components/pages/mypage/RecentActivityList'

// 예시 데이터
const mockUser = {
  name: '김수퍼',
  email: 'super@superwallet.com',
  phone: '010-1234-5678',
  joinDate: '2023.01.15',
}

const mockActivities = [
  {
    id: '1',
    type: 'transfer' as const,
    amount: 50000,
    description: '김친구에게 송금',
    date: '2024.01.15 14:30',
    status: 'completed' as const,
  },
  {
    id: '2',
    type: 'receive' as const,
    amount: 100000,
    description: '이동생으로부터 입금',
    date: '2024.01.14 09:15',
    status: 'completed' as const,
  },
  {
    id: '3',
    type: 'payment' as const,
    amount: 25000,
    description: '온라인 쇼핑몰 결제',
    date: '2024.01.13 16:45',
    status: 'pending' as const,
  },
  {
    id: '4',
    type: 'transfer' as const,
    amount: 30000,
    description: '카페 결제',
    date: '2024.01.12 11:20',
    status: 'completed' as const,
  },
]

export default function MyPage() {
  return (
    <Layout title="마이페이지">
      <div className="max-w-4xl mx-auto space-y-6">
        <UserInfoCard user={mockUser} />
        <RecentActivityList activities={mockActivities} />
      </div>
    </Layout>
  )
} 