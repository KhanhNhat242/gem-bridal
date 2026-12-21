'use client'

import { ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import type { ReactNode } from 'react'

/** Map theme Ant Design về token thương hiệu (docs/RULES.md R5) */
export function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#c5a46d',
          colorText: '#1f1d1b',
          colorTextSecondary: '#6b655e',
          colorBorder: '#e8e2d9',
          colorBgLayout: '#faf8f5',
          borderRadius: 2,
          fontFamily: 'var(--font-be-vietnam), system-ui, sans-serif',
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
