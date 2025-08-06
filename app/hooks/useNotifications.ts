'use client'

import { useState, useCallback } from 'react'

export const useNotifications = () => {
  const [permission, setPermission] = useState<NotificationPermission>('default')

  const requestPermission = useCallback(async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission()
      setPermission(result)
      return result
    }
    return 'denied'
  }, [])

  const showNotification = useCallback((title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      const notification = new Notification(title, {
        icon: '/icon-192x192.png',
        badge: '/icon-192x192.png',
        dir: 'rtl',
        lang: 'ar',
        ...options
      })

      // إغلاق الإشعار تلقائياً بعد 5 ثوان
      setTimeout(() => {
        notification.close()
      }, 5000)

      return notification
    }
  }, [permission])

  const scheduleNotification = useCallback((reminder: any) => {
    const now = new Date().getTime()
    const reminderTime = new Date(reminder.notificationTime).getTime()
    const delay = reminderTime - now

    if (delay > 0) {
      setTimeout(() => {
        showNotification(reminder.title, {
          body: reminder.description || 'لديك تذكير مهم',
          tag: `reminder-${reminder.id}`,
          requireInteraction: true,
          actions: [
            {
              action: 'complete',
              title: 'تم'
            },
            {
              action: 'snooze',
              title: 'تأجيل'
            }
          ]
        })

        // تشغيل صوت إذا كان مفعلاً
        if (reminder.soundNotification) {
          playNotificationSound()
        }
      }, delay)
    }
  }, [showNotification])

  const playNotificationSound = useCallback(() => {
    try {
      const audio = new Audio('/notification-sound.mp3')
      audio.play().catch(console.error)
    } catch (error) {
      console.error('خطأ في تشغيل الصوت:', error)
    }
  }, [])

  const registerServiceWorker = useCallback(async () => {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js')
        console.log('Service Worker مسجل بنجاح:', registration)
        return registration
      } catch (error) {
        console.error('خطأ في تسجيل Service Worker:', error)
      }
    }
  }, [])

  return {
    permission,
    requestPermission,
    showNotification,
    scheduleNotification,
    playNotificationSound,
    registerServiceWorker
  }
}
