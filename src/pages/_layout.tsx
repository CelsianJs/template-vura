import type { VNodeChild } from 'what-framework';

// Wraps every page in this folder.
export default function Layout({ children }: { children?: VNodeChild }) {
  return (
    <div class="site">
      <header>
        <a class="wordmark" href="/">vura.</a>
        <nav aria-label="Main">
          <a href="/hello">Say hello</a>
          <a href="https://vura.io/ladder/1-static/">Docs</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer>Built with Vura.</footer>
    </div>
  );
}
