import Image from "next/image";

// 4대 운동 강의 데이터 타입 정의
interface Exercise {
  id: string;
  name: string;
  englishName: string;
  description: string;
  keyPoints: string[];
  difficulty: "초급" | "중급" | "고급";
  color: string;
  icon: string;
}

// 4대 운동 강의 정보
const exercises: Exercise[] = [
  {
    id: "squat",
    name: "스쿼트",
    englishName: "Squat",
    description: "하체 근육 발달의 핵심 운동. 대퇴사두근, 둔근, 종아리 근육을 종합적으로 발달시킵니다.",
    keyPoints: [
      "발은 어깨 너비로 벌리고 발가락은 약간 바깥쪽",
      "허리를 곧게 펴고 가슴을 앞으로 내밀기",
      "무릎이 발가락을 넘지 않도록 주의",
      "대퇴가 지면과 평행이 될 때까지 내려가기",
      "발뒤꿈치로 지면을 밀어 올리기"
    ],
    difficulty: "초급",
    color: "from-blue-500 to-cyan-500",
    icon: "🏋️"
  },
  {
    id: "ohp",
    name: "오버헤드 프레스",
    englishName: "Overhead Press (OHP)",
    description: "어깨와 상체 근육을 발달시키는 대표적인 상체 운동. 전면 삼각근과 삼두근을 주로 사용합니다.",
    keyPoints: [
      "발은 어깨 너비로 벌리고 무릎은 살짝 굽히기",
      "손목은 곧게 유지하고 바벨을 어깨 위에 위치",
      "복근과 둔근에 힘을 주어 코어 안정화",
      "바벨을 머리 위로 밀어올리며 호흡 내쉬기",
      "팔꿈치가 완전히 펴질 때까지 올리기"
    ],
    difficulty: "중급",
    color: "from-purple-500 to-pink-500",
    icon: "💪"
  },
  {
    id: "bench",
    name: "벤치프레스",
    englishName: "Bench Press",
    description: "가장 인기 있는 상체 운동. 대흉근, 전면 삼각근, 삼두근을 동시에 발달시킵니다.",
    keyPoints: [
      "등을 벤치에 완전히 밀착시키기",
      "발은 지면에 단단히 고정",
      "어깨뼈를 모으고 가슴을 펴기",
      "바벨을 가슴 중앙으로 천천히 내리기",
      "가슴에 살짝 터치 후 강하게 밀어올리기"
    ],
    difficulty: "중급",
    color: "from-red-500 to-orange-500",
    icon: "🔥"
  },
  {
    id: "deadlift",
    name: "데드리프트",
    englishName: "Deadlift",
    description: "전신 근육을 사용하는 최고의 복합 운동. 등, 하체, 코어를 종합적으로 발달시킵니다.",
    keyPoints: [
      "발은 골반 너비로 벌리고 발가락은 앞을 향하게",
      "허리를 곧게 펴고 가슴을 앞으로 내밀기",
      "바벨을 다리 바로 옆에 위치시키기",
      "엉덩이를 뒤로 빼며 무릎을 굽히기",
      "발뒤꿈치로 지면을 밀며 일어서기"
    ],
    difficulty: "고급",
    color: "from-green-500 to-emerald-500",
    icon: "⚡"
  }
];

// 난이도별 색상 매핑
const difficultyColors = {
  초급: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  중급: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  고급: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
};

// 운동 카드 컴포넌트
function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 shadow-lg hover:shadow-2xl transition-all duration-300 border border-zinc-200 dark:border-zinc-800">
      {/* 그라데이션 헤더 */}
      <div className={`h-32 bg-gradient-to-br ${exercise.color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
        <div className="absolute bottom-4 left-6 right-6">
          <div className="flex items-center justify-between">
            <span className="text-5xl">{exercise.icon}</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${difficultyColors[exercise.difficulty]}`}>
              {exercise.difficulty}
            </span>
          </div>
        </div>
      </div>

      {/* 카드 내용 */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-1">
          {exercise.name}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4 font-medium">
          {exercise.englishName}
        </p>
        
        <p className="text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
          {exercise.description}
        </p>

        {/* 핵심 포인트 */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-wide">
            핵심 포인트
          </h4>
          <ul className="space-y-2">
            {exercise.keyPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-600 flex items-center justify-center text-xs font-bold text-zinc-700 dark:text-zinc-300 mt-0.5">
                  {index + 1}
                </span>
                <span className="flex-1 leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 버튼 */}
        <button className={`mt-6 w-full py-3 rounded-xl bg-gradient-to-r ${exercise.color} text-white font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200`}>
          강의 보기
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-50 dark:from-black dark:via-zinc-950 dark:to-black">
      {/* 헤더 섹션 */}
      <header className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              핑구스웩의 4대 운동
            </h1>
            <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              올바른 자세와 기술로 근력과 체형을 개선하세요
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800">스쿼트</span>
              <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800">OHP</span>
              <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800">벤치프레스</span>
              <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800">데드리프트</span>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* 운동 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {exercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>

        {/* 하단 정보 섹션 */}
        <div className="mt-16 text-center">
          <div className="inline-block p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
              체계적인 운동 프로그램
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-xl">
              핑구스웩과 함께 올바른 자세와 기술을 배우고, 안전하고 효과적인 운동을 시작하세요.
            </p>
          </div>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="mt-20 border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p>© 2024 핑구스웩. 모든 권리 보유.</p>
        </div>
      </footer>
    </div>
  );
}
