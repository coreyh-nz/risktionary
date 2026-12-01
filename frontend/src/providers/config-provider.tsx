"use client"

import { createContext, PropsWithChildren, useContext } from "react"
import type { PublicConfig } from "@/lib/config"

const ConfigContext = createContext<PublicConfig | null>(null)

interface ConfigProviderProps extends PropsWithChildren {
  config: PublicConfig
}

export const ConfigProvider = ({ config, children }: ConfigProviderProps) => (
  <ConfigContext.Provider value={config}>{children}</ConfigContext.Provider>
)

export const useConfig = () => {
  const context = useContext(ConfigContext)
  if (!context) throw new Error("useConfig must be used within a ConfigProvider")
  return context
}
