'use client';

/**
 * 简单的密码哈希函数（客户端 localStorage 场景，非生产级加密）
 * 使用 djb2 + salt 混合哈希
 */
function simpleHash(str: string): string {
  const salt = 'yijing-go-2024';
  const input = salt + str + salt;
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    hash = ((hash << 5) + hash + input.charCodeAt(i)) & 0xffffffff;
  }
  // 二次哈希增加强度
  let hash2 = 52711;
  const mid = input.slice(Math.floor(input.length / 2));
  for (let i = 0; i < mid.length; i++) {
    hash2 = ((hash2 << 5) + hash2 + mid.charCodeAt(i)) & 0xffffffff;
  }
  return (hash >>> 0).toString(36) + '-' + (hash2 >>> 0).toString(36);
}

export interface UserAccount {
  username: string;
  passwordHash: string;
  nickname: string;
  solvedIds: string[];
  createdAt: number;
}

export interface AccountsData {
  [username: string]: UserAccount;
}

const ACCOUNTS_KEY = 'yijing-accounts';
const CURRENT_USER_KEY = 'yijing-current-user';
const LAST_USERNAME_KEY = 'yijing-last-username';

/** 读取所有账户 */
export function getAccounts(): AccountsData {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** 保存所有账户 */
function saveAccounts(accounts: AccountsData): void {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

/** 获取当前登录用户名（sessionStorage，关闭浏览器即失效） */
export function getCurrentUsername(): string | null {
  try {
    return window.sessionStorage.getItem(CURRENT_USER_KEY);
  } catch {
    return null;
  }
}

/** 设置当前登录用户（sessionStorage，关闭浏览器即失效） */
export function setCurrentUsername(username: string): void {
  window.sessionStorage.setItem(CURRENT_USER_KEY, username);
  // 同时记住最后登录的账户名到 localStorage（跨会话保留）
  try {
    window.localStorage.setItem(LAST_USERNAME_KEY, username);
  } catch {}
}

/** 获取最后登录的账户名（localStorage，跨会话保留） */
export function getLastUsername(): string | null {
  try {
    return window.localStorage.getItem(LAST_USERNAME_KEY);
  } catch {
    return null;
  }
}

/** 清除当前登录 */
export function clearCurrentUser(): void {
  window.sessionStorage.removeItem(CURRENT_USER_KEY);
}

/** 注册新账户 */
export function register(username: string, password: string, nickname: string): { success: boolean; error?: string } {
  const accounts = getAccounts();
  const trimmedUsername = username.trim().toLowerCase();

  if (!trimmedUsername || trimmedUsername.length < 2) {
    return { success: false, error: '账户名至少2个字符' };
  }
  if (trimmedUsername.length > 20) {
    return { success: false, error: '账户名最多20个字符' };
  }
  if (password.length < 4) {
    return { success: false, error: '密码至少4位' };
  }
  if (!nickname.trim()) {
    return { success: false, error: '请输入昵称' };
  }
  if (accounts[trimmedUsername]) {
    return { success: false, error: '该账户名已被注册' };
  }

  accounts[trimmedUsername] = {
    username: trimmedUsername,
    passwordHash: simpleHash(password),
    nickname: nickname.trim(),
    solvedIds: [],
    createdAt: Date.now(),
  };

  saveAccounts(accounts);
  setCurrentUsername(trimmedUsername);
  return { success: true };
}

/** 登录 */
export function login(username: string, password: string): { success: boolean; error?: string; account?: UserAccount } {
  const accounts = getAccounts();
  const trimmedUsername = username.trim().toLowerCase();

  if (!trimmedUsername) {
    return { success: false, error: '请输入账户名' };
  }

  const account = accounts[trimmedUsername];
  if (!account) {
    return { success: false, error: '账户不存在' };
  }

  if (account.passwordHash !== simpleHash(password)) {
    return { success: false, error: '密码错误' };
  }

  setCurrentUsername(trimmedUsername);
  return { success: true, account };
}

/** 登出 */
export function logout(): void {
  clearCurrentUser();
}

/** 获取当前登录账户信息 */
export function getCurrentAccount(): UserAccount | null {
  const username = getCurrentUsername();
  if (!username) return null;
  const accounts = getAccounts();
  return accounts[username] || null;
}

/** 更新当前账户的已完成题目 */
export function updateSolvedIds(solvedIds: string[]): void {
  const username = getCurrentUsername();
  if (!username) return;
  const accounts = getAccounts();
  if (accounts[username]) {
    accounts[username].solvedIds = solvedIds;
    saveAccounts(accounts);
  }
}

/** 修改昵称 */
export function updateNickname(nickname: string): void {
  const username = getCurrentUsername();
  if (!username) return;
  const accounts = getAccounts();
  if (accounts[username]) {
    accounts[username].nickname = nickname.trim();
    saveAccounts(accounts);
  }
}

/** 修改密码 */
export function updatePassword(oldPassword: string, newPassword: string): { success: boolean; error?: string } {
  const username = getCurrentUsername();
  if (!username) return { success: false, error: '未登录' };
  const accounts = getAccounts();
  const account = accounts[username];
  if (!account) return { success: false, error: '账户不存在' };

  if (account.passwordHash !== simpleHash(oldPassword)) {
    return { success: false, error: '原密码错误' };
  }
  if (newPassword.length < 4) {
    return { success: false, error: '新密码至少4位' };
  }

  account.passwordHash = simpleHash(newPassword);
  saveAccounts(accounts);
  return { success: true };
}
