'use client';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import CustomThemeProvider from './ThemeProvider';

export default function MuiProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppRouterCacheProvider>
      <CustomThemeProvider>
        {children}
      </CustomThemeProvider>
    </AppRouterCacheProvider>
  );
}