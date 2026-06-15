import React, { useState, useMemo, useEffect } from "react";
import { 
  BookOpen, 
  Layers, 
  GraduationCap, 
  Search, 
  Volume2, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  BookMarked,
  Sparkles,
  Info,
  Calendar,
  Utensils,
  Dribbble,
  Smile,
  Navigation,
  Compass,
  FileText,
  Activity,
  Award,
  Maximize2
} from "lucide-react";
import { WORDS, CATEGORIES, WordItem } from "./words";

type Tab = "dictionary" | "themes" | "game";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("dictionary");
  
  // Search & Filtes for Dictionary
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPart, setSelectedPart] = useState<number | "all">("all");
  const [selectedCategory, setSelectedCategory] = useState<string | "all">("all");
  const [dictionaryPage, setDictionaryPage] = useState(1);
  const wordsPerPage = 25;

  // Selected Theme in Themes tab
  const [expandedTheme, setExpandedTheme] = useState<string | null>(CATEGORIES[0]);
  const [themeSearch, setThemeSearch] = useState("");

  // Game States
  const [gameSource, setGameSource] = useState<"all" | "theme" | "part">("all");
  const [gameTheme, setGameTheme] = useState<string>(CATEGORIES[0]);
  const [gamePart, setGamePart] = useState<number>(1);
  const [gameWords, setGameWords] = useState<WordItem[]>([]);
  const [gameLimit, setGameLimit] = useState<number>(30);
  const [currentGameIndex, setCurrentGameIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownWordsCount, setKnownWordsCount] = useState(0);
  const [skippedWordsCount, setSkippedWordsCount] = useState(0);
  const [scoreHistory, setScoreHistory] = useState<{ id: string; status: "correct" | "incorrect" }[]>([]);
  const [viewedTranslations, setViewedTranslations] = useState<string[]>([]); // word ids that user flipped
  const [stats, setStats] = useState({
    totalStudied: 0,
    currentStreak: 0,
    maxStreak: 0
  });

  // Font sizing auto-scaling utilities to prevent out of bounds text layout
  const getFontSizeClass = (text: string = "") => {
    const len = text.length;
    if (len < 10) return "text-4xl sm:text-5xl md:text-6xl font-extrabold";
    if (len < 20) return "text-3xl sm:text-4xl md:text-5xl font-extrabold";
    if (len < 35) return "text-2xl sm:text-3xl md:text-4xl font-bold";
    return "text-xl sm:text-2xl md:text-3xl font-bold";
  };

  const getArmenianFontSizeClass = (text: string = "") => {
    const len = text.length;
    if (len < 12) return "text-3xl sm:text-4xl md:text-5xl font-extrabold";
    if (len < 25) return "text-2xl sm:text-3xl md:text-4xl font-bold";
    return "text-xl sm:text-2xl md:text-3xl font-semibold";
  };

  // Load stats from localStorage
  useEffect(() => {
    const savedStats = localStorage.getItem("arm_esp_stats");
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (e) {
        console.error("Failed to parse saved stats:", e);
      }
    }
  }, []);

  // Filtered words for Dictionary
  const filteredWords = useMemo(() => {
    return WORDS.filter((word) => {
      const matchSearch =
        word.arm.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.esp.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPart = selectedPart === "all" || word.part === selectedPart;
      const matchCategory = selectedCategory === "all" || word.category === selectedCategory;
      return matchSearch && matchPart && matchCategory;
    });
  }, [searchQuery, selectedPart, selectedCategory]);

  // Reset page when filter changes
  useEffect(() => {
    setDictionaryPage(1);
  }, [searchQuery, selectedPart, selectedCategory]);

  // Total pages
  const totalPages = Math.ceil(filteredWords.length / wordsPerPage) || 1;
  const paginatedWords = useMemo(() => {
    const startObj = (dictionaryPage - 1) * wordsPerPage;
    return filteredWords.slice(startObj, startObj + wordsPerPage);
  }, [filteredWords, dictionaryPage]);

  // Initialize Game words
  const initGame = () => {
    let pool: WordItem[] = [];
    if (gameSource === "all") {
      pool = [...WORDS];
    } else if (gameSource === "theme") {
      pool = WORDS.filter((w) => w.category === gameTheme);
    } else if (gameSource === "part") {
      pool = WORDS.filter((w) => w.part === gamePart);
    }

    if (pool.length === 0) {
      pool = [...WORDS];
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setGameWords(shuffled.slice(0, gameLimit)); // limit to selected word count
    setCurrentGameIndex(0);
    setIsFlipped(false);
    setKnownWordsCount(0);
    setSkippedWordsCount(0);
    setScoreHistory([]);
    setViewedTranslations([]);
  };

  // Run game initialization when game filters change or when switching to game tab
  useEffect(() => {
    if (activeTab === "game") {
      initGame();
    }
  }, [activeTab, gameSource, gameTheme, gamePart, gameLimit]);

  const handleNextCard = () => {
    if (currentGameIndex < gameWords.length - 1) {
      setCurrentGameIndex((prev) => prev + 1);
      setIsFlipped(false);
    } else {
      // Finished game session! Update streak and study counts
      const earnedStats = {
        totalStudied: stats.totalStudied + gameWords.length,
        currentStreak: stats.currentStreak + 1,
        maxStreak: Math.max(stats.maxStreak, stats.currentStreak + 1)
      };
      setStats(earnedStats);
      localStorage.setItem("arm_esp_stats", JSON.stringify(earnedStats));
      alert(`🎉 Շնորհավորում ենք։ Դուք ավարտեցիք խաղի այս փուլը։ Գիտեիք՝ ${knownWordsCount} բառ, չգիտեիք՝ ${skippedWordsCount} բառ։`);
      initGame();
    }
  };

  const handleWordStatus = (status: "correct" | "incorrect") => {
    const currentWord = gameWords[currentGameIndex];
    if (!currentWord) return;

    if (status === "correct") {
      setKnownWordsCount((prev) => prev + 1);
    } else {
      setSkippedWordsCount((prev) => prev + 1);
    }

    setScoreHistory((prev) => [...prev, { id: currentWord.id, status }]);
    handleNextCard();
  };

  // Text-to-speech for Spanish word pronunciation
  const speakSpanish = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); // prevent flipping the card when clicking speak
    
    // Clean Spanish string from any qualifiers
    const targetText = text.split("/")[0].split("+")[0].trim();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(targetText);
      utterance.lang = "es-ES";
      utterance.rate = 0.85; // slightly slower for better learning representation
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Ձայնային արտասանությունը չի աջակցվում այս բրաուզերում:");
    }
  };

  // Categories helper icons
  const getCategoryIcon = (category: string) => {
    if (category.includes("Բայեր")) return <Activity className="w-4 h-4 text-emerald-600" />;
    if (category.includes("Ուղղություններ")) return <Compass className="w-4 h-4 text-sky-600" />;
    if (category.includes("Առօրյա")) return <Layers className="w-4 h-4 text-amber-600" />;
    if (category.includes("Ժամանակ")) return <Calendar className="w-4 h-4 text-indigo-600" />;
    if (category.includes("Ողջույններ")) return <Smile className="w-4 h-4 text-pink-600" />;
    if (category.includes("Մարդիկ")) return <Smile className="w-4 h-4 text-violet-600" />;
    if (category.includes("Սնունդ")) return <Utensils className="w-4 h-4 text-red-600" />;
    if (category.includes("Ածականներ")) return <Sparkles className="w-4 h-4 text-teal-600" />;
    if (category.includes("Թվեր")) return <FileText className="w-4 h-4 text-orange-600" />;
    if (category.includes("Քերականություն")) return <BookMarked className="w-4 h-4 text-purple-600" />;
    if (category.includes("Սպորտ")) return <Dribbble className="w-4 h-4 text-green-600" />;
    return <BookOpen className="w-4 h-4 text-gray-600" />;
  };

  // Grouped words for the Themes Tab
  const wordsByTheme = useMemo(() => {
    const map: Record<string, WordItem[]> = {};
    CATEGORIES.forEach((cat) => {
      map[cat] = [];
    });

    WORDS.forEach((word) => {
      if (map[word.category]) {
        map[word.category].push(word);
      } else {
        map[word.category] = [word];
      }
    });

    return map;
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col font-sans selection:bg-white/20 selection:text-white">
      
      {/* Upper Navigation / Decorative Banner */}
      <header className="sticky top-0 z-40 bg-white/10 backdrop-blur-md border-b border-white/15 shadow-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Headline */}
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md border border-white/20">
              ES
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-sans font-bold text-lg md:text-xl text-white leading-tight">
                  Իսպաներեն-Հայերեն Բառարան
                </h1>
                <span className="bg-white/20 text-white text-[10px] uppercase font-bold px-1.5 py-0.5 rounded tracking-wider border border-white/30 shadow-sm">
                  A1-B2
                </span>
              </div>
              <p className="text-xs text-white/70 font-medium">Interactive Vocabulary & Flashcard Game</p>
            </div>
          </div>

          {/* User Score Stats Counter */}
          <div className="hidden sm:flex items-center space-x-4 bg-white/10 border border-white/15 rounded-xl p-2 px-3">
            <div className="text-center border-r border-white/15 pr-3">
              <span className="block text-[10px] text-white/60 font-semibold uppercase tracking-wider">Ընդհանուր բառեր</span>
              <span className="font-mono text-sm font-bold text-white">{WORDS.length}</span>
            </div>
            <div className="text-center pr-1 flex items-center space-x-2">
              <Award className="w-4 h-4 text-yellow-300 glow-subtle" />
              <div>
                <span className="block text-[10px] text-white/60 font-semibold uppercase tracking-wider">Օրերի շարք (Streak)</span>
                <span className="font-mono text-sm font-bold text-white">{stats.currentStreak} օր</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row gap-6">

        {/* Sidebar Nav Option Control for Desktop & Mobile Toggle */}
        <div className="w-full md:w-64 shrink-0 flex flex-col gap-3 md:sticky md:top-24 h-fit">
          
          <div className="glass-card rounded-2xl p-3 flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-visible">
            
            <button
              id="tab-dictionary-btn"
              onClick={() => setActiveTab("dictionary")}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 whitespace-nowrap grow md:grow-0 text-left ${
                activeTab === "dictionary"
                  ? "bg-white/20 border border-white/30 text-white shadow font-semibold"
                  : "text-white/70 hover:bg-white/10 hover:text-white font-medium"
              }`}
            >
              <BookOpen className="w-5 h-5 shrink-0" />
              <div className="flex flex-col text-left">
                <span className="text-sm md:text-base font-semibold">Բառարան</span>
                <span className={`text-[11px] hidden md:inline opacity-70 ${activeTab === 'dictionary' ? 'text-indigo-200 font-medium' : 'text-white/40'}`}>
                  Կարդալ և Փնտրել բառերը
                </span>
              </div>
            </button>

            <button
              id="tab-themes-btn"
              onClick={() => setActiveTab("themes")}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 whitespace-nowrap grow md:grow-0 text-left ${
                activeTab === "themes"
                  ? "bg-white/20 border border-white/30 text-white shadow font-semibold"
                  : "text-white/70 hover:bg-white/10 hover:text-white font-medium"
              }`}
            >
              <Layers className="w-5 h-5 shrink-0" />
              <div className="flex flex-col text-left">
                <span className="text-sm md:text-base font-semibold">Ըստ Թեմաների</span>
                <span className={`text-[11px] hidden md:inline opacity-70 ${activeTab === 'themes' ? 'text-indigo-200 font-medium' : 'text-white/40'}`}>
                  Դասավորված ըստ թեմայի
                </span>
              </div>
            </button>

            <button
              id="tab-game-btn"
              onClick={() => setActiveTab("game")}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 whitespace-nowrap grow md:grow-0 text-left ${
                activeTab === "game"
                  ? "bg-emerald-500/30 border border-emerald-400/40 text-emerald-100 shadow-md shadow-black/10 font-bold"
                  : "text-emerald-300 hover:bg-emerald-500/15 font-medium bg-emerald-500/5"
              }`}
            >
              <GraduationCap className="w-5 h-5 shrink-0 text-current" />
              <div className="flex flex-col text-left">
                <span className="text-sm md:text-base font-bold">Ինտերակտիվ Խաղ</span>
                <span className="text-[11px] hidden md:inline opacity-80">Սովորել քարտերով</span>
              </div>
            </button>
            
          </div>

          {/* Mini info Widget in Sidebar */}
          <div className="hidden md:block glass-card rounded-2xl p-4 text-sm text-white/80 space-y-2.5">
            <div className="flex items-start space-x-1.5 font-bold text-white mb-1.5 text-base">
              <Info className="w-5 h-5 text-white/70 shrink-0" />
              <span>Ինչպե՞ս սովորել</span>
            </div>
            <p className="leading-relaxed">
              Բառարանը պարունակում է իսպաներենի բոլոր 1260+ բառային միավորները՝ բաժանված 17 դասընթացային մասերի և 12 հիմնական թեմաների։
            </p>
            <p className="leading-relaxed">
              Օգտագործեք <b>Խաղ</b> բաժինը՝ արտասանությունը լսելու և ինքնաստուգում իրականացնելու համար:
            </p>
          </div>
        </div>

        {/* Tab Content Stage */}
        <div className="flex-grow min-w-0 glass-container rounded-2xl p-4 md:p-6">
          
          {/* =======================================================
              1. TAB: DICTIONARY
              ======================================================= */}
          {activeTab === "dictionary" && (
            <div className="space-y-6">
              
              {/* Header inside Dictionary */}
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/10 gap-4">
                <div>
                  <h2 className="text-xl font-bold font-sans text-white">
                    Համապարփակ Բառային Բառարան
                  </h2>
                  <p className="text-xs text-white/60 font-medium">
                    Գտեք բառեր հայերենով կամ իսպաներենով և ֆիլտրեք ըստ դասերի
                  </p>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-lg p-1.5 self-start shrink-0 text-white font-mono text-xs font-semibold">
                  Գտնվել է {filteredWords.length} բառ
                </div>
              </div>

              {/* Filtering & Search Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                
                {/* Search query input */}
                <div className="sm:col-span-6 relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
                  <input
                    id="search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Փնտրել բառեր... (ej: 'hola', 'հաց')"
                    className="w-full pl-10 pr-4 py-2.5 glass-input text-white placeholder-white/40 rounded-xl focus:outline-none text-base transition-all"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")} 
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-xs font-medium bg-white/20 hover:bg-white/30 px-1.5 py-0.5 rounded transition"
                    >
                      Ջնջել
                    </button>
                  )}
                </div>

                {/* Part Filter */}
                <div className="sm:col-span-3">
                  <select
                    id="part-select"
                    value={selectedPart}
                    onChange={(e) => setSelectedPart(e.target.value === "all" ? "all" : Number(e.target.value))}
                    className="w-full px-3 py-2.5 glass-input bg-slate-900/60 border border-white/15 focus:border-white/30 text-sm sm:text-base font-semibold text-white rounded-xl focus:outline-none"
                  >
                    <option value="all" className="bg-slate-900 text-white">Բոլոր Մասերը (1-17)</option>
                    {Array.from({ length: 17 }, (_, i) => i + 1).map((partNum) => (
                      <option key={partNum} value={partNum} className="bg-slate-900 text-white">
                        Մաս {partNum}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Theme Filter */}
                <div className="sm:col-span-3">
                  <select
                    id="theme-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2.5 glass-input bg-slate-900/60 border border-white/15 focus:border-white/30 text-sm sm:text-base font-semibold text-white rounded-xl focus:outline-none"
                  >
                    <option value="all" className="bg-slate-900 text-white">Բոլոր Թեմաները</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-slate-900 text-white">
                        {cat.split(" (")[0]}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Words Result Table / Grid */}
              <div className="glass-card rounded-2xl overflow-hidden shadow-xl border border-white/10">
                
                {paginatedWords.length === 0 ? (
                  <div className="p-12 text-center text-white/50 space-y-3">
                    <BookOpen className="w-12 h-12 mx-auto text-white/30 stroke-1" />
                    <div>
                      <p className="font-semibold text-white/80">Ոչինչ չի գտնվել</p>
                      <p className="text-xs text-white/40">Փորձեք փոխել որոնման բառերը կամ ֆիլտրերը</p>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-white/10 font-sans">
                    
                    {/* Header Row */}
                    <div className="hidden lg:grid grid-cols-12 bg-white/10 p-3 h-12 px-4 text-xs font-bold text-white/70 uppercase tracking-widest font-mono items-center">
                      <div className="col-span-4">Իսպաներեն</div>
                      <div className="col-span-5">Հայերեն Թարգմանություն</div>
                      <div className="col-span-3 text-right">Թեմա / Դաս</div>
                    </div>

                    {/* Data Rows */}
                    {paginatedWords.map((word) => (
                      <div 
                        key={word.id} 
                        className="flex flex-col lg:grid lg:grid-cols-12 p-4 lg:p-3 lg:px-4 text-sm lg:text-base lg:items-center hover:bg-white/5 transition-colors duration-150 group gap-3.5 lg:gap-0"
                      >
                        {/* Spanish Word with Pronounce Icon */}
                        <div className="col-span-12 lg:col-span-4 flex items-center space-x-3.5">
                          <button
                            onClick={(e) => speakSpanish(word.esp, e)}
                            title="Լսել արտասանությունը"
                            className="bg-white/10 border border-white/15 text-white hover:bg-white/20 rounded-xl p-2 hover:border-white/30 transition-all shrink-0 shadow-sm"
                          >
                            <Volume2 className="w-4 h-4 text-emerald-300" />
                          </button>
                          <span className="font-sans font-extrabold text-white text-base md:text-lg tracking-tight leading-snug break-words">
                            {word.esp}
                          </span>
                        </div>

                        {/* Armenian Translation */}
                        <div className="col-span-12 lg:col-span-5 font-semibold text-white/95 text-base leading-relaxed pr-2 break-words">
                          {word.arm}
                        </div>

                        {/* Category tag & Part Badge */}
                        <div className="col-span-12 lg:col-span-3 flex flex-wrap lg:flex-nowrap items-center lg:justify-end gap-1.5 mt-1 lg:mt-0">
                          <span className="inline-flex items-center space-x-1.5 text-xs font-medium text-white/80 bg-white/10 border border-white/10 px-2.5 py-1 rounded-full">
                            <span className="opacity-95">{getCategoryIcon(word.category)}</span>
                            <span>{word.category.split(" (")[0]}</span>
                          </span>
                          <span className="bg-amber-400/25 border border-amber-400/30 text-amber-200 text-xs font-mono font-bold px-2 py-1 rounded whitespace-nowrap">
                            Մաս {word.part}
                          </span>
                        </div>

                      </div>
                    ))}

                  </div>
                )}

              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <p className="text-xs text-white/60 font-medium">
                    Ցուցադրված է էջ <span className="font-semibold text-white">{dictionaryPage}</span>-ը՝ <span className="font-semibold text-white">{totalPages}</span>-ից
                  </p>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => setDictionaryPage((p) => Math.max(1, p - 1))}
                      disabled={dictionaryPage === 1}
                      className="p-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed text-white transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pNum = dictionaryPage;
                      if (dictionaryPage < 3) pNum = i + 1;
                      else if (dictionaryPage > totalPages - 2) pNum = totalPages - 4 + i;
                      else pNum = dictionaryPage - 2 + i;

                      if (pNum < 1 || pNum > totalPages) return null;

                      return (
                        <button
                          key={pNum}
                          onClick={() => setDictionaryPage(pNum)}
                          className={`w-9 h-9 rounded-xl text-xs font-bold leading-normal transition-all duration-200 ${
                            dictionaryPage === pNum
                              ? "bg-white/20 border border-white/45 text-white shadow font-extrabold"
                              : "border border-white/15 bg-white/5 hover:bg-white/15 text-white/80"
                          }`}
                        >
                          {pNum}
                        </button>
                      );
                    })}
                    <button
                      onClick={() => setDictionaryPage((p) => Math.min(totalPages, p + 1))}
                      disabled={dictionaryPage === totalPages}
                      className="p-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed text-white transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}


          {/* =======================================================
              2. TAB: GROUPED THEMES
              ======================================================= */}
          {activeTab === "themes" && (
            <div className="space-y-6">
              
              <div className="pb-4 border-b border-white/10">
                <h2 className="text-xl font-bold font-sans text-white">
                  Բառերի Բաշխումը Ըստ Թեմատիկ Խմբերի
                </h2>
                <p className="text-xs text-white/60 font-medium">
                  Բոլոր բառերը դասակարգված են ըստ հիմնական կատեգորիաների՝ հեշտ յուրացման համար
                </p>
              </div>

              {/* Theme filtering box */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
                <input
                  id="theme-search-input"
                  type="text"
                  value={themeSearch}
                  onChange={(e) => setThemeSearch(e.target.value)}
                  placeholder="Փնտրել բառերն այս բաժնում... (ej: 'carne')"
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/15 text-white placeholder-white/40 rounded-xl focus:outline-none focus:border-white/30 text-sm transition-all"
                />
              </div>

              {/* Categories Accordions / Blocks List */}
              <div className="space-y-3">
                {CATEGORIES.map((category) => {
                  const items = wordsByTheme[category] || [];
                  const matchingItems = items.filter(
                    (item) =>
                      item.arm.toLowerCase().includes(themeSearch.toLowerCase()) ||
                      item.esp.toLowerCase().includes(themeSearch.toLowerCase())
                  );

                  if (themeSearch && matchingItems.length === 0) return null;

                  const isExpanded = expandedTheme === category;

                  return (
                    <div 
                      key={category} 
                      className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-md shadow-lg transition hover:bg-white/10 hover:border-white/20"
                    >
                      {/* Accordion Trigger Header */}
                      <button
                        onClick={() => setExpandedTheme(isExpanded ? null : category)}
                        className={`w-full p-4 flex items-center justify-between text-left transition-all duration-150 ${
                          isExpanded ? "bg-white/10" : "bg-transparent"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
                            <span className="opacity-90">{getCategoryIcon(category)}</span>
                          </div>
                          <div>
                            <span className="block font-bold text-white text-sm">
                              {category}
                            </span>
                            <span className="block text-xs text-white/60 font-mono">
                              {matchingItems.length} բառ {themeSearch && `(ընտրված որոնմամբ)`}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-[10px] font-bold text-white/90 font-mono bg-white/15 px-2 py-0.5 rounded">
                            {Math.round((matchingItems.length / WORDS.length) * 100)}%
                          </span>
                          {isExpanded ? (
                            <ChevronRight className="w-5 h-5 text-white/80 rotate-90 transition-transform" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-white/40 transition-transform" />
                          )}
                        </div>
                      </button>

                      {/* Expanded Section Panel */}
                      {isExpanded && (
                        <div className="p-4 bg-slate-950/25 border-t border-white/10 max-h-[450px] overflow-y-auto divide-y divide-white/10">
                          
                          {matchingItems.map((word) => (
                            <div 
                              key={word.id} 
                              className="py-2.5 flex items-center justify-between text-sm hover:bg-white/10 px-2 rounded-lg transition"
                            >
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={(e) => speakSpanish(word.esp, e)}
                                  className="bg-white/15 text-white border border-white/10 p-1 rounded hover:bg-white/25 hover:text-white transition-all"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                                <span className="font-bold text-white tracking-tight">
                                  {word.esp}
                                </span>
                              </div>
                              <div className="text-right text-white/80 font-medium pl-4">
                                {word.arm}
                              </div>
                            </div>
                          ))}

                        </div>
                      )}

                    </div>
                  );
                })}
              </div>

            </div>
          )}


          {/* =======================================================
              3. TAB: INTERACTIVE FLASHCARD GAME
              ======================================================= */}
          {activeTab === "game" && (
            <div className="space-y-6">
              
              {/* Game Mode Intro Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-white/10 gap-4">
                <div>
                  <h2 className="text-xl font-bold font-sans text-white flex items-center space-x-2">
                    <GraduationCap className="w-6 h-6 text-emerald-400" />
                    <span>Ինտերակտիվ Ինքնաստուգում</span>
                  </h2>
                  <p className="text-xs text-white/60 font-medium">
                    Քարտը բացվում է իսպաներենով, սեղմեք քարտի վրա՝ հայերեն թարգմանությունը տեսնելու համար
                  </p>
                </div>
                
                {/* Reset Progress statistics in Game */}
                <button
                  onClick={initGame}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-white/10 border border-white/10 text-white hover:bg-white/20 text-xs font-bold rounded-lg transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Սկսել նորից</span>
                </button>
              </div>

              {/* Game source configuration selectors */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-end">
                
                <div className="space-y-1.5 grow w-full">
                  <label className="block text-xs font-bold text-white/60 uppercase tracking-wider font-mono">
                    Բառապաշարի Աղբյուրը
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setGameSource("all")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                        gameSource === "all"
                          ? "bg-white/20 border-white/30 text-white"
                          : "bg-white/5 border-white/10 text-white/80 hover:bg-white/15"
                      }`}
                    >
                      Բոլորը ({WORDS.length})
                    </button>
                    <button
                      onClick={() => setGameSource("theme")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                        gameSource === "theme"
                          ? "bg-white/20 border-white/30 text-white"
                          : "bg-white/5 border-white/10 text-white/80 hover:bg-white/15"
                      }`}
                    >
                      Ըստ Թեմայի
                    </button>
                    <button
                      onClick={() => setGameSource("part")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                        gameSource === "part"
                          ? "bg-white/20 border-white/30 text-white"
                          : "bg-white/5 border-white/10 text-white/80 hover:bg-white/15"
                      }`}
                    >
                      Ըստ դասընթացի Մասի
                    </button>
                  </div>
                </div>

                {/* Sub Option selection according to Game Source */}
                {gameSource === "theme" && (
                  <div className="space-y-1.5 shrink-0 w-full sm:w-64">
                    <label className="block text-xs font-bold text-white/60 uppercase tracking-wider font-mono">
                      Ընտրեք Թեման
                    </label>
                    <select
                      value={gameTheme}
                      onChange={(e) => setGameTheme(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-white/15 rounded-lg text-xs font-bold text-white focus:outline-none focus:border-white/30"
                    >
                      {CATEGORIES.map((cat2) => (
                        <option key={cat2} value={cat2} className="bg-slate-900 text-white">
                          {cat2.split(" (")[0]}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {gameSource === "part" && (
                  <div className="space-y-1.5 shrink-0 w-full sm:w-48">
                    <label className="block text-xs font-bold text-white/60 uppercase tracking-wider font-mono">
                      Ընտրեք Մասը
                    </label>
                    <select
                      value={gamePart}
                      onChange={(e) => setGamePart(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-white/15 rounded-lg text-xs font-bold text-white focus:outline-none focus:border-white/30"
                    >
                      {Array.from({ length: 17 }, (_, i) => i + 1).map((partNum2) => (
                        <option key={partNum2} value={partNum2} className="bg-slate-900 text-white">
                          Մաս {partNum2}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Word Count / Limit Selector */}
                <div className="space-y-1.5 shrink-0 w-full sm:w-48">
                  <label className="block text-xs font-bold text-white/60 uppercase tracking-wider font-mono">
                    Քարտերի Քանակը
                  </label>
                  <select
                    value={gameLimit}
                    onChange={(e) => {
                      setGameLimit(Number(e.target.value));
                    }}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-white/15 rounded-lg text-xs font-bold text-white focus:outline-none focus:border-white/30"
                  >
                    <option value={10} className="bg-slate-900 text-white">10 քարտ</option>
                    <option value={20} className="bg-slate-900 text-white">20 քարտ</option>
                    <option value={30} className="bg-slate-900 text-white">30 քարտ (Լռելյայն)</option>
                    <option value={50} className="bg-slate-900 text-white">50 քարտ</option>
                    <option value={100} className="bg-slate-900 text-white">100 քարտ</option>
                  </select>
                </div>

              </div>

              {/* Progress counter */}
              {gameWords.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-white/70 font-mono">
                    <span>ՔԱՐՏ {currentGameIndex + 1} / {gameWords.length}</span>
                    <span>Ճիշտ՝ {knownWordsCount} | Սխալ/Անցած՝ {skippedWordsCount}</span>
                  </div>
                  {/* Progress Line */}
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-emerald-400 to-teal-400 h-full transition-all duration-300"
                      style={{ width: `${((currentGameIndex + 1) / gameWords.length) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Flashcard Component view */}
              {gameWords.length === 0 ? (
                <div className="p-12 text-center text-white/50">
                  Ոչ մի բառ հասանելի չէ ընտրված աղբյուրում:
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  
                  {/* Interactive card container */}
                  <div 
                    onClick={() => {
                      setIsFlipped(!isFlipped);
                      const currentW = gameWords[currentGameIndex];
                      if (currentW && !viewedTranslations.includes(currentW.id)) {
                        setViewedTranslations((prev) => [...prev, currentW.id]);
                      }
                    }}
                    className="w-full max-w-xl h-80 sm:h-96 cursor-pointer relative group perspective mb-8"
                  >
                    {/* Inner wrapper for 3D flip effect */}
                    <div 
                      className={`w-full h-full rounded-3xl border transition-all duration-500 transform-style-3d relative ${
                        isFlipped 
                          ? "rotate-y-180 border-white/30 shadow-2xl bg-white/20" 
                          : "border-white/15 shadow-xl bg-white/10"
                      }`}
                    >
                      
                      {/* FRONT FACE (Spanish) */}
                      <div className="absolute inset-0 w-full h-full flex flex-col justify-between p-6 backface-hidden">
                        
                        {/* Word tags */}
                        <div className="flex justify-between items-center">
                          <span className="flex items-center space-x-1.5 text-xs text-white/60 font-semibold uppercase font-mono tracking-wider">
                            <span>ԻՍՊԱՆԵՐԵՆ</span>
                          </span>
                          <span className="text-[10px] bg-white/15 border border-white/10 text-white/80 font-mono font-bold px-2 py-0.5 rounded">
                            Մաս {gameWords[currentGameIndex]?.part}
                          </span>
                        </div>
 
                        {/* Centered Spanish expression */}
                        <div className="text-center space-y-4 px-4 my-auto">
                          <h3 className={`${getFontSizeClass(gameWords[currentGameIndex]?.esp || "")} font-sans text-white tracking-tight leading-snug select-none break-words`}>
                            {gameWords[currentGameIndex]?.esp}
                          </h3>
                          
                          {/* Speak audio control */}
                          <button
                            onClick={(e) => speakSpanish(gameWords[currentGameIndex]?.esp, e)}
                            className="inline-flex items-center justify-center space-x-2 bg-white/15 hover:bg-white/25 text-white border border-white/15 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                          >
                            <Volume2 className="w-4 h-4 text-emerald-300" />
                            <span>Արտասանություն</span>
                          </button>
                        </div>
 
                        {/* Instructions at card footer */}
                        <div className="text-center font-mono text-xs text-white/40">
                          Սեղմեք քարտը՝ թարգմանությունը տեսնելու համար
                        </div>
 
                      </div>
 
                      {/* BACK FACE (Armenian Translation) */}
                      <div className="absolute inset-0 w-full h-full flex flex-col justify-between p-6 backface-hidden rotate-y-180">
                        
                        {/* Word category stamp */}
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-emerald-300 font-semibold uppercase tracking-wider font-mono">
                            ՀԱՅԵՐԵՆ ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ
                          </span>
                          <span className="text-[10px] bg-white/15 border border-white/10 text-white/80 font-mono font-bold px-2 py-0.5 rounded">
                            {gameWords[currentGameIndex]?.category.split(" (")[0]}
                          </span>
                        </div>
 
                        {/* Centered translation */}
                        <div className="text-center my-auto px-4">
                          <h4 className={`${getArmenianFontSizeClass(gameWords[currentGameIndex]?.arm || "")} text-white leading-relaxed break-words`}>
                            {gameWords[currentGameIndex]?.arm}
                          </h4>
                        </div>
 
                        {/* Indicator */}
                        <div className="text-center font-mono text-xs text-white/50 font-semibold uppercase">
                          Թարգմանությունը բացված է
                        </div>
 
                      </div>
 
                    </div>
                  </div>

                  {/* Rating Actions (Showed only when flipped, or show helper to flip if not flipped) */}
                  <div className="w-full max-w-xl text-center">
                    
                    {!isFlipped ? (
                      <button
                        onClick={() => {
                          setIsFlipped(true);
                          const currentW = gameWords[currentGameIndex];
                          if (currentW && !viewedTranslations.includes(currentW.id)) {
                            setViewedTranslations((prev) => [...prev, currentW.id]);
                          }
                        }}
                        className="w-full bg-white/20 border border-white/25 text-white hover:bg-white/30 p-4 rounded-2xl text-sm font-bold shadow-lg transition-all flex items-center justify-center space-x-2"
                      >
                        <Maximize2 className="w-4 h-4" />
                        <span>Բացել Թարգմանությունը</span>
                      </button>
                    ) : (
                      <div className="space-y-4">
                        <p className="text-xs font-semibold text-white/60 uppercase font-mono tracking-widest">
                          Ինչպե՞ս կգնահատեք Ձեր իմանալը
                        </p>
                        
                        <div className="grid grid-cols-2 gap-3">
                          
                          {/* INCORRECT / I DIDN'T KNOW IT BUTTON */}
                          <button
                            onClick={() => handleWordStatus("incorrect")}
                            className="bg-red-500/20 text-red-200 border border-red-500/30 hover:bg-red-500/40 hover:text-white p-4 rounded-2xl text-sm font-bold transition-all flex items-center justify-center space-x-2"
                          >
                            <XCircle className="w-5 h-5" />
                            <span>Չգիտեի</span>
                          </button>

                          {/* CORRECT / I KNEW IT BUTTON */}
                          <button
                            onClick={() => handleWordStatus("correct")}
                            className="bg-emerald-500/30 border border-emerald-400/30 text-emerald-100 hover:bg-emerald-500/50 p-4 rounded-2xl text-sm font-bold shadow transition-all flex items-center justify-center space-x-2"
                          >
                            <CheckCircle className="w-5 h-5" />
                            <span>Գիտեի</span>
                          </button>

                        </div>

                        {/* Skip word button */}
                        <button
                          onClick={handleNextCard}
                          className="text-xs text-white/60 font-semibold hover:text-white px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded transition-all"
                        >
                          Բաց թողնել այս քարտը
                        </button>
                      </div>
                    )}

                  </div>

                </div>
              )}

            </div>
          )}

        </div>

      </main>

      {/* Styled Footer */}
      <footer className="bg-white/5 text-white/50 border-t border-white/10 backdrop-blur-md py-8 px-4 sm:px-6 lg:px-8 mt-12 transition-all">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4 text-xs font-mono">
          <div className="space-y-1">
            <p className="text-white/80 font-sans font-bold">Հայ-Իսպաներեն Բառապաշարի Լաբորատորիա</p>
            <p>Բոլոր իրավունքները պաշտպանված են © {new Date().getFullYear()}</p>
          </div>
          <div className="flex space-x-4">
            <span>1260+ Համակցություններ</span>
            <span className="text-white/20">|</span>
            <span>Made with React & Tailwind</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
