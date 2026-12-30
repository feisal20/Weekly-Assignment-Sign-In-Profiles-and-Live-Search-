import type { ComponentType } from 'react';

export interface PlatformModule {
  id: string;
  name: string;
  path: string;
  description?: string;
  enabled: boolean;
  navigationLabel?: string;
  icon?: ComponentType<{ size?: number }>;
  component?: ComponentType;
}

// Add modules here as the platform grows. Disabled modules are excluded from navigation/routes.
export const platformModules: PlatformModule[] = [];

export function getEnabledModules(modules: PlatformModule[] = platformModules): PlatformModule[] {
  return modules.filter((module) => module.enabled);
}
