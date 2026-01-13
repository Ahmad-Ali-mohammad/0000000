/**
 * Screen Manager - إدارة الشاشات والتنقل مع زر رجوع ذكي
 */

export interface Screen {
  id: string;
  name: string;
  component: React.ComponentType<any>;
  requiresAuth?: boolean;
  headerShown?: boolean;
  gesturesEnabled?: boolean;
  backBehavior?: 'default' | 'custom' | 'exit' | 'none';
  onBackPress?: () => boolean | void;
}

export interface ScreenTransition {
  type: 'fade' | 'slide' | 'modal' | 'none';
  duration?: number;
}

export interface NavigationParams {
  [key: string]: any;
}

export class ScreenManager {
  private static instance: ScreenManager;
  private screens: Map<string, Screen> = new Map();
  private currentScreen: string | null = null;
  private screenHistory: Array<{ id: string; params?: NavigationParams }> = [];
  private currentParams: NavigationParams = {};
  private listeners: Set<(screen: string, params?: NavigationParams) => void> = new Set();
  private backListeners: Set<() => boolean> = new Set();

  private constructor() {
    this.setupBrowserBackButton();
  }

  static getInstance(): ScreenManager {
    if (!ScreenManager.instance) {
      ScreenManager.instance = new ScreenManager();
    }
    return ScreenManager.instance;
  }

  /**
   * إعداد زر الرجوع في المتصفح
   */
  private setupBrowserBackButton(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('popstate', (event) => {
        this.handleBrowserBack(event);
      });
    }
  }

  /**
   * معالجة زر الرجوع في المتصفح
   */
  private handleBrowserBack(event: PopStateEvent): void {
    event.preventDefault();
    this.goBack();
  }

  /**
   * تسجيل شاشة جديدة
   */
  registerScreen(screen: Screen): void {
    this.screens.set(screen.id, screen);
  }

  /**
   * إلغاء تسجيل شاشة
   */
  unregisterScreen(screenId: string): void {
    this.screens.delete(screenId);
  }

  /**
   * الحصول على شاشة معينة
   */
  getScreen(screenId: string): Screen | undefined {
    return this.screens.get(screenId);
  }

  /**
   * الحصول على جميع الشاشات
   */
  getAllScreens(): Screen[] {
    return Array.from(this.screens.values());
  }

  /**
   * التنقل إلى شاشة - زر رجوع ذكي
   */
  navigateTo(
    screenId: string,
    params?: NavigationParams,
    transition?: ScreenTransition,
    replace: boolean = false
  ): boolean {
    const screen = this.screens.get(screenId);
    if (!screen) {
      console.error(`Screen ${screenId} not found`);
      return false;
    }

    if (this.currentScreen && !replace) {
      this.screenHistory.push({
        id: this.currentScreen,
        params: this.currentParams
      });
    }

    if (typeof window !== 'undefined') {
      const state = { screenId, params };
      if (replace) {
        window.history.replaceState(state, '', `#${screenId}`);
      } else {
        window.history.pushState(state, '', `#${screenId}`);
      }
    }

    this.currentScreen = screenId;
    this.currentParams = params || {};
    this.notifyListeners(screenId, params);
    return true;
  }

  /**
   * العودة للشاشة السابقة - زر رجوع ذكي
   */
  goBack(): boolean {
    for (const listener of this.backListeners) {
      const handled = listener();
      if (handled) {
        return true;
      }
    }

    const currentScreen = this.currentScreen ? this.screens.get(this.currentScreen) : null;
    if (currentScreen?.backBehavior) {
      switch (currentScreen.backBehavior) {
        case 'custom':
          if (currentScreen.onBackPress) {
            const handled = currentScreen.onBackPress();
            if (handled) {
              return true;
            }
          }
          break;
        case 'exit':
          this.exitApp();
          return true;
        case 'none':
          return false;
      }
    }

    if (this.screenHistory.length === 0) {
      if (this.canExit()) {
        this.exitApp();
        return true;
      }
      return false;
    }

    const previous = this.screenHistory.pop();
    if (previous) {
      this.currentScreen = previous.id;
      this.currentParams = previous.params || {};
      
      if (typeof window !== 'undefined') {
        window.history.back();
      }
      
      this.notifyListeners(previous.id, previous.params);
      return true;
    }

    return false;
  }

  addBackListener(listener: () => boolean): void {
    this.backListeners.add(listener);
  }

  removeBackListener(listener: () => boolean): void {
    this.backListeners.delete(listener);
  }

  private canExit(): boolean {
    return this.currentScreen === 'landing' || this.screenHistory.length === 0;
  }

  private exitApp(): void {
    if (typeof window !== 'undefined') {
      if (window.confirm('هل تريد الخروج من التطبيق؟')) {
        window.close();
        if (!window.closed) {
          this.navigateTo('landing', {}, undefined, true);
        }
      }
    }
  }

  getCurrentScreen(): string | null {
    return this.currentScreen;
  }

  getCurrentParams(): NavigationParams {
    return this.currentParams;
  }

  clearHistory(): void {
    this.screenHistory = [];
  }

  addListener(listener: (screen: string, params?: NavigationParams) => void): void {
    this.listeners.add(listener);
  }

  removeListener(listener: (screen: string, params?: NavigationParams) => void): void {
    this.listeners.delete(listener);
  }

  private notifyListeners(screen: string, params?: NavigationParams): void {
    this.listeners.forEach(listener => listener(screen, params));
  }

  canGoBack(): boolean {
    return this.screenHistory.length > 0 || this.canExit();
  }

  getHistoryDepth(): number {
    return this.screenHistory.length;
  }

  reset(): void {
    this.currentScreen = null;
    this.currentParams = {};
    this.screenHistory = [];
    this.backListeners.clear();
  }
}

export default ScreenManager.getInstance();
