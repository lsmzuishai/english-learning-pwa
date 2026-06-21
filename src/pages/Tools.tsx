import { useState } from 'react';
import { ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useProgressStore } from '../store/useProgressStore';

const tools = [
  { name: '欧路词典', desc: '每日查词主力', url: 'https://www.eudic.net/' },
  { name: 'Anki', desc: '间隔重复背词', url: 'https://apps.ankiweb.net/' },
  { name: 'VLC Media Player', desc: '调速播放音频', url: 'https://www.videolan.org/' },
  { name: 'VOA Learning English', desc: '每日慢速英语', url: 'https://learningenglish.voanews.com/' },
  { name: 'BBC Learning English', desc: '发音与 6 Minute English', url: 'https://www.bbc.co.uk/learningenglish' },
  { name: 'testyourvocab.com', desc: '词汇量检测', url: 'https://testyourvocab.com/' },
];

const readingResources = [
  { name: 'newsinlevels.com', desc: '分级新闻', url: 'https://newsinlevels.com/' },
  { name: 'breakingnewsenglish.com', desc: '7级难度新闻', url: 'https://breakingnewsenglish.com/' },
  { name: 'simple.wikipedia.org', desc: '简易维基', url: 'https://simple.wikipedia.org/' },
  { name: 'BBC News', desc: '常速新闻', url: 'https://www.bbc.com/news' },
  { name: 'USA Today', desc: '相对易读', url: 'https://www.usatoday.com/' },
];

export function Tools() {
  const { profile, updateProfile } = useProgressStore();
  const [signature, setSignature] = useState(profile.contractSignature);

  const signContract = () => {
    if (!signature.trim()) return;
    updateProfile({ contractSigned: true, contractSignature: signature });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800">工具与资源</h2>

      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-3">核心工具</h3>
        <div className="grid gap-2">
          {tools.map((tool) => (
            <a
              key={tool.name}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
            >
              <div>
                <p className="font-medium text-gray-800">{tool.name}</p>
                <p className="text-xs text-gray-500">{tool.desc}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-amber-600" />
            </a>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-3">阅读材料</h3>
        <div className="grid gap-2">
          {readingResources.map((r) => (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
            >
              <div>
                <p className="font-medium text-gray-800">{r.name}</p>
                <p className="text-xs text-gray-500">{r.desc}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-amber-600" />
            </a>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="flex items-start gap-2 mb-3">
          <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
          <h3 className="font-semibold text-gray-800">AI 使用红线</h3>
        </div>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-red-500">❌</span> 不要在听写前让 AI 翻译/解释听写材料
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-500">❌</span> 不要让 AI 替你写英文
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600">✅</span> 听写完成后，可用 AI 辅助理解和纠错
          </li>
        </ul>
      </div>

      <div className="card space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className={`w-5 h-5 ${profile.contractSigned ? 'text-green-600' : 'text-gray-400'}`} />
          <h3 className="font-semibold text-gray-800">学习契约</h3>
        </div>
        <div className="bg-amber-50 p-3 rounded-lg text-sm text-gray-700 leading-relaxed">
          我接受：零基础起步，可能需要 3-5 年；每天至少 60 分钟是底线；这是一条"慢"路——但慢就是快。
          <br />
          我承诺：至少 6 个月不中断；按"听→写→说→背→想"执行；绝对不在听写前看脚本；保留每一份听写稿作为证据。
        </div>
        {!profile.contractSigned ? (
          <>
            <input
              type="text"
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
              placeholder="输入你的名字签署契约"
              className="input"
            />
            <button onClick={signContract} className="btn-primary w-full">签署契约</button>
          </>
        ) : (
          <div className="text-center text-green-700 font-medium py-2">
            已签署：{profile.contractSignature} ✅
          </div>
        )}
      </div>
    </div>
  );
}
