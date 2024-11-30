import { useState } from 'react';
import { useSwipeable } from 'react-swipeable';
import { theme } from '../styles/theme';

export const useSwipeHandler = (onDelete, onEdit) => {
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);

  const handlers = useSwipeable({
    trackTouch: true,    
    preventScrollOnSwipe: false,
    delta: theme.swipe.deltaThreshold,
    
    onSwiping: (eventData) => {
      const absX = Math.abs(eventData.deltaX);
      const absY = Math.abs(eventData.deltaY);
      
      if (absX > absY && absX > theme.swipe.directionThreshold) {
        setIsSwiping(true);
        const offset = eventData.deltaX;
        
        if (offset < 0) {
          setSwipeOffset(Math.max(offset, -theme.swipe.maxOffset));
        } else {
          setSwipeOffset(Math.min(offset, theme.swipe.maxOffset));
        }
      } else {
        setIsSwiping(false);
        setSwipeOffset(0);
      }
    },
    
    onSwiped: (eventData) => {
      setIsSwiping(false);
      
      const absX = Math.abs(eventData.deltaX);
      const absY = Math.abs(eventData.deltaY);
      
      if (absX > absY && absX > theme.swipe.directionThreshold) {
        if (eventData.deltaX < -theme.swipe.actionThreshold) {
          onDelete();
        } else if (eventData.deltaX > theme.swipe.actionThreshold) {
          onEdit();
        }
      }
      
      setSwipeOffset(0);
    },
  });

  return {
    handlers,
    swipeOffset,
    isSwiping
  };
};