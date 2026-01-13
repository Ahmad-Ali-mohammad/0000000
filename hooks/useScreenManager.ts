import { useState, useEffect, useCallback } from 'react';
import screenManager, { Screen, ScreenTransition, NavigationParams } from '../utils/screenManager';

/**
 * Hook لإدارة الشاشات مع دعم زر الرجوع الذكي
 */
export function useScreenManager() {
  const [currentScreen, setCurrentScreen] = useState<string | null>(
    screenManager.getCurrentScreen()
  );
  const [currentParams, setCurrentParams] = useState<NavigationParams>(
    screenManager.getCurrentParams()
  );
  const [canGoBack, setCanGoBack] = useState(screenManager.canGoBack());
  const [historyDepth, setHistoryDepth] = useState(screenManager.getHistoryDepth());

  useEffect(() => {
    const listener = (screen: string, params?: NavigationParams) => {
      setCurrentScreen(screen);
      setCurrentParams(params || {});
      setCanGoBack(screenManager.canGoBack());
      setHistoryDepth(screenManager.getHistoryDepth());
    };

    screenManager.addListener(listener);
    return () => screenManager.removeListener(listener);
  }, []);

  const navigateTo = useCallback(
    (screenId: string, params?: NavigationParams, transition?: ScreenTransition, replace: boolean = false) => {
      return screenManager.navigateTo(screenId, params, transition, replace);
    },
    []
  );

  const goBack = useCallback(() => screenManager.goBack(), []);
  const getScreen = useCallback((screenId: string) => screenManager.getScreen(screenId), []);
  const getAllScreens = useCallback(() => screenManager.getAllScreens(), []);
  const addBackListener = useCallback((listener: () => boolean) => screenManager.addBackListener(listener), []);
  const removeBackListener = useCallback((listener: () => boolean) => screenManager.removeBackListener(listener), []);

  return {
    currentScreen,
    currentParams,
    canGoBack,
    historyDepth,
    navigateTo,
    goBack,
    getScreen,
    getAllScreens,
    addBackListener,
    removeBackListener,
  };
}

/**
 * Hook لمعالجة زر الرجوع في المكون
 */
export function useBackHandler(handler: () => boolean, deps: any[] = []) {
  useEffect(() => {
    screenManager.addBackListener(handler);
    return () => screenManager.removeBackListener(handler);
  }, deps);
}
