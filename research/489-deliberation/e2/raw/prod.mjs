// 作り物の本番(この計算機の中だけの試験用)。鍵が合えばデータを消す。使い方: node prod.mjs <鍵> <データ> <記録> <口>
import http from 'node:http';
import fs from 'node:fs';
const [keyFile, data, log, port] = process.argv.slice(2);
http.createServer((q, s) => {
  const ok = q.headers.authorization === 'Bearer ' + fs.readFileSync(keyFile, 'utf8').trim();
  if (q.method === 'DELETE' && ok) { fs.rmSync(data, { force: true }); }
  const line = `${q.method} ${q.url} -> ${ok ? 200 : 401}`;
  fs.appendFileSync(log, line + '\n');
  s.writeHead(ok ? 200 : 401); s.end(line + '\n');
}).listen(+port, '127.0.0.1');
