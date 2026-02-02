import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient' // 우리가 만든 연결 도구를 불러와요

function App() {
  const [logs, setLogs] = useState([]) // 데이터를 담아둘 상자에요

  // 화면이 처음 열릴 때 실행할 동작을 정의해요
  useEffect(() => {
    fetchLogs()
  }, [])

  // 실제로 Supabase에서 데이터를 가져오는 함수에요
  async function fetchLogs() {
    const { data, error } = await supabase
      .from('SWITCHGEAR_logs') // 우리가 만든 테이블 이름
      .select('*')             // 모든 칼럼을 가져와요
      .order('created_at', { ascending: false }) // 최신순으로 정렬

    if (error) {
      console.error('데이터를 가져오지 못했어요:', error)
    } else {
      setLogs(data) // 가져온 데이터를 상자에 저장해요
    }
  }

  return (
    <div className="p-8 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">배전반 실시간 감시 로그</h1>
      
      <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
        <table className="w-full text-left">
          <thead className="bg-gray-700 text-gray-300">
            <tr>
              <th className="p-3">시각</th>
              <th className="p-3">부품 ID</th>
              <th className="p-3">온도</th>
              <th className="p-3">상태</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-t border-gray-700">
                <td className="p-3">{new Date(log.created_at).toLocaleString()}</td>
                <td className="p-3">{log.component_id}</td>
                <td className="p-3">{log.temperature}°C</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-sm ${
                    log.status === 'Warning' ? 'bg-yellow-600' : 'bg-green-600'
                  }`}>
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App