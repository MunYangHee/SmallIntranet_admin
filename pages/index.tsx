import Layout from '@/components/layout/Layout'
import Card from '@/components/shared/Card'
import Button from '@/components/shared/Button'
import { Wallet, Send, CreditCard, PieChart } from 'lucide-react'

export default function Home() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        {/* 웰컴 섹션 */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Wallet className="w-16 h-16 text-primary-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            SuperWallet에 오신 것을 환영합니다
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            안전하고 편리한 디지털 지갑 서비스
          </p>
          <div className="space-x-4">
            <Button size="lg">시작하기</Button>
            <Button variant="outline" size="lg">서비스 소개</Button>
          </div>
        </div>

        {/* 주요 기능 카드들 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <Send className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">간편 송금</h3>
              <p className="text-gray-600 text-sm">
                연락처만으로 빠르고 안전하게 송금하세요
              </p>
            </div>
          </Card>

          <Card className="text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">카드 관리</h3>
              <p className="text-gray-600 text-sm">
                모든 카드를 한 곳에서 편리하게 관리하세요
              </p>
            </div>
          </Card>

          <Card className="text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <PieChart className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">지출 분석</h3>
              <p className="text-gray-600 text-sm">
                스마트한 가계부로 지출을 분석해보세요
              </p>
            </div>
          </Card>
        </div>

        {/* 통계 섹션 */}
        <Card className="text-center bg-primary-50 border-primary-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">1M+</div>
              <div className="text-gray-700">활성 사용자</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">500B+</div>
              <div className="text-gray-700">누적 거래액</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 mb-2">99.9%</div>
              <div className="text-gray-700">서비스 가동률</div>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  )
} 