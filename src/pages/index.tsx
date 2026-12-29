import { styles } from '../styles.js';

// "static": turned into HTML when you build. The browser gets no JavaScript.
export const page = { mode: 'static', title: 'Your Vura app', styles: [styles] };

export default function Home() {
  return (
    <>
      <h1>Build the whole app.</h1>
      <p class="lead">Pages and API routes live in one project. The name of a file is its address.</p>

      <div class="panel">
        <a class="block" href="/">
          <strong>/</strong>
          <p>This page. Plain HTML, made when you build.</p>
          <code>src/pages/index.tsx</code>
        </a>
        <a class="block browser" href="/hello">
          <strong>/hello</strong>
          <p>A page that runs in the browser and talks to your API.</p>
          <code>src/pages/hello.tsx</code>
        </a>
        <a class="block api" href="/api/hello">
          <strong>/api/hello</strong>
          <p>An API route. It runs when it is called.</p>
          <code>src/api/hello.ts</code>
        </a>
      </div>

      <div class="next">
        <section>
          <h2>Add a page</h2>
          <p>Make <code>src/pages/about.tsx</code> and open <code>/about</code>.</p>
        </section>
        <section>
          <h2><a href="https://vura.io/ladder/1-static/">Read the docs</a></h2>
          <p>Pages, data, server actions and tasks, step by step.</p>
        </section>
      </div>
    </>
  );
}
