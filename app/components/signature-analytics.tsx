'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { PenTool, TrendingUp, Users, FileCheck, Calendar } from 'lucide-react'

interface SignatureAnalyticsProps {
  orders: any[]
}

export default function SignatureAnalytics({ orders }: SignatureAnalyticsProps) {
  const analytics = useMemo(() => {
    const totalOrders = orders.length
    const ordersWithSignature = orders.filter(order => order.signature).length
    const signatureRate = totalOrders > 0 ? (ordersWithSignature / totalOrders) * 100 : 0
    
    // تحليل التوقيعات حسب الشهر
    const monthlySignatures = orders
      .filter(order => order.signature && order.createdAt)
      .reduce((acc, order) => {
        const month = new Date(order.createdAt).toLocaleDateString('ar-SA', { 
          year: 'numeric', 
          month: 'long' 
        })
        acc[month] = (acc[month] || 0) + 1
        return acc
      }, {} as Record<string, number>)

    // أحدث التوقيعات
    const recentSignatures = orders
      .filter(order => order.signature)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)

    return {
      totalOrders,
      ordersWithSignature,
      signatureRate,
      monthlySignatures,
      recentSignatures
    }
  }, [orders])

  return (
    <div className="space-y-6">
      {/* إحصائيات عامة */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  إجمالي الطلبات
                </p>
                <p className="text-2xl font-bold">{analytics.totalOrders}</p>
              </div>
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                <FileCheck className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  طلبات موقعة
                </p>
                <p className="text-2xl font-bold text-green-600">{analytics.ordersWithSignature}</p>
              </div>
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                <PenTool className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  معدل التوقيع
                </p>
                <p className="text-2xl font-bold text-orange-600">
                  {analytics.signatureRate.toFixed(1)}%
                </p>
              </div>
              <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-full">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* معدل التوقيع */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            معدل التوقيع الإلكتروني
          </CardTitle>
          <CardDescription>
            نسبة الطلبات التي تحتوي على توقيع إلكتروني
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>الطلبات الموقعة</span>
              <span>{analytics.ordersWithSignature} من {analytics.totalOrders}</span>
            </div>
            <Progress value={analytics.signatureRate} className="h-3" />
          </div>
          
          <div className="flex items-center gap-2">
            {analytics.signatureRate >= 80 ? (
              <Badge className="bg-green-500 text-white">ممتاز</Badge>
            ) : analytics.signatureRate >= 60 ? (
              <Badge className="bg-orange-500 text-white">جيد</Badge>
            ) : (
              <Badge className="bg-red-500 text-white">يحتاج تحسين</Badge>
            )}
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {analytics.signatureRate >= 80 
                ? 'معدل توقيع ممتاز! معظم العملاء يوقعون على طلباتهم'
                : analytics.signatureRate >= 60
                ? 'معدل توقيع جيد، يمكن تحسينه أكثر'
                : 'معدل توقيع منخفض، ينصح بتشجيع العملاء على التوقيع'
              }
            </span>
          </div>
        </CardContent>
      </Card>

      {/* التوقيعات الشهرية */}
      {Object.keys(analytics.monthlySignatures).length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              التوقيعات الشهرية
            </CardTitle>
            <CardDescription>
              عدد التوقيعات المسجلة كل شهر
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(analytics.monthlySignatures)
                .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
                .slice(0, 6)
                .map(([month, count]) => (
                  <div key={month} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{month}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ 
                            width: `${Math.max((count / Math.max(...Object.values(analytics.monthlySignatures))) * 100, 10)}%` 
                          }}
                        />
                      </div>
                      <Badge variant="secondary">{count}</Badge>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* أحدث التوقيعات */}
      {analytics.recentSignatures.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              أحدث التوقيعات
            </CardTitle>
            <CardDescription>
              آخر 5 طلبات تم توقيعها
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.recentSignatures.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                      <PenTool className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{order.customerName}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    موقع
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
