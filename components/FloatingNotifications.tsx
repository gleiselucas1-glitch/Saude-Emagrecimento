
import React, { useState, useEffect } from 'react';

// Message, delay *before* this message appears
const notifications = [
  { message: 'Ana – Maputo acabou de ver uma receita', delay: 3000 },
  { message: '💬 Rosa falou connosco no WhatsApp', delay: 3000 },
  { message: '💬 Nelson – Matola pediu ajuda para emagrecer', delay: 3000 },
  { message: '✅ Lídia começou a comer melhor esta semana', delay: 6000 },
];
const NOTIFICATION_DISPLAY_TIME = 4000; // 4 seconds visible

export const FloatingNotifications: React.FC = () => {
  const [currentMessage, setCurrentMessage] = useState<string>('');
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const showNext = () => {
      // 1. Hide current notification
      setIsVisible(false);

      // 2. Wait for fade-out, then set up the next one
      timeoutId = setTimeout(() => {
        const notification = notifications[index];
        
        // 3. Wait for the specified delay for this notification
        timeoutId = setTimeout(() => {
          setCurrentMessage(notification.message);
          setIsVisible(true);

          // 4. Wait for display time to pass
          timeoutId = setTimeout(() => {
            // Move to next notification and loop
            index = (index + 1) % notifications.length;
            showNext();
          }, NOTIFICATION_DISPLAY_TIME);

        }, notification.delay);
      }, 500); // Corresponds to transition duration
    };
    
    showNext(); // Start the loop

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div
      className={`fixed bottom-4 left-4 z-50 bg-gray-800/90 backdrop-blur-sm text-white text-sm py-2.5 px-5 rounded-full shadow-lg transition-all duration-500 ease-in-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
      aria-live="polite"
    >
      {currentMessage}
    </div>
  );
};
