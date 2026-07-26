import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { initTheme } from './stores/useThemeStore'
import { initSync } from './lib/syncManager'
import './index.css'

// 在挂载前同步主题，避免初始闪烁
initTheme();

// 启动云端同步（拉取云端数据 + 订阅本地变化推送）
void initSync();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
