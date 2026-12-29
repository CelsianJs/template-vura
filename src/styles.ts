// One stylesheet for every page. A page asks for it with `styles: [styles]`.
export const styles = `
:root {
  color-scheme: light;
  --ink: #101010;
  --muted: #4d5550;
  --line: #d4d4d4;
  --wash: #f2f7f4;
  --mint: #cdeedd;
  --green: #0a7a4a;
  color: var(--ink);
  background: #fff;
  font: 18px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-text-size-adjust: 100%;
}

* { box-sizing: border-box; }
body, h1, h2, p { margin: 0; }
a { color: inherit; text-decoration: none; }
a:hover { text-decoration: underline; text-underline-offset: .2em; }
code { font: .82em/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; overflow-wrap: anywhere; }
:focus-visible { outline: 3px solid var(--green); outline-offset: 3px; }

.site { max-width: 1240px; margin: 0 auto; padding: 0 clamp(24px, 4vw, 48px); }
header { display: flex; align-items: center; justify-content: space-between; padding: 22px 0; border-bottom: 1px solid var(--line); }
.wordmark { font-size: 28px; font-weight: 750; letter-spacing: -.04em; }
nav { display: flex; gap: 28px; }
nav a { padding: 10px 0; }
main { padding: clamp(48px, 7vw, 88px) 0; }
footer { padding-bottom: 32px; color: var(--muted); font-size: 16px; }

h1 { font-size: clamp(42px, 7.4vw, 92px); line-height: 1; letter-spacing: -.045em; font-weight: 750; text-wrap: balance; }
h2, label { font-size: 26px; line-height: 1.25; letter-spacing: -.025em; font-weight: 650; }
.lead { max-width: 40em; margin-top: 24px; color: var(--muted); font-size: clamp(18px, 1.7vw, 21px); }

/* One block for each file. The greener it is, the more of it runs on request. */
.panel { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; margin-top: clamp(36px, 5vw, 56px); border-radius: 14px; overflow: hidden; }
.block { display: flex; flex-direction: column; justify-content: space-between; gap: 24px; min-height: 320px; padding: clamp(24px, 3vw, 40px); background: var(--wash); }
.browser { background: var(--mint); }
.api { color: #fff; background: var(--green); }
.block strong, output { line-height: 1.05; letter-spacing: -.035em; font-weight: 700; overflow-wrap: anywhere; }
.block strong { font-size: clamp(34px, 3.6vw, 46px); }
output { font-size: clamp(34px, 4.6vw, 60px); }
a.block { justify-content: flex-start; gap: 14px; }
a.block code { margin-top: auto; padding-top: 14px; }
a.block:hover { text-decoration: none; }
a.block:hover strong { text-decoration: underline; text-decoration-thickness: .07em; text-underline-offset: .14em; }
a.block:focus-visible { outline-offset: -6px; }
a.api:focus-visible { outline-color: #fff; }

.field { display: flex; flex-wrap: wrap; gap: 12px; }
input, button { min-height: 54px; font: inherit; border-radius: 8px; }
input { flex: 1 1 200px; min-width: 0; padding: 0 16px; color: inherit; background: #fff; border: 1px solid #6f8578; }
button { padding: 0 24px; color: #fff; background: var(--green); border: 0; font-weight: 600; cursor: pointer; }
button:hover { background: #075c37; }

.next { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(24px, 5vw, 56px); margin-top: clamp(40px, 5vw, 56px); }
.next section { padding-top: 24px; border-top: 1px solid var(--line); }
.next p { margin-top: 6px; color: var(--muted); }
.next a { color: var(--green); }
.next code { color: var(--ink); }

#loading { display: none; }

@media (max-width: 720px) {
  .panel { grid-auto-flow: row; }
  .block { min-height: 210px; }
  .next { grid-template-columns: 1fr; }
}
`;
