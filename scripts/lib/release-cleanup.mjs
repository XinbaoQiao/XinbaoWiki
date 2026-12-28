import { lstat, mkdir, mkdtemp, readdir, rmdir, unlink, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const transient = new Set(['EBUSY', 'EPERM', 'EACCES', 'ENOTEMPTY']);
const delays = [80, 160, 320, 640, 1000, 1500, 2000];

export async function retryFileLock(action, wait = sleep) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await action();
    } catch (error) {
      if (!transient.has(error.code) || attempt === delays.length) throw error;
      await wait(delays[attempt]);
    }
  }
}

function key(path) {
  const absolute = resolve(path);
  return process.platform === 'win32' ? absolute.toLowerCase() : absolute;
}

export function isRegistered(list, path) {
  return list.split('\0').some(field =>
    field.startsWith('worktree ') && key(field.slice('worktree '.length)) === key(path));
}

async function isEmptyDirectory(path) {
  const stat = await lstat(path);
  return stat.isDirectory() && !stat.isSymbolicLink() && !(await readdir(path)).length;
}

// Only revisit empty roots explicitly marked by this wrapper. Never infer
// ownership from the directory name alone or sweep unrelated worktrees.
async function retryDeferred(parent, { registered, warn = console.warn }) {
  for (const name of await readdir(parent)) {
    const match = /^([a-f0-9]{12}-\d+-[A-Za-z0-9]{6})\.pending$/.exec(name);
    if (!match) continue;
    const path = join(parent, match[1]);
    try {
      if (await registered(path)) continue;
      try {
        if (!(await isEmptyDirectory(path))) {
          warn('release-production: skipped nonempty or replaced directory: ' + path);
          continue;
        }
        await rmdir(path);
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
      await unlink(join(parent, name));
    } catch (error) {
      if (error.code !== 'ENOENT') warn('release-production: cleanup still pending: ' + path);
    }
  }
}

// Git may unregister the checkout even if Windows still holds the empty root.
// Only Git removes checkout contents. Never recursively remove a leftover path.
async function cleanup(path, { registered, remove, wait = sleep, warn = console.warn }) {
  for (let attempt = 0; await registered(path); attempt++) {
    try {
      await remove(path);
    } catch (error) {
      if (!(await registered(path))) break;
      if (attempt >= 2 || error.kind === 'timeout') throw error;
      await wait(250 * (attempt + 1));
      continue;
    }
    if (await registered(path)) throw new Error('Git still lists the temporary checkout');
    break;
  }

  try {
    if (!(await isEmptyDirectory(path))) throw new Error('unexpected contents or symlink');
    await retryFileLock(() => rmdir(path), wait);
  } catch (error) {
    if (error.code === 'ENOENT') return;
    if (!transient.has(error.code) || !(await isEmptyDirectory(path))) throw error;
    await writeFile(path + '.pending', '', { flag: 'wx' });
    warn('release-production: empty checkout directory still busy, cleanup deferred: ' + path);
  }
}

export async function withReleaseWorktree(prefix, operations, run) {
  const parent = dirname(prefix);
  await mkdir(parent, { recursive: true });
  await retryDeferred(parent, operations);
  const path = await mkdtemp(prefix + '-');
  let failed = false;
  try {
    await operations.add(path);
    return await run(path);
  } catch (error) {
    failed = true;
    throw error;
  } finally {
    try {
      await cleanup(path, operations);
    } catch (error) {
      const message = 'temporary checkout cleanup failed at ' + path + ': ' + error.message;
      if (!failed) throw new Error(message, { cause: error });
      (operations.warn ?? console.warn)('release-production: ' + message);
    }
  }
}
