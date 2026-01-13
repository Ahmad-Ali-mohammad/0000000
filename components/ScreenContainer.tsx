import React, { useEffect, useState } from 'react';
import { useScreenManager } from '../hooks/useScreenManager';
import './ScreenContainer.css';

interface ScreenContainerProps {
  children?: React.ReactNode;
  showHeader?: boolean;
  onBackPress?: () => void;
}

/**
 * حاوية الشاشة الرئيسية مع زر رجوع ذكي
 */
export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  showHeader = true,
  onBackPress,
}) => {
  const { currentScreen, canGoBack, goBack, getScreen, historyDepth } = useScreenManager();
  const [backPressCount, setBackPressCount] = useState(0);

  const screen = currentScreen ? getScreen(currentScreen) : null;

  useEffect(() => {
    // إعادة تعيين عداد الضغط عند تغيير الشاشة
    setBackPressCount(0);
  }, [currentScreen]);

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
      return;
    }

    // إذا لم يكن هناك تاريخ، تأكيد الخروج
    if (historyDepth === 0) {
      if (backPressCount === 0) {
        setBackPressCount(1);
        // إعادة تعيين العداد بعد 2 ثانية
        setTimeout(() => {
          setBackPressCount(0);
        }, 2000);
      } else {
        // الضغطة الثانية - الخروج
        goBack();
      }
    } else {
      // يوجد تاريخ - الرجوع العادي
      goBack();
    }
  };

  // معالجة زر ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && canGoBack) {
        e.preventDefault();
        handleBackPress();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canGoBack, historyDepth, backPressCount]);

  return (
    <div className="screen-container">
      {showHeader && screen?.headerShown !== false && (
        <div className="screen-header">
          {canGoBack && (
            <button
              className="back-button"
              onClick={handleBackPress}
              aria-label={historyDepth === 0 ? 'خروج' : 'رجوع'}
              title={historyDepth === 0 ? 'اضغط مرتين للخروج' : 'رجوع'}
            >
              {historyDepth === 0 ? '✕' : '←'}
            </button>
          )}
          <h1 className="screen-title">{screen?.name || 'AdaptiveFi'}</h1>
          <div className="screen-info">
            {historyDepth > 0 && (
              <span className="history-depth" title="عدد الشاشات السابقة">
                {historyDepth}
              </span>
            )}
          </div>
        </div>
      )}
      
      {historyDepth === 0 && backPressCount === 1 && (
        <div className="exit-toast">
          اضغط مرة أخرى للخروج
        </div>
      )}
      
      <div className="screen-content">{children}</div>
    </div>
  );
};

export default ScreenContainer;
