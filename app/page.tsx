const PRODUCTS = [
  {
    name: "コトバクル",
    icon: "✍️",
    color: "purple",
    desc: "SNS投稿文をAIが自動生成。Instagram・X対応。3パターン瞬時に作成。",
    tag: "SNS運用",
    url: "https://sns-daihikun.vercel.app",
    price: "¥980〜/月",
  },
  {
    name: "ツトメル",
    icon: "📝",
    color: "blue",
    desc: "応募が集まる求人票をAIが自動生成。Indeed・ハローワーク等に対応。",
    tag: "採用・求人",
    url: "https://tsutomeru.vercel.app",
    price: "¥1,980〜/月",
  },
  {
    name: "ヘンシン",
    icon: "✉️",
    color: "green",
    desc: "ビジネスメール文をAIが自動生成。依頼・お礼・お詫びなど8種対応。",
    tag: "メール作成",
    url: "https://henshin-six.vercel.app",
    price: "¥980〜/月",
  },
];

const colorMap: Record<string, { bg: string; text: string; badge: string; btn: string }> = {
  purple: { bg: "bg-purple-50", text: "text-purple-700", badge: "bg-purple-100 text-purple-600", btn: "bg-purple-600 hover:bg-purple-700" },
  blue:   { bg: "bg-blue-50",   text: "text-blue-700",   badge: "bg-blue-100 text-blue-600",     btn: "bg-blue-600 hover:bg-blue-700"   },
  green:  { bg: "bg-green-50",  text: "text-green-700",  badge: "bg-green-100 text-green-600",   btn: "bg-green-600 hover:bg-green-700" },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ナビ */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <span className="text-2xl font-extrabold text-gray-900">タスカル</span>
            <span className="ml-2 text-xs text-gray-400">TASUKARU</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-gray-500">
            <a href="#products" className="hover:text-gray-800 transition">製品</a>
            <a href="#vision" className="hover:text-gray-800 transition">ビジョン</a>
          </nav>
        </div>
      </header>

      {/* ヒーロー */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-gray-100 text-gray-600 text-xs font-bold px-4 py-2 rounded-full mb-6 tracking-widest uppercase">
            AI × 日本の中小企業
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            働くを、<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-green-600">
              AIが助ける。
            </span>
          </h1>
          <p className="text-gray-500 text-xl max-w-2xl mx-auto mb-10">
            タスカルは、日本の中小企業・個人事業主のために
            AIツールを開発・提供するSaaSプラットフォームです。
            面倒な文章作業をAIに任せて、本業に集中できる環境をつくります。
          </p>
          <a href="#products" className="inline-block bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-700 transition">
            製品を見る
          </a>
        </div>
      </section>

      {/* 数字 */}
      <section className="py-12 px-6 bg-gray-900">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          {[
            { num: "3", unit: "製品", desc: "AIツール展開中" },
            { num: "380万", unit: "社", desc: "日本の中小企業（対象市場）" },
            { num: "2026", unit: "年", desc: "創業・プロダクト展開中" },
          ].map((s) => (
            <div key={s.desc}>
              <div className="text-3xl font-extrabold text-white">{s.num}<span className="text-lg ml-1 text-gray-400">{s.unit}</span></div>
              <div className="text-gray-500 text-sm mt-1">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 製品 */}
      <section id="products" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-4">製品ラインナップ</h2>
          <p className="text-center text-gray-500 mb-14">すべて月額制。使った分だけ、必要な時だけ。</p>
          <div className="grid md:grid-cols-3 gap-6">
            {PRODUCTS.map((p) => {
              const c = colorMap[p.color];
              return (
                <div key={p.name} className="bg-white rounded-2xl border border-gray-200 p-8 flex flex-col hover:shadow-md transition">
                  <div className={`w-14 h-14 ${c.bg} rounded-2xl flex items-center justify-center text-3xl mb-5`}>
                    {p.icon}
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full w-fit mb-3 ${c.badge}`}>{p.tag}</span>
                  <h3 className={`text-xl font-extrabold mb-2 ${c.text}`}>{p.name}</h3>
                  <p className="text-gray-500 text-sm flex-1 mb-4">{p.desc}</p>
                  <div className="text-gray-900 font-bold text-sm mb-4">{p.price}</div>
                  <a href={p.url} target="_blank" rel="noopener noreferrer"
                    className={`block text-center text-white text-sm font-bold py-3 rounded-xl transition ${c.btn}`}>
                    無料で試す →
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ビジョン */}
      <section id="vision" className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">タスカルのビジョン</h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            日本には380万社を超える中小企業・個人事業主がいます。
            その多くが、SNS・採用・メール対応といった「文章の仕事」に
            毎日時間を取られています。<br /><br />
            タスカルは、AIの力でその時間を解放し、
            日本中の事業者が「本業に集中できる社会」をつくることを目指しています。
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: "⚡", label: "即戦力", desc: "今日から使える" },
              { icon: "💰", label: "低コスト", desc: "月980円から" },
              { icon: "🤖", label: "AI品質", desc: "プロ水準の文章" },
            ].map((v) => (
              <div key={v.label} className="bg-gray-50 rounded-2xl p-6">
                <div className="text-3xl mb-2">{v.icon}</div>
                <div className="font-bold text-gray-800">{v.label}</div>
                <div className="text-gray-500 text-sm">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-500 py-10 text-center text-sm">
        <div className="font-bold text-white text-lg mb-2">タスカル</div>
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://sns-daihikun.vercel.app" className="hover:text-white transition">コトバクル</a>
          <a href="https://tsutomeru.vercel.app" className="hover:text-white transition">ツトメル</a>
          <a href="https://henshin-six.vercel.app" className="hover:text-white transition">ヘンシン</a>
        </div>
        © 2026 タスカル
      </footer>
    </div>
  );
}
