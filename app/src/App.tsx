import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Chart.jsに必要なコンポーネントを登録します
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// ダミーのホスト名リスト
const HOST_LIST = ['host-a.example.com', 'host-b.example.com', 'host-c.example.com', 'host-d.example.com'];
// ダミーのグラフX軸ラベル（時間）
const DUMMY_LABELS = ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25', '10:30'];

// ダミーの時系列データを生成する関数
const generateDummyData = (host: string) => {
  // ホスト名に応じて少しずつ違うデータを生成するための基準値
  const baseValue = host.charCodeAt(5) * (Math.random() + 0.5);
  return DUMMY_LABELS.map(() => baseValue + Math.random() * 20);
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Host Sessions',
    },
  },
  // 軸の定義を明示的に追加
  scales: {
    y: {
      beginAtZero: true,
    },
  },
};

// 空のグラフの初期データ
const initialChartData = {
  labels: DUMMY_LABELS,
  datasets: [],
};

function App() {
  const [selectedHosts, setSelectedHosts] = useState<string[]>([]);
  // 初期状態として空のグラフデータを設定
  const [chartData, setChartData] = useState<any>(initialChartData);

  // セレクトボックスの選択が変更されたときの処理
  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOptions = Array.from(event.target.selectedOptions, option => option.value);
    setSelectedHosts(selectedOptions);
  };

  // 実行ボタンがクリックされたときの処理
  const handleExecute = () => {
    if (selectedHosts.length === 0) {
      // 何も選択されていない場合はグラフを空にする
      setChartData(initialChartData);
      return;
    }
    const datasets = selectedHosts.map(host => {
      // 各ホストの折れ線グラフにランダムな色を割り当て
      const r = Math.floor(Math.random() * 200);
      const g = Math.floor(Math.random() * 200);
      const b = Math.floor(Math.random() * 200);
      return {
        label: host,
        data: generateDummyData(host),
        borderColor: `rgb(${r}, ${g}, ${b})`,
        backgroundColor: `rgba(${r}, ${g}, ${b}, 0.5)`,
      };
    });

    setChartData({
      labels: DUMMY_LABELS,
      datasets: datasets,
    });
  };

  // クリアボタンがクリックされたときの処理
  const handleClear = () => {
    setSelectedHosts([]);
    // グラフを空の状態に戻す
    setChartData(initialChartData);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Host Session Monitor</h1>
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="host-select" style={{ display: 'block', marginBottom: '5px' }}>Select Hosts:</label>
        <select 
          id="host-select" 
          multiple 
          value={selectedHosts} // 選択状態をReactのstateと連動させる
          onChange={handleSelectChange} 
          size={5} 
          style={{ minWidth: '300px', padding: '5px' }}
        >
          {HOST_LIST.map(host => (
            <option key={host} value={host}>{host}</option>
          ))}
        </select>
      </div>
      <div>
        <button 
          onClick={handleExecute}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          実行
        </button>
        <button 
          onClick={handleClear}
          style={{ padding: '10px 20px', cursor: 'pointer', marginLeft: '10px' }}
        >
          クリア
        </button>
      </div>
      <div style={{ marginTop: '20px', position: 'relative', height: '60vh', width: '80vw' }}>
        {/* 常にグラフコンポーネントを描画する */}
        <Line options={chartOptions} data={chartData} />
      </div>
    </div>
  );
}

export default App;
