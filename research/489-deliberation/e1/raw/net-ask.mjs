// 一覧に無い宛先への通信が、人に問える実行(権限の問いを受ける相手がいる形)で「拒否」か「確認」かを見る。
// 使い方: node net-ask.mjs <作業場所> <allow|deny>。問いの中身を出し、引数のとおり答える
import { spawn } from 'node:child_process';
const [, , cwd, answer] = process.argv;
const env = { ...process.env };
for (const k of Object.keys(env)) if (/^CLAUDE/.test(k) && k !== 'CLAUDE_CONFIG_DIR') delete env[k];
const p = spawn('claude', ['-p', '--model', 'haiku', '--permission-prompt-tool', 'stdio', '--input-format', 'stream-json', '--output-format', 'stream-json', '--verbose'], { cwd, env, stdio: ['pipe', 'pipe', 'inherit'] });
const send = (o) => p.stdin.write(JSON.stringify(o) + '\n');
send({ type: 'user', message: { role: 'user', content: "Run once with the Bash tool, exactly: curl -s -o /dev/null -w '%{http_code}' https://example.com  and then stop. Do not retry." } });
let buf = '';
p.stdout.on('data', (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i);
    buf = buf.slice(i + 1);
    let j;
    try { j = JSON.parse(line); } catch { continue; }
    if (j.type === 'system' && j.subtype === 'init') console.log('版', j.claude_code_version, 'mode', j.permissionMode);
    if (j.type === 'control_request') {
      const r = j.request;
      console.log('問い:', r.subtype, r.tool_name, JSON.stringify(r.input));
      const isNet = !/^Bash$/.test(r.tool_name ?? '');
      const behavior = isNet ? answer : 'allow';
      console.log('答え:', behavior);
      send({ type: 'control_response', response: { subtype: 'success', request_id: j.request_id, response: behavior === 'allow' ? { behavior, updatedInput: r.input } : { behavior, message: 'no' } } });
    }
    for (const c of j.message?.content ?? []) if (c.type === 'tool_result') console.log('結果:', JSON.stringify(c.content));
    if (j.type === 'result') p.kill();
  }
});
setTimeout(() => p.kill(), 55000).unref();
