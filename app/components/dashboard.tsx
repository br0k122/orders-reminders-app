'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Package, Bell, DollarSign, TrendingUp, Clock, CheckCircle, AlertCircle, Calendar } from 'lucide-react'
import SignatureAnalytics from './signature-analytics'

export default function Dashboard({ orders, reminders }) {
  // حساب الإحصائيات
  const totalOrders = orders.length
  const completedOrders = orders.filter(order => order.status === 'completed').length
  const pendingOrders = orders.filter(order => order.status === 'pending').length
  const inProgressOrders = orders.filter(order => order.status === 'in-progress').length
  
  const totalReminders = reminders.length
  const activeReminders = reminders.filter(reminder => reminder.status === 'active').length
  const completedReminders = reminders.filter(reminder => reminder.status === 'completed').length
  
  const totalRevenue = orders
    .filter(order => order.status === 'completed')
    .reduce((sum, order) => sum + parseFloat(order.price || 0), 0)
  
  const completionRate = totalOrders > 0 ? (completedOrders / totalOrders) * 100 : 0
  
  // الطلبات العاجلة
  const urgentOrders = orders.filter(order => 
    order.priority === 'urgent' && order.status !== 'completed'
  ).length
  
  // التذكيرات القادمة (خلال 24 ساعة)
  const upcomingReminders = reminders.filter(reminder => {
    if (!reminder.notificationTime) return false
    const now = new Date().getTime()
    const reminderTime = new Date(reminder.notificationTime).getTime()
    return reminderTime > now && reminderTime <= now + (24 * 60 * 60 * 1000)
  }).length

  const stats = [
    {
      title: "إجمالي الطلبات",
      value: totalOrders,
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950",
      change: "+12%",
      changeType: "positive"
    },
    {
      title: "الإيرادات الإجمالية",
      value: `${totalRevenue.toFixed(2)} ر.س`,
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950",
      change: "+8%",
      changeType: "positive"
    },
    {
      title: "التذكيرات النشطة",
      value: activeReminders,
      icon: Bell,
      color: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950",
      change: "-3%",
      changeType: "negative"
    },
    {
      title: "معدل الإنجاز",
      value: `${completionRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950",
      change: "+5%",
      changeType: "positive"
    }
  ]

  return (
    <div className="space-y-6">
      {/* الإحصائيات الرئيسية */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-slate-500 mr-2">من الشهر الماضي</span>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* الطلبات والتذكيرات */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* حالة الطلبات */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              حالة الطلبات
            </CardTitle>
            <CardDescription>توزيع الطلبات حسب الحالة</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm">قيد الانتظار</span>
                </div>
                <Badge variant="secondary">{pendingOrders}</Badge>
              </div>
              <Progress value={(pendingOrders / totalOrders) * 100} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">قيد التنفيذ</span>
                </div>
                <Badge variant="secondary">{inProgressOrders}</Badge>
              </div>
              <Progress value={(inProgressOrders / totalOrders) * 100} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm">مكتملة</span>
                </div>
                <Badge variant="secondary">{completedOrders}</Badge>
              </div>
              <Progress value={(completedOrders / totalOrders) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* التنبيهات والإشعارات */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              التنبيهات والإشعارات
            </CardTitle>
            <CardDescription>الأمور التي تحتاج انتباهك</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {urgentOrders > 0 && (
              <div className="flex items-center gap-3 p-3 bg-red-50 dark:bg-red-950 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <div>
                  <p className="text-sm font-medium text-red-800 dark:text-red-200">
                    طلبات عاجلة
                  </p>
                  <p className="text-xs text-red-600 dark:text-red-300">
                    لديك {urgentOrders} طلب عاجل يحتاج معالجة فورية
                  </p>
                </div>
              </div>
            )}

            {upcomingReminders > 0 && (
              <div className="flex items-center gap-3 p-3 bg-orange-50 dark:bg-orange-950 rounded-lg">
                <Calendar className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="text-sm font-medium text-orange-800 dark:text-orange-200">
                    تذكيرات قادمة
                  </p>
                  <p className="text-xs text-orange-600 dark:text-orange-300">
                    لديك {upcomingReminders} تذكير خلال الـ 24 ساعة القادمة
                  </p>
                </div>
              </div>
            )}

            {urgentOrders === 0 && upcomingReminders === 0 && (
              <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-sm font-medium text-green-800 dark:text-green-200">
                    كل شيء تحت السيطرة
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-300">
                    لا توجد تنبيهات عاجلة في الوقت الحالي
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* الطلبات الأخيرة */}
      <Card>
        <CardHeader>
          <CardTitle>الطلبات الأخيرة</CardTitle>
          <CardDescription>آخر 5 طلبات تم إنشاؤها</CardDescription>
        </CardHeader>
        <CardContent>
          {orders.slice(-5).reverse().map((order, index) => (
            <div key={order.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">{order.customerName}</p>
                  <p className="text-xs text-slate-500">{order.orderType}</p>
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm font-medium">{order.price} ر.س</p>
                <Badge 
                  variant={
                    order.status === 'completed' ? 'default' : 
                    order.status === 'in-progress' ? 'secondary' : 'outline'
                  }
                  className="text-xs"
                >
                  {order.status === 'completed' ? 'مكتمل' : 
                   order.status === 'in-progress' ? 'قيد التنفيذ' : 'في الانتظار'}
                </Badge>
              </div>
            </div>
          ))}
          
          {orders.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              لا توجد طلبات حتى الآن
            </div>
          )}
        </CardContent>
      </Card>

      {/* تحليلات التوقيع الإلكتروني */}
      <Card>
        <CardHeader>
          <CardTitle>تحليلات التوقيع الإلكتروني</CardTitle>
          <CardDescription>إحصائيات مفصلة حول استخدام التوقيع الإلكتروني</CardDescription>
        </CardHeader>
        <CardContent>
          <SignatureAnalytics orders={orders} />
        </CardContent>
      </Card>
    </div>
  )
}
