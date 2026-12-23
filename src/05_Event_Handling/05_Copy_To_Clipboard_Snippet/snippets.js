export const CODE_SNIPPETS = [
  {
    id: 'debounce',
    title: 'Debounce Helper',
    language: 'JavaScript',
    code: `function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}`,
  },
  {
    id: 'fetch-json',
    title: 'Safe JSON Fetch',
    language: 'JavaScript',
    code: `async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}`,
  },
  {
    id: 'use-toggle',
    title: 'Custom useToggle Hook',
    language: 'React',
    code: `function useToggle(initial = false) {
  const [open, setOpen] = useState(initial);
  const toggle = () => setOpen((prev) => !prev);
  return [open, toggle];
}`,
  },
];
