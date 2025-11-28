import React, { useState } from 'react';
import { 
  Heart, 
  Send, 
  User, 
  MessageCircle, 
  BarChart2, 
  Award, 
  ThumbsUp, 
  Zap, 
  MoreHorizontal,
  Bell,
  CheckCircle,
  X
} from 'lucide-react';

// --- Mock Data ---

const MOCK_USERS = [
  { id: 1, name: '蜂谷 太郎', department: '開発部', avatar: '🐝' },
  { id: 2, name: '福田 次郎', department: '営業部', avatar: '🐡' },
  { id: 3, name: '川口 花子', department: 'CS部', avatar: '😺' },
  { id: 4, name: '安東 健太', department: '人事部', avatar: '🐜' },
  { id: 5, name: '成 美咲', department: '開発部', avatar: '🦊' },
];

const TAGS = [
  { id: 1, label: 'Nice Try!', color: 'bg-orange-100 text-orange-800', icon: '🚀' },
  { id: 2, label: 'Thanks', color: 'bg-rose-100 text-rose-800', icon: '🙏' },
  { id: 3, label: 'Good Job', color: 'bg-emerald-100 text-emerald-800', icon: '👍' },
  { id: 4, label: 'Support', color: 'bg-sky-100 text-sky-800', icon: '🤝' },
  { id: 5, label: 'Expert', color: 'bg-purple-100 text-purple-800', icon: '🧠' },
];

const INITIAL_POSTS = [
  {
    id: 1,
    fromUser: MOCK_USERS[0],
    toUser: MOCK_USERS[2],
    tag: TAGS[1],
    content: 'クライアント対応の件、迅速なフォローありがとうございました！資料作成の手伝いも助かりました。',
    likes: 5,
    timestamp: '2時間前',
    comments: []
  },
  {
    id: 2,
    fromUser: MOCK_USERS[4],
    toUser: MOCK_USERS[0],
    tag: TAGS[4],
    content: 'Java移行プロジェクトでの技術的なアドバイス、非常に的確でした。おかげでスケジュール通りに進みそうです。',
    likes: 12,
    timestamp: '4時間前',
    comments: []
  },
  {
    id: 3,
    fromUser: MOCK_USERS[1],
    toUser: MOCK_USERS[3],
    tag: TAGS[0],
    content: '新しい採用フローの提案、素晴らしいと思います。まずはやってみようという姿勢に刺激を受けました！',
    likes: 8,
    timestamp: '1日前',
    comments: []
  },
];

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }) => (
  <nav className="fixed bottom-0 w-full bg-white border-t border-rose-100 md:relative md:border-t-0 md:w-64 md:h-screen md:flex md:flex-col md:border-r shadow-lg z-50">
    <div className="hidden md:flex items-center justify-center h-24 border-b border-rose-50 bg-rose-50/30">
      <h1 className="text-3xl font-bold text-rose-900 tracking-tight flex items-center gap-2 font-serif">
        Neo Praise
      </h1>
    </div>
    
    <div className="flex flex-row md:flex-col justify-around md:justify-start w-full h-16 md:h-auto md:p-4 gap-1 md:gap-4">
      <NavItem 
        icon={<MessageCircle />} 
        label="タイムライン" 
        active={activeTab === 'timeline'} 
        onClick={() => setActiveTab('timeline')} 
      />
      <NavItem 
        icon={<Send />} 
        label="称賛を送る" 
        active={activeTab === 'send'} 
        onClick={() => setActiveTab('send')} 
      />
      <NavItem 
        icon={<BarChart2 />} 
        label="レポート" 
        active={activeTab === 'report'} 
        onClick={() => setActiveTab('report')} 
      />
      <NavItem 
        icon={<User />} 
        label="マイページ" 
        active={activeTab === 'profile'} 
        onClick={() => setActiveTab('profile')} 
      />
    </div>

    <div className="hidden md:block mt-auto p-4">
      <div className="bg-rose-50 rounded-xl p-4 border border-rose-100">
        <p className="text-xs text-rose-800 font-serif font-semibold mb-1">今月の目標</p>
        <p className="text-sm text-gray-700 mb-2">称賛を3回送ろう！</p>
        <div className="w-full bg-rose-200 rounded-full h-2">
          <div className="bg-rose-500 h-2 rounded-full transition-all duration-1000" style={{ width: '66%' }}></div>
        </div>
        <p className="text-xs text-right mt-1 text-rose-500 font-medium">2/3 達成</p>
      </div>
    </div>
  </nav>
);

const NavItem = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col md:flex-row items-center justify-center md:justify-start md:px-4 md:py-3 rounded-xl transition-all duration-200 w-full md:w-full group
      ${active 
        ? 'text-rose-700 md:bg-rose-50 font-bold' 
        : 'text-gray-400 hover:text-rose-600 hover:bg-rose-50/50'
      }`}
  >
    <span className={`mb-1 md:mb-0 md:mr-3 transition-transform duration-200 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>{icon}</span>
    <span className="text-[10px] md:text-sm">{label}</span>
  </button>
);

const Timeline = ({ posts, onLike }) => (
  <div className="p-4 md:p-8 max-w-3xl mx-auto pb-24 md:pb-8">
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-gray-800 font-serif">みんなの称賛</h2>
      <div className="flex gap-2">
        <span className="bg-rose-100 text-rose-800 px-4 py-1.5 rounded-full text-xs font-bold shadow-sm border border-rose-200">
          今月: 123件 👏
        </span>
      </div>
    </div>

    <div className="space-y-4">
      {posts.map(post => (
        <div key={post.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 border-gray-100 shadow-sm text-lg z-10" title={post.fromUser.name}>
                  {post.fromUser.avatar}
                </div>
                <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center border-2 border-white shadow-sm text-lg z-20" title={post.toUser.name}>
                  {post.toUser.avatar}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-800 text-sm">{post.fromUser.name}</span>
                  <span className="text-gray-300 text-xs">▶</span>
                  <span className="font-bold text-gray-800 text-sm">{post.toUser.name}</span>
                </div>
                <span className="text-xs text-gray-400">{post.timestamp}</span>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${post.tag.color}`}>
              <span>{post.tag.icon}</span>
              {post.tag.label}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-gray-100 rounded-full opacity-50"></div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4 pl-4 py-1">
              {post.content}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-50">
            <button 
              onClick={() => onLike(post.id)}
              className="flex items-center gap-1.5 text-gray-500 hover:text-rose-500 transition-colors text-sm group-hover:bg-rose-50 px-3 py-1 rounded-full -ml-3"
            >
              <Heart className={`w-4 h-4 transition-transform duration-200 ${post.likes > 0 ? 'fill-rose-500 text-rose-500 scale-110' : 'group-hover:scale-110'}`} />
              <span className={post.likes > 0 ? 'text-rose-500 font-bold' : ''}>{post.likes}</span>
            </button>
            <button className="text-gray-300 hover:text-gray-600 p-1">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SendPraise = ({ onSubmit, setActiveTab }) => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);
  const [message, setMessage] = useState('');
  const [showTemplate, setShowTemplate] = useState(false);

  const templates = [
    "迅速な対応ありがとうございました！とても助かりました。",
    "新しいアイデア素晴らしいですね！刺激になりました。",
    "いつも丁寧な仕事に感謝しています。",
    "プロジェクト完遂おめでとうございます！"
  ];

  const handleSubmit = () => {
    if (!selectedUser || !selectedTag || !message) return;
    
    onSubmit({
      toUser: MOCK_USERS.find(u => u.id === selectedUser),
      tag: TAGS.find(t => t.id === selectedTag),
      content: message
    });
    setActiveTab('timeline');
  };

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto pb-24 md:pb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif">称賛を送る</h2>
      
      <div className="bg-white rounded-2xl shadow-sm border border-rose-100 p-6 space-y-8 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-rose-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        {/* Step 1: Who */}
        <div className="relative">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
            <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs">1</span>
            だれに送りますか？
          </label>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {MOCK_USERS.filter(u => u.id !== 1).map(user => (
              <button
                key={user.id}
                onClick={() => setSelectedUser(user.id)}
                className={`flex flex-col items-center min-w-[80px] p-3 rounded-xl transition-all border-2 ${
                  selectedUser === user.id 
                    ? 'bg-rose-50 border-rose-500 shadow-md transform -translate-y-1' 
                    : 'bg-white border-transparent hover:border-gray-100 hover:bg-gray-50'
                }`}
              >
                <span className="text-3xl mb-2 drop-shadow-sm">{user.avatar}</span>
                <span className="text-xs font-bold text-gray-700">{user.name}</span>
                <span className="text-[10px] text-gray-400">{user.department}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Tag */}
        <div className="relative">
          <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
            <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs">2</span>
            どんな気持ちですか？
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {TAGS.map(tag => (
              <button
                key={tag.id}
                onClick={() => setSelectedTag(tag.id)}
                className={`flex items-center gap-3 p-3 rounded-xl text-sm font-bold transition-all border ${
                  selectedTag === tag.id 
                    ? 'ring-2 ring-rose-500 ring-offset-1 border-transparent ' + tag.color
                    : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50 hover:border-gray-200'
                }`}
              >
                <span className="text-lg">{tag.icon}</span>
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Message */}
        <div className="relative">
          <div className="flex justify-between items-center mb-2">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
              <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs">3</span>
              メッセージ
            </label>
            <button 
              onClick={() => setShowTemplate(!showTemplate)}
              className="text-xs text-rose-600 hover:text-rose-800 font-bold bg-rose-50 px-2 py-1 rounded-md"
            >
              {showTemplate ? '閉じる' : '例文を使う'}
            </button>
          </div>
          
          {showTemplate && (
            <div className="mb-3 grid grid-cols-1 gap-2 animate-fadeIn">
              {templates.map((temp, i) => (
                <button 
                  key={i}
                  onClick={() => setMessage(temp)}
                  className="text-left text-xs p-3 bg-white border border-rose-100 text-gray-600 rounded-lg hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors"
                >
                  {temp}
                </button>
              ))}
            </div>
          )}

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="ここに感謝の言葉を入力してください..."
            className="w-full h-32 p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-500 focus:border-transparent resize-none text-sm bg-gray-50/50"
          ></textarea>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!selectedUser || !selectedTag || !message}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
            !selectedUser || !selectedTag || !message
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
              : 'bg-rose-600 text-white hover:bg-rose-700 transform hover:-translate-y-1 hover:shadow-xl'
          }`}
        >
          <Send className="w-5 h-5" />
          称賛を送る
        </button>
      </div>
    </div>
  );
};

const MonthlyReport = () => (
  <div className="p-4 md:p-8 max-w-3xl mx-auto pb-24 md:pb-8">
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-gray-800 font-serif">月次レポート (10月)</h2>
      <button className="text-sm text-rose-600 font-bold hover:underline">過去の履歴</button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full transform translate-x-10 -translate-y-10"></div>
        <div className="flex items-center gap-2 mb-4 relative z-10">
          <Award className="w-6 h-6 text-yellow-200" />
          <span className="font-bold opacity-90">受け取った称賛</span>
        </div>
        <div className="flex items-end gap-2 relative z-10">
          <span className="text-6xl font-bold tracking-tighter">7</span>
          <span className="text-lg mb-2 opacity-75">回</span>
        </div>
        <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold bg-white/20 px-2 py-1 rounded text-white/90">
          <ThumbsUp className="w-3 h-3" />
          先月より +3回 UP!
        </div>
      </div>

      <div className="bg-white border border-rose-100 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Send className="w-6 h-6 text-rose-500" />
          <span className="font-bold text-gray-700">送った称賛</span>
        </div>
        <div className="flex items-end gap-2">
          <span className="text-6xl font-bold text-gray-800 tracking-tighter">5</span>
          <span className="text-lg mb-2 text-gray-500">回</span>
        </div>
        <div className="mt-4 w-full bg-gray-100 rounded-full h-2">
          <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '80%' }}></div>
        </div>
        <p className="mt-2 text-xs text-gray-500 font-medium">目標達成まであと1回！</p>
      </div>
    </div>

    <h3 className="text-lg font-bold text-gray-800 mb-4 font-serif">獲得した言葉</h3>
    <div className="bg-white rounded-2xl border border-rose-100 p-6 mb-6 shadow-sm">
      <div className="flex flex-wrap gap-4 justify-center md:justify-start">
        {TAGS.map((tag, i) => (
          <div key={tag.id} className="flex flex-col items-center group cursor-default">
             <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl mb-2 transition-all ${
               i === 1 
                 ? 'bg-rose-50 border-2 border-rose-400 shadow-md scale-105' 
                 : 'bg-gray-50 border border-transparent grayscale opacity-70 hover:grayscale-0 hover:opacity-100'
             }`}>
                {tag.icon}
             </div>
             <span className={`text-xs font-bold ${i === 1 ? 'text-rose-700' : 'text-gray-400'}`}>{tag.label}</span>
             <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full mt-1">{i === 1 ? '3回' : '0回'}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const UserProfile = () => (
  <div className="p-4 md:p-8 max-w-2xl mx-auto pb-24 md:pb-8">
     <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-rose-100">
        <div className="h-32 bg-gradient-to-r from-rose-400 to-orange-400"></div>
        <div className="px-6 pb-6 relative">
           <div className="absolute -top-12 left-6 w-24 h-24 bg-white rounded-full p-1.5 shadow-md">
              <div className="w-full h-full bg-rose-50 rounded-full flex items-center justify-center text-4xl border border-rose-100">
                 🐝
              </div>
           </div>
           <div className="mt-14">
              <h2 className="text-2xl font-bold text-gray-800 font-serif">蜂谷 太郎</h2>
              <p className="text-gray-500 text-sm">開発部 / マネージャー</p>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                 <div className="bg-rose-50/50 border border-rose-100 p-5 rounded-2xl text-center">
                    <p className="text-rose-400 text-[10px] uppercase font-bold tracking-wider mb-1">Total Received</p>
                    <p className="text-4xl font-bold text-rose-700">42</p>
                 </div>
                 <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl text-center">
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-wider mb-1">Total Sent</p>
                    <p className="text-4xl font-bold text-gray-700">28</p>
                 </div>
              </div>

              <div className="mt-8">
                 <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2 font-serif">
                    <Award className="w-5 h-5 text-orange-400" />
                    獲得コレクション
                 </h3>
                 <div className="flex gap-4 overflow-x-auto pb-4">
                    <div className="flex-shrink-0 w-20 h-24 rounded-xl bg-gradient-to-b from-yellow-50 to-white border border-yellow-200 flex flex-col items-center justify-center gap-2 shadow-sm">
                      <span className="text-2xl">🎯</span>
                      <span className="text-[10px] font-bold text-yellow-700">初投稿</span>
                    </div>
                    <div className="flex-shrink-0 w-20 h-24 rounded-xl bg-gradient-to-b from-blue-50 to-white border border-blue-200 flex flex-col items-center justify-center gap-2 shadow-sm">
                      <span className="text-2xl">🔟</span>
                      <span className="text-[10px] font-bold text-blue-700">10回称賛</span>
                    </div>
                    <div className="flex-shrink-0 w-20 h-24 rounded-xl bg-gradient-to-b from-pink-50 to-white border border-pink-200 flex flex-col items-center justify-center gap-2 shadow-sm">
                      <span className="text-2xl">🥰</span>
                      <span className="text-[10px] font-bold text-pink-700">愛され</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
     </div>
  </div>
);

const MainApp = () => {
  const [activeTab, setActiveTab] = useState('timeline');
  const [posts, setPosts] = useState(INITIAL_POSTS);

  const handleNewPost = (data) => {
    const newPost = {
      id: posts.length + 1,
      fromUser: MOCK_USERS[0], // Current User
      toUser: data.toUser,
      tag: data.tag,
      content: data.content,
      likes: 0,
      timestamp: 'たった今',
      comments: []
    };
    setPosts([newPost, ...posts]);
  };

  const handleLike = (id) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#FDF8F9] font-sans text-gray-800">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto h-screen relative">
        {/* Mobile Header */}
        <header className="bg-white/90 backdrop-blur-md sticky top-0 z-40 px-6 py-4 border-b border-rose-100 flex justify-between items-center md:hidden">
          <h1 className="text-xl font-bold text-rose-800 flex items-center gap-2 font-serif">
            Neo Praise
          </h1>
          <Bell className="w-6 h-6 text-gray-400" />
        </header>

        {activeTab === 'timeline' && <Timeline posts={posts} onLike={handleLike} />}
        {activeTab === 'send' && <SendPraise onSubmit={handleNewPost} setActiveTab={setActiveTab} />}
        {activeTab === 'report' && <MonthlyReport />}
        {activeTab === 'profile' && <UserProfile />}
      </main>
    </div>
  );
};

export default MainApp;