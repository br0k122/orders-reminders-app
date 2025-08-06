'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Plus, Calendar, Package, BarChart3, Settings } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Navigation from './components/navigation'
import CreateReminder from './components/create-reminder'
import CreateOrder from './components/create-order'
import OrdersList from './components/orders-list'
import RemindersList from './components/reminders-list'
import Dashboard from './components/dashboard'
import { useIndexedDB } from './hooks/useIndexedDB'
import { useNotifications } from './hooks/useNotifications'

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [orders, setOrders] = useState([])
  const [reminders, setReminders] = useState([])
  const { initDB, addData, getAllData } = useIndexedDB()
  const { requestPermission, scheduleNotification } = useNotifications()

  useEffect(() => {
    initializeApp()
  }, [])

  const initializeApp = async () => {
    await initDB()
    await requestPermission()
    loadData()
  }

  const loadData = async () => {
    const ordersData = await getAllData('orders')
    const remindersData = await getAllData('reminders')
    setOrders(ordersData || [])
    setReminders(remindersData || [])
  }

  const handleCreateOrder = async (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      createdAt: new Date().toISOString(),
      status: 'pending'
    }
    await addData('orders', newOrder)
    setOrders(prev => [...prev, newOrder])
  }

  const handleCreateReminder = async (reminderData) => {
    const newReminder = {
      id: Date.now(),
      ...reminderData,
      createdAt: new Date().toISOString(),
      status: 'active'
    }
    await addData('reminders', newReminder)
    setReminders(prev => [...prev, newReminder])
    
    // جدولة الإشعار
    if (reminderData.notificationTime) {
      scheduleNotification(newReminder)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950" dir="rtl">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-20 pb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            نظام إدارة الطلبات والتذكيرات
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            إدارة شاملة لطلباتك ومواعيدك بكفاءة عالية
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              لوحة التحكم
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              الطلبات
            </TabsTrigger>
            <TabsTrigger value="reminders" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              التذكيرات
            </TabsTrigger>
            <TabsTrigger value="create-order" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              طلب جديد
            </TabsTrigger>
            <TabsTrigger value="create-reminder" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              تذكير جديد
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard orders={orders} reminders={reminders} />
          </TabsContent>

          <TabsContent value="orders">
            <OrdersList orders={orders} onUpdateOrders={setOrders} />
          </TabsContent>

          <TabsContent value="reminders">
            <RemindersList reminders={reminders} onUpdateReminders={setReminders} />
          </TabsContent>

          <TabsContent value="create-order">
            <CreateOrder onCreateOrder={handleCreateOrder} />
          </TabsContent>

          <TabsContent value="create-reminder">
            <CreateReminder onCreateReminder={handleCreateReminder} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
