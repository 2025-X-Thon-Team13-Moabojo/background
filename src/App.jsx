import React, { useState } from 'react';

function App() {
  // 탭 상태 관리 (기본값: home)
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center items-center font-sans">
      
      {/* 모바일 화면 컨테이너 */}
      <div className="w-full max-w-[430px] h-[100vh] bg-white shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* [상단 헤더] 이름 변경: 믿공 */}
        <header className="h-[60px] bg-white border-b flex items-center justify-between px-4 flex-none z-10">
          {/* ▼▼▼ 여기가 바뀌었습니다 ▼▼▼ */}
          <h1 className="font-bold text-xl text-blue-600 tracking-tighter">믿공</h1>
          
          {/* 채팅 탭일 때만 아이콘 다르게 보여주기 */}
          {activeTab === 'chat' ? (
            <span className="text-2xl cursor-pointer">📝</span> 
          ) : (
            <span className="text-2xl cursor-pointer">🔔</span>
          )}
        </header>

        {/* [메인 컨텐츠 영역] */}
        <main className="flex-1 overflow-y-auto bg-gray-50 scrollbar-hide p-4">
          
          {/* (1) 홈 화면 */}
          {activeTab === 'home' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-500 to-blue-400 p-6 rounded-2xl text-white shadow-lg">
                <h2 className="text-2xl font-bold mb-1">D-15</h2>
                <p className="opacity-90 text-sm">삼성전자 대학생 공모전<br/>마감이 얼마 남지 않았어요!</p>
              </div>
              
              <h3 className="font-bold text-lg mt-6 mb-2">🔥 지금 핫한 모집글</h3>
              
              <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-2 mb-2">
                   <span className="text-[10px] bg-red-100 text-red-500 px-2 py-1 rounded-full font-bold">영상/미디어</span>
                   <span className="text-[10px] text-gray-400">방금 전</span>
                </div>
                <h4 className="font-bold text-gray-800">단편영화 제작 팀원 구합니다</h4>
                <p className="text-gray-500 text-sm mt-1">편집자 1명 급구해요! 프리미어 가능하신 분..</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-400 border-t pt-3">
                  <span>👀 조회 124</span>
                  <span>💬 댓글 5</span>
                </div>
              </div>

               <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-2 mb-2">
                   <span className="text-[10px] bg-indigo-100 text-indigo-500 px-2 py-1 rounded-full font-bold">IT/개발</span>
                   <span className="text-[10px] text-gray-400">10분 전</span>
                </div>
                <h4 className="font-bold text-gray-800">해커톤 프론트엔드 모십니다 (React)</h4>
                <p className="text-gray-500 text-sm mt-1">디자이너, 백엔드 있습니다. 몸만 오세요!</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-400 border-t pt-3">
                  <span>👀 조회 89</span>
                  <span>💬 댓글 2</span>
                </div>
              </div>
            </div>
          )}

          {/* (2) 팀찾기 화면 */}
          {activeTab === 'team' && (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
              <div className="text-6xl">🔍</div>
              <p>믿을 수 있는 팀원을 찾아보세요!</p>
              <button className="bg-blue-500 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-blue-600">
                필터 검색하기
              </button>
            </div>
          )}

          {/* (3) 채팅 화면 */}
          {activeTab === 'chat' && (
            <div className="space-y-2">
               <h3 className="font-bold text-lg mb-4">채팅 목록</h3>
               
               {/* 채팅방 1 */}
               <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 hover:bg-gray-50 cursor-pointer">
                 <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-xl">🎬</div>
                 <div className="flex-1">
                   <div className="flex justify-between items-center mb-1">
                     <h4 className="font-bold text-sm">단편영화 제작팀 A</h4>
                     <span className="text-[10px] text-gray-400">오후 2:30</span>
                   </div>
                   <p className="text-gray-500 text-xs line-clamp-1">감독님: 내일 촬영 장소 섭외 완료했습니다!</p>
                 </div>
                 <div className="w-5 h-5 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center font-bold">2</div>
               </div>

               {/* 채팅방 2 */}
               <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 hover:bg-gray-50 cursor-pointer">
                 <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl">💻</div>
                 <div className="flex-1">
                   <div className="flex justify-between items-center mb-1">
                     <h4 className="font-bold text-sm">해커톤 우승 가즈아</h4>
                     <span className="text-[10px] text-gray-400">어제</span>
                   </div>
                   <p className="text-gray-500 text-xs line-clamp-1">백엔드: API 명세서 노션에 올려뒀어요~</p>
                 </div>
               </div>

                {/* 채팅방 3 */}
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 hover:bg-gray-50 cursor-pointer">
                 <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">🌱</div>
                 <div className="flex-1">
                   <div className="flex justify-between items-center mb-1">
                     <h4 className="font-bold text-sm">새싹 멘토링 3기</h4>
                     <span className="text-[10px] text-gray-400">11월 20일</span>
                   </div>
                   <p className="text-gray-500 text-xs line-clamp-1">멘토: 다음 주까지 기획안 초안 가져오세요.</p>
                 </div>
               </div>
            </div>
          )}

          {/* (4) 장학금 화면 */}
          {activeTab === 'scholar' && (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
               <div className="text-6xl">🎓</div>
              <p>나에게 딱 맞는 장학금 큐레이션</p>
               <button className="bg-blue-500 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-blue-600">
                내 정보 인증하고 조회하기
              </button>
            </div>
          )}

        </main>

        {/* [하단 네비게이션] */}
        <nav className="h-[70px] bg-white border-t flex justify-around items-center flex-none pb-2 z-10">
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center w-full h-full ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <span className="text-2xl mb-1">🏠</span>
            <span className="text-[10px] font-medium">홈</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('team')}
            className={`flex flex-col items-center justify-center w-full h-full ${activeTab === 'team' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <span className="text-2xl mb-1">🔍</span>
            <span className="text-[10px] font-medium">팀찾기</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center justify-center w-full h-full ${activeTab === 'chat' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <span className="text-2xl mb-1">💬</span>
            <span className="text-[10px] font-medium">채팅</span>
          </button>

          <button 
            onClick={() => setActiveTab('scholar')}
            className={`flex flex-col items-center justify-center w-full h-full ${activeTab === 'scholar' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <span className="text-2xl mb-1">🎓</span>
            <span className="text-[10px] font-medium">장학금</span>
          </button>

          <button className={`flex flex-col items-center justify-center w-full h-full text-gray-400`}>
            <span className="text-2xl mb-1">👤</span>
            <span className="text-[10px] font-medium">MY</span>
          </button>
        </nav>

      </div>
    </div>
  );
}

export default App;