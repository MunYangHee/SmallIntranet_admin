import { Card, Table, Button, Tag, Space, message } from 'antd'
import { Download, FileSpreadsheet, Eye } from 'lucide-react'
import { useState, useEffect } from 'react'
import * as XLSX from 'xlsx'
import dayjs, { Dayjs } from 'dayjs'

interface Transaction {
  id: string
  userId: string
  userName: string
  amount: number
  status: 'completed' | 'pending' | 'failed'
  createdAt: string
  type: 'transfer' | 'receive' | 'payment'
}

interface TransactionTableProps {
  dateRange?: [Dayjs, Dayjs] | null
  loading?: boolean
}

export default function TransactionTable({ dateRange, loading }: TransactionTableProps) {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isClient, setIsClient] = useState(false)

  // 모의 데이터 생성
  const generateMockData = (): Transaction[] => {
    const statuses: Transaction['status'][] = ['completed', 'pending', 'failed']
    const types: Transaction['type'][] = ['transfer', 'receive', 'payment']
    const data: Transaction[] = []

    for (let i = 1; i <= 50; i++) {
      data.push({
        id: `TXN${String(i).padStart(6, '0')}`,
        userId: `USER${String(i).padStart(4, '0')}`,
        userName: `사용자${i}`,
        amount: Math.floor(Math.random() * 1000000) + 10000,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        createdAt: dayjs()
          .subtract(Math.floor(Math.random() * 30), 'day')
          .subtract(Math.floor(Math.random() * 24), 'hour')
          .format('YYYY-MM-DD HH:mm:ss'),
        type: types[Math.floor(Math.random() * types.length)],
      })
    }

    return data.sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf())
  }

  useEffect(() => {
    setIsClient(true)
    setTransactions(generateMockData())
  }, [dateRange])

  if (!isClient) {
    return (
      <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="h-96 flex items-center justify-center">
          <div className="animate-pulse">데이터 로딩 중...</div>
        </div>
      </Card>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'green'
      case 'pending':
        return 'orange'
      case 'failed':
        return 'red'
      default:
        return 'default'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return '완료'
      case 'pending':
        return '처리중'
      case 'failed':
        return '실패'
      default:
        return '알 수 없음'
    }
  }

  const getTypeText = (type: string) => {
    switch (type) {
      case 'transfer':
        return '송금'
      case 'receive':
        return '수신'
      case 'payment':
        return '결제'
      default:
        return '기타'
    }
  }

  const handleExcelExport = () => {
    try {
      const exportData = transactions.map(transaction => ({
        거래ID: transaction.id,
        사용자ID: transaction.userId,
        사용자명: transaction.userName,
        거래액: transaction.amount,
        거래유형: getTypeText(transaction.type),
        상태: getStatusText(transaction.status),
        거래일시: transaction.createdAt,
      }))

      const worksheet = XLSX.utils.json_to_sheet(exportData)
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, '거래내역')

      // 컬럼 너비 설정
      const columnWidths = [
        { wch: 15 }, // 거래ID
        { wch: 12 }, // 사용자ID
        { wch: 12 }, // 사용자명
        { wch: 15 }, // 거래액
        { wch: 10 }, // 거래유형
        { wch: 8 },  // 상태
        { wch: 20 }, // 거래일시
      ]
      worksheet['!cols'] = columnWidths

      const fileName = `거래내역_${dayjs().format('YYYYMMDD_HHmmss')}.xlsx`
      XLSX.writeFile(workbook, fileName)
      
      message.success('엑셀 파일이 다운로드되었습니다.')
    } catch (error) {
      message.error('엑셀 내보내기에 실패했습니다.')
    }
  }

  const columns = [
    {
      title: '거래 ID',
      dataIndex: 'id',
      key: 'id',
      width: 120,
      render: (text: string) => (
        <span className="font-mono text-sm text-blue-600">{text}</span>
      ),
    },
    {
      title: '사용자명',
      dataIndex: 'userName',
      key: 'userName',
      width: 120,
      render: (text: string, record: Transaction) => (
        <div>
          <div className="font-medium text-gray-900">{text}</div>
          <div className="text-xs text-gray-500">{record.userId}</div>
        </div>
      ),
    },
    {
      title: '거래액',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      align: 'right' as const,
      render: (amount: number) => (
        <span className="font-medium text-gray-900">
          {amount.toLocaleString()}원
        </span>
      ),
      sorter: (a: Transaction, b: Transaction) => a.amount - b.amount,
    },
    {
      title: '거래유형',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type: string) => (
        <Tag color={
          type === 'transfer' ? 'blue' : 
          type === 'receive' ? 'green' : 'purple'
        }>
          {getTypeText(type)}
        </Tag>
      ),
    },
    {
      title: '상태',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {getStatusText(status)}
        </Tag>
      ),
      filters: [
        { text: '완료', value: 'completed' },
        { text: '처리중', value: 'pending' },
        { text: '실패', value: 'failed' },
      ],
      onFilter: (value: any, record: Transaction) => record.status === value,
    },
    {
      title: '거래일시',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (date: string) => (
        <div>
          <div className="text-sm text-gray-900">
            {dayjs(date).format('YYYY-MM-DD')}
          </div>
          <div className="text-xs text-gray-500">
            {dayjs(date).format('HH:mm:ss')}
          </div>
        </div>
      ),
      sorter: (a: Transaction, b: Transaction) => 
        dayjs(a.createdAt).valueOf() - dayjs(b.createdAt).valueOf(),
      defaultSortOrder: 'descend' as const,
    },
    {
      title: '작업',
      key: 'action',
      width: 100,
      render: (_: any, record: Transaction) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<Eye size={14} />}
            title="상세보기"
            onClick={() => message.info(`${record.id} 상세보기`)}
          />
        </Space>
      ),
    },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  }

  return (
    <Card
      className="bg-white rounded-xl shadow-sm border border-gray-200"
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg">
              <FileSpreadsheet className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">상세 거래 내역</h3>
              <p className="text-sm text-gray-500">최근 거래 목록</p>
            </div>
          </div>
          <Button
            type="primary"
            icon={<Download size={16} />}
            onClick={handleExcelExport}
            className="bg-blue-600 hover:bg-blue-700"
          >
            엑셀 내보내기
          </Button>
        </div>
      }
      bodyStyle={{ padding: '24px' }}
    >
      <Table
        columns={columns}
        dataSource={transactions}
        rowKey="id"
        rowSelection={rowSelection}
        loading={loading}
        pagination={{
          total: transactions.length,
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} / 총 ${total}개`,
          pageSizeOptions: ['10', '20', '50', '100'],
        }}
        scroll={{ x: 800 }}
        className="ant-table-striped"
        size="small"
      />

      {selectedRowKeys.length > 0 && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-800">
              {selectedRowKeys.length}개 항목이 선택됨
            </span>
            <Space>
              <Button size="small" onClick={() => setSelectedRowKeys([])}>
                선택 해제
              </Button>
              <Button
                size="small"
                type="primary"
                icon={<Download size={14} />}
                onClick={() => message.info('선택된 항목 내보내기')}
              >
                선택 항목 내보내기
              </Button>
            </Space>
          </div>
        </div>
      )}
    </Card>
  )
} 