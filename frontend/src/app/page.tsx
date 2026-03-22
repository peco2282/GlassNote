"use client";
import {useEffect, useState} from "react";

interface ScorePost {
  song_name: string;
  constant: number;
  score: number;
}

interface Response {
  status: "success" | "failure"
  received: string;
}

export default function Home() {
  // 1. 状態管理（フォームの入力値を保持）
  const [song, setSong] = useState("");
  const [constant, setConstant] = useState(10.0);
  const [score, setScore] = useState(10000000);
  const [potential, setPotential] = useState(0);

  // 2. ポテンシャル計算（入力が変わるたびに自動計算）
  useEffect(() => {
    let p = 0;
    if (score >= 10000000) {
      p = constant + 2.0;
    } else if (score >= 9800000) {
      p = constant + 1.0 + (score - 9800000) / 200000;
    } else {
      p = constant + (score - 9500000) / 300000;
    }
    setPotential(Math.max(0, p));
  }, [constant, score]);

  // 3. サーバーへの保存処理
  const saveScore = async () => {
    try {
      const body: ScorePost = {
        song_name: song || "Untitled",
        constant: Number(constant),
        score: Number(score),
      }
      const response = await fetch("http://localhost:8080/api/scores", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body),
      });
      const data: Response = await response.json();
      alert(`保存完了: ${data.received}`);
    } catch (error) {
      console.error("Save failed:", error);
      alert("サーバーに接続できません。");
    }
  };

  return (
          <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 flex flex-col items-center font-sans">
            <div className="w-full max-w-md mt-12">
              <h1 className="text-3xl font-bold mb-8 text-center tracking-tighter text-blue-400">
                Glass Note
              </h1>

              <div className="space-y-6 bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-2xl">
                {/* 曲名入力 */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Song
                    Name</label>
                  <input
                          type="text" value={song} onChange={(e) => setSong(e.target.value)}
                          className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                          placeholder="Track name..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* 定数入力 */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Constant</label>
                    <input
                            type="number" step="0.1" value={constant}
                            onChange={(e) => setConstant(Number(e.target.value))}
                            className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 outline-none"
                    />
                  </div>
                  {/* スコア入力 */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Score</label>
                    <input
                            type="number" value={score} onChange={(e) => setScore(Number(e.target.value))}
                            className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 outline-none"
                    />
                  </div>
                </div>

                {/* 計算結果表示 */}
                <div className="py-6 border-t border-zinc-800 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Potential</p>
                  <p className="text-6xl font-mono font-bold text-blue-500 mt-2 tracking-tighter">
                    {potential.toFixed(4)}
                  </p>
                </div>

                {/* 保存ボタン */}
                <button
                        onClick={saveScore}
                        className="w-full py-4 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-900/20"
                >
                  Save to History
                </button>
              </div>
            </div>
          </main>
  );
}