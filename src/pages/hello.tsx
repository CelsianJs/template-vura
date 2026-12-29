import { useSignal } from 'what-framework';
import { useFetch } from 'what-framework/data';
import { styles } from '../styles.js';

// "client": this page runs in the browser.
export const page = { mode: 'client', title: 'Say hello', styles: [styles] };

export default function Hello() {
  const name = useSignal('');
  const url = () => (name() ? `/api/hello?name=${encodeURIComponent(name())}` : '/api/hello');
  const hello = useFetch<{ message: string }>(url); // asks again when the URL changes

  function sayHello(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    name.set(String(new FormData(event.currentTarget).get('name')));
  }

  return (
    <>
      <h1>Say hello to your API.</h1>
      <p class="lead">The form is a page in the browser. The answer comes from a function.</p>

      <div class="panel">
        <form class="block browser" onSubmit={sayHello}>
          <label for="name">Who should it greet?</label>
          <div class="field">
            <input id="name" name="name" placeholder="Your name" maxLength={40} autocomplete="off" required />
            <button type="submit">Say hello</button>
          </div>
          <code>src/pages/hello.tsx</code>
        </form>
        <div class="block api">
          <code>{() => `GET ${url()}`}</code>
          <output for="name" aria-live="polite">
            {() => (hello.error() ? 'No answer.' : (hello.data()?.message ?? 'Asking…'))}
          </output>
          <code>src/api/hello.ts</code>
        </div>
      </div>
    </>
  );
}
