'use client'

import { useState, useCallback } from 'react'

export const useIndexedDB = () => {
  const [db, setDb] = useState<IDBDatabase | null>(null)

  const initDB = useCallback(async () => {
    return new Promise<void>((resolve, reject) => {
      const request = indexedDB.open('OrdersRemindersDB', 1)

      request.onerror = () => {
        reject(request.error)
      }

      request.onsuccess = () => {
        setDb(request.result)
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const database = (event.target as IDBOpenDBRequest).result

        // إنشاء جدول الطلبات
        if (!database.objectStoreNames.contains('orders')) {
          const ordersStore = database.createObjectStore('orders', { keyPath: 'id' })
          ordersStore.createIndex('customerName', 'customerName', { unique: false })
          ordersStore.createIndex('status', 'status', { unique: false })
          ordersStore.createIndex('createdAt', 'createdAt', { unique: false })
        }

        // إنشاء جدول التذكيرات
        if (!database.objectStoreNames.contains('reminders')) {
          const remindersStore = database.createObjectStore('reminders', { keyPath: 'id' })
          remindersStore.createIndex('title', 'title', { unique: false })
          remindersStore.createIndex('category', 'category', { unique: false })
          remindersStore.createIndex('notificationTime', 'notificationTime', { unique: false })
        }

        // إنشاء جدول الإشعارات
        if (!database.objectStoreNames.contains('notifications')) {
          const notificationsStore = database.createObjectStore('notifications', { keyPath: 'id' })
          notificationsStore.createIndex('createdAt', 'createdAt', { unique: false })
          notificationsStore.createIndex('read', 'read', { unique: false })
        }
      }
    })
  }, [])

  const addData = useCallback(async (storeName: string, data: any) => {
    if (!db) return

    return new Promise<void>((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.add(data)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }, [db])

  const updateData = useCallback(async (storeName: string, data: any) => {
    if (!db) return

    return new Promise<void>((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.put(data)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }, [db])

  const deleteData = useCallback(async (storeName: string, id: any) => {
    if (!db) return

    return new Promise<void>((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.delete(id)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }, [db])

  const getAllData = useCallback(async (storeName: string) => {
    if (!db) return []

    return new Promise<any[]>((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }, [db])

  const getDataById = useCallback(async (storeName: string, id: any) => {
    if (!db) return null

    return new Promise<any>((resolve, reject) => {
      const transaction = db.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.get(id)

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }, [db])

  return {
    initDB,
    addData,
    updateData,
    deleteData,
    getAllData,
    getDataById
  }
}
