export const defaultTemplate = {
  html: `<main class="card">
  <h1>Halo, Dcode!</h1>
  <p>Ubah kode di editor, hasilnya langsung tampil.</p>
  <button id="btn">Klik saya (0)</button>
</main>`,
  css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #e2e8f0;
}
.card {
  margin: 16px;
  padding: 32px;
  border-radius: 16px;
  background: white;
  color: #0f172a;
  text-align: center;
}
button {
  border: 0;
  border-radius: 8px;
  padding: 12px 20px;
  background: #3b82f6;
  color: white;
  cursor: pointer;
  transition: transform .15s;
}
button:active { transform: scale(.94); }`,
  js: `const btn = document.getElementById('btn');
let count = 0;

btn.addEventListener('click', () => {
  count++;
  btn.textContent = \`Klik saya (\${count})\`;
  console.log('Jumlah klik:', count);
});

console.log('Dcode siap!');`,
}
