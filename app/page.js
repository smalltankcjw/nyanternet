"use client";
import { useEffect, useState } from "react";
import Cat from "./Cat";
import { create, act, tick, restore, key } from "./game.mjs";

export default function Home() {
  const [g, set] = useState(null);
  const [msg, say] = useState("");
  const [editing, edit] = useState(false);
  const [warning, warn] = useState(false);
  useEffect(() => {
    try {
      set(restore(localStorage.getItem(key), Date.now()));
    } catch {
      warn(true);
      set(create(Date.now()));
    }
    const id = setInterval(() => set((old) => tick(old, Date.now())), 10000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (g)
      try {
        localStorage.setItem(key, JSON.stringify(g));
      } catch {
        warn(true);
      }
  }, [g]);
  useEffect(() => {
    if (!msg) return;
    const id = setTimeout(() => say(""), 2300);
    return () => clearTimeout(id);
  }, [msg]);
  if (!g) return <main>고양이가 오는 중…</main>;
  const level = 1 + Math.floor(g.xp / 100);
  const [food, joy, energy] = g.stats;
  function care(i) {
    const current = tick(g, Date.now());
    const next = act(current, i);
    set(next);
    const response =
      next !== current
        ? ["냠냠, 맛있다냥!", "한 번 더 놀자냥!", "쿨쿨… Zzz", "골골골… ♥"][i]
        : i === 1 && current.stats[0] < 10
          ? "밥부터 먹고 싶어!"
          : i === 1 && current.stats[2] < 15
            ? "잠깐 쉬고 싶어!"
            : [
                "배가 빵빵해!",
                "지금도 신난다냥!",
                "잠이 안 와냥!",
                "행복하다냥 ♥",
              ][i];
    say({ i: next === current ? -1 : i, response });
  }
  return (
    <main>
      <header>
        <h1>
          <span>🐾</span> 냥터넷
        </h1>
        <strong>
          함께한 지 {1 + Math.max(0, Math.floor((g.time - g.born) / 86400000))}
          일
        </strong>
      </header>
      <section>
        <div className="profile">
          {editing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const name = e.currentTarget.elements.cat.value.trim();
                if (name) {
                  set({ ...g, name });
                  edit(false);
                }
              }}
            >
              <input
                name="cat"
                aria-label="고양이 이름"
                maxLength={8}
                required
                autoFocus
                defaultValue={g.name}
              />
              <button>저장</button>
              <button type="button" onClick={() => edit(false)}>
                취소
              </button>
            </form>
          ) : (
            <button
              className="name"
              onClick={() => edit(true)}
              aria-label={g.name + " 이름 변경"}
            >
              {g.name} ✎
            </button>
          )}
          <div className="xp">
            <b>Lv. {level}</b>
            <progress max="100" value={g.xp % 100} aria-label="경험치" />
            <small>{g.xp % 100}/100 XP</small>
          </div>
        </div>
        <div className="room">
          <div className="bubble" role="status">
            {msg.response ||
              (food < 25
                ? "배가 고파냥…"
                : energy < 25
                  ? "졸리다냥…"
                  : joy < 40
                    ? "같이 놀자!"
                    : "어서 와, 집사야!")}
          </div>
          <button
            className={"cat move" + msg.i}
            aria-label="쓰다듬기"
            onClick={() => care(3)}
          >
            <Cat sleep={msg.i === 2 || msg.i === 3} />
          </button>
        </div>
        <div className="controls">
          {["포만감", "행복도", "에너지"].map((s, i) => (
            <div className={"stat s" + i} key={s}>
              <label>
                {s}
                <b>{Math.ceil(g.stats[i])}</b>
              </label>
              <progress max="100" value={g.stats[i]} aria-label={s} />
              <button onClick={() => care(i)}>
                <span>{["🍚", "🧶", "🌙"][i]}</span>{" "}
                {["밥 주기", "놀아주기", "재우기"][i]}
              </button>
            </div>
          ))}
        </div>
      </section>
      <footer>
        {warning
          ? "저장할 수 없어요. 창을 닫으면 진행 상황이 사라질 수 있어요."
          : "고양이를 눌러 쓰다듬어 보세요!  ·  이 브라우저에 자동 저장"}
      </footer>
    </main>
  );
}
