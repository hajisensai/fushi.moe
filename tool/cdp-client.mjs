import { existsSync } from 'node:fs';

const CHROME_CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
];

/**
 * 每个验证脚本起无头浏览器都要带的参数。--do-not-de-elevate：在管理员权限的 shell 里，Chrome 默认会降权后
 * 自己重启一份，脚本 spawn 拿到的进程随即退出，真正干活的那份成了孤儿——proc.kill() 杀不到它，它还占着
 * --remote-debugging-port；下一轮同端口的验证就会连到这份带着旧 localStorage 的旧浏览器上，出现假红。
 */
export const HEADLESS_ARGS = ['--headless=new', '--do-not-de-elevate'];

/** 本机装的第一个候选浏览器；FUSHI_BROWSER 指定路径可以压过（比如本机 Chrome 不开 CDP 端口时改用 Edge）。 */
export function findBrowser() {
  const forced = process.env.FUSHI_BROWSER;
  if (forced) return existsSync(forced) ? forced : undefined;
  return CHROME_CANDIDATES.find((path) => existsSync(path));
}

async function findPageSocket(debugPort) {
  for (let i = 0; i < 80; i++) {
    try {
      const targets = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((res) => res.json());
      const page = targets.find((target) => target.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      // 浏览器还没启动完成。
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error('连不上 CDP');
}

export async function openCdp(debugPort) {
  const socket = new WebSocket(await findPageSocket(debugPort));
  await new Promise((resolve) => socket.addEventListener('open', resolve, { once: true }));

  let nextId = 0;
  const pending = new Map();
  const listeners = [];
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.id === undefined) {
      for (const listener of listeners) listener(message);
      return;
    }
    const request = pending.get(message.id);
    pending.delete(message.id);
    message.error
      ? request.reject(new Error(JSON.stringify(message.error)))
      : request.resolve(message.result);
  });

  return {
    socket,
    onEvent(listener) {
      listeners.push(listener);
    },
    send(method, params = {}) {
      const id = ++nextId;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        socket.send(JSON.stringify({ id, method, params }));
      });
    },
  };
}
