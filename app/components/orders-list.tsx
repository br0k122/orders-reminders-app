'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Package, Search, Filter, Eye, Edit, Trash2, Phone, MapPin, Calendar, DollarSign } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import SignatureViewer from './signature-viewer'

export default function OrdersList({ orders, onUpdateOrders }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    const matchesPriority = priorityFilter === 'all' || order.priority === priorityFilter
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    )
    onUpdateOrders(updatedOrders)
  }

  const deleteOrder = (orderId) => {
    const updatedOrders = orders.filter(order => order.id !== orderId)
    onUpdateOrders(updatedOrders)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500'
      case 'in-progress': return 'bg-blue-500'
      case 'pending': return 'bg-yellow-500'
      case 'cancelled': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'مكتمل'
      case 'in-progress': return 'قيد التنفيذ'
      case 'pending': return 'في الانتظار'
      case 'cancelled': return 'ملغي'
      default: return 'غير محدد'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500'
      case 'important': return 'bg-orange-500'
      default: return 'bg-blue-500'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'urgent': return 'عاجل'
      case 'important': return 'مهم'
      default: return 'عادي'
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            قائمة الطلبات
          </CardTitle>
          <CardDescription>
            إدارة وتتبع جميع الطلبات
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* أدوات البحث والفلترة */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="البحث في الطلبات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="فلترة حسب الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="pending">في الانتظار</SelectItem>
                <SelectItem value="in-progress">قيد التنفيذ</SelectItem>
                <SelectItem value="completed">مكتمل</SelectItem>
                <SelectItem value="cancelled">ملغي</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="فلترة حسب الأولوية" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الأولويات</SelectItem>
                <SelectItem value="normal">عادي</SelectItem>
                <SelectItem value="important">مهم</SelectItem>
                <SelectItem value="urgent">عاجل</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* قائمة الطلبات */}
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <Card key={order.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg">{order.customerName}</h3>
                          <Badge className={`${getPriorityColor(order.priority)} text-white text-xs`}>
                            {getPriorityText(order.priority)}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                          <div className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {order.customerPhone}
                          </div>
                          {order.deliveryDate && (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(order.deliveryDate).toLocaleDateString('ar-SA')}
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {order.price} ر.س
                          </div>
                        </div>
                        
                        <p className="text-sm text-slate-500 line-clamp-2">
                          {order.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge className={`${getStatusColor(order.status)} text-white`}>
                        {getStatusText(order.status)}
                      </Badge>
                      
                      <div className="flex items-center gap-1">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedOrder(order)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>تفاصيل الطلب</DialogTitle>
                              <DialogDescription>
                                معلومات مفصلة عن الطلب
                              </DialogDescription>
                            </DialogHeader>
                            {selectedOrder && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-sm font-medium">اسم العميل</Label>
                                    <p className="text-sm">{selectedOrder.customerName}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">رقم الهاتف</Label>
                                    <p className="text-sm">{selectedOrder.customerPhone}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">نوع الطلب</Label>
                                    <p className="text-sm">{selectedOrder.orderType}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">السعر</Label>
                                    <p className="text-sm">{selectedOrder.price} ر.س</p>
                                  </div>
                                </div>
                                
                                {selectedOrder.customerAddress && (
                                  <div>
                                    <Label className="text-sm font-medium">العنوان</Label>
                                    <p className="text-sm">{selectedOrder.customerAddress}</p>
                                  </div>
                                )}
                                
                                <div>
                                  <Label className="text-sm font-medium">وصف الطلب</Label>
                                  <p className="text-sm">{selectedOrder.description}</p>
                                </div>
                                
                                {selectedOrder.images && selectedOrder.images.length > 0 && (
                                  <div>
                                    <Label className="text-sm font-medium">الصور المرفقة</Label>
                                    <div className="grid grid-cols-3 gap-2 mt-2">
                                      {selectedOrder.images.map((image, index) => (
                                        <img
                                          key={index}
                                          src={image || "/placeholder.svg"}
                                          alt={`صورة ${index + 1}`}
                                          className="w-full h-24 object-cover rounded border"
                                        />
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {selectedOrder.signature && (
                                  <div>
                                    <Label className="text-sm font-medium">التوقيع الإلكتروني</Label>
                                    <div className="mt-2">
                                      <SignatureViewer
                                        signature={selectedOrder.signature}
                                        customerName={selectedOrder.customerName}
                                        orderDate={selectedOrder.createdAt}
                                        orderId={selectedOrder.id}
                                      />
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        <Select
                          value={order.status}
                          onValueChange={(value) => updateOrderStatus(order.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">في الانتظار</SelectItem>
                            <SelectItem value="in-progress">قيد التنفيذ</SelectItem>
                            <SelectItem value="completed">مكتمل</SelectItem>
                            <SelectItem value="cancelled">ملغي</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteOrder(order.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-600 dark:text-slate-400 mb-2">
                  لا توجد طلبات
                </h3>
                <p className="text-slate-500">
                  {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all'
                    ? 'لا توجد طلبات تطابق معايير البحث'
                    : 'لم يتم إنشاء أي طلبات بعد'}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
