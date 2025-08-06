'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Search, Calendar, Clock, Eye, Edit, Trash2, CheckCircle, AlertCircle } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function RemindersList({ reminders, onUpdateReminders }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedReminder, setSelectedReminder] = useState(null)

  const filteredReminders = reminders.filter(reminder => {
    const matchesSearch = reminder.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (reminder.description && reminder.description.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = categoryFilter === 'all' || reminder.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || reminder.status === statusFilter
    
    return matchesSearch && matchesCategory && matchesStatus
  })

  const updateReminderStatus = (reminderId, newStatus) => {
    const updatedReminders = reminders.map(reminder =>
      reminder.id === reminderId ? { ...reminder, status: newStatus } : reminder
    )
    onUpdateReminders(updatedReminders)
  }

  const deleteReminder = (reminderId) => {
    const updatedReminders = reminders.filter(reminder => reminder.id !== reminderId)
    onUpdateReminders(updatedReminders)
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

  const getCategoryText = (category) => {
    switch (category) {
      case 'work': return 'عمل'
      case 'personal': return 'شخصي'
      case 'health': return 'صحة'
      case 'finance': return 'مالية'
      case 'family': return 'عائلة'
      default: return 'أخرى'
    }
  }

  const formatDateTime = (timestamp) => {
    if (!timestamp) return ''
    const date = new Date(timestamp)
    return date.toLocaleString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const isOverdue = (timestamp) => {
    if (!timestamp) return false
    return new Date(timestamp) < new Date()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            قائمة التذكيرات
          </CardTitle>
          <CardDescription>
            إدارة وتتبع جميع التذكيرات والمواعيد
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* أدوات البحث والفلترة */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="البحث في التذكيرات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="فلترة حسب التصنيف" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع التصنيفات</SelectItem>
                <SelectItem value="work">عمل</SelectItem>
                <SelectItem value="personal">شخصي</SelectItem>
                <SelectItem value="health">صحة</SelectItem>
                <SelectItem value="finance">مالية</SelectItem>
                <SelectItem value="family">عائلة</SelectItem>
                <SelectItem value="other">أخرى</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="فلترة حسب الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="active">نشط</SelectItem>
                <SelectItem value="completed">مكتمل</SelectItem>
                <SelectItem value="cancelled">ملغي</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* قائمة التذكيرات */}
          <div className="space-y-4">
            {filteredReminders.map((reminder) => (
              <Card key={reminder.id} className={`hover:shadow-md transition-shadow ${
                isOverdue(reminder.notificationTime) && reminder.status === 'active' 
                  ? 'border-red-200 bg-red-50 dark:bg-red-950' 
                  : ''
              }`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        reminder.status === 'completed' 
                          ? 'bg-green-100 dark:bg-green-900' 
                          : isOverdue(reminder.notificationTime) && reminder.status === 'active'
                          ? 'bg-red-100 dark:bg-red-900'
                          : 'bg-orange-100 dark:bg-orange-900'
                      }`}>
                        {reminder.status === 'completed' ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : isOverdue(reminder.notificationTime) && reminder.status === 'active' ? (
                          <AlertCircle className="w-6 h-6 text-red-600" />
                        ) : (
                          <Bell className="w-6 h-6 text-orange-600" />
                        )}
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg">{reminder.title}</h3>
                          <Badge className={`${getPriorityColor(reminder.priority)} text-white text-xs`}>
                            {getPriorityText(reminder.priority)}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {getCategoryText(reminder.category)}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                          {reminder.notificationTime && (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {formatDateTime(reminder.notificationTime)}
                            </div>
                          )}
                          {reminder.repeat !== 'none' && (
                            <Badge variant="secondary" className="text-xs">
                              {reminder.repeat === 'daily' ? 'يومي' :
                               reminder.repeat === 'weekly' ? 'أسبوعي' :
                               reminder.repeat === 'monthly' ? 'شهري' :
                               reminder.repeat === 'yearly' ? 'سنوي' : ''}
                            </Badge>
                          )}
                        </div>
                        
                        {reminder.description && (
                          <p className="text-sm text-slate-500 line-clamp-2">
                            {reminder.description}
                          </p>
                        )}

                        {isOverdue(reminder.notificationTime) && reminder.status === 'active' && (
                          <Badge variant="destructive" className="text-xs">
                            متأخر
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge className={
                        reminder.status === 'completed' 
                          ? 'bg-green-500 text-white'
                          : reminder.status === 'cancelled'
                          ? 'bg-red-500 text-white'
                          : 'bg-blue-500 text-white'
                      }>
                        {reminder.status === 'completed' ? 'مكتمل' :
                         reminder.status === 'cancelled' ? 'ملغي' : 'نشط'}
                      </Badge>
                      
                      <div className="flex items-center gap-1">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedReminder(reminder)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>تفاصيل التذكير</DialogTitle>
                              <DialogDescription>
                                معلومات مفصلة عن التذكير
                              </DialogDescription>
                            </DialogHeader>
                            {selectedReminder && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-sm font-medium">العنوان</Label>
                                    <p className="text-sm">{selectedReminder.title}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">التصنيف</Label>
                                    <p className="text-sm">{getCategoryText(selectedReminder.category)}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">الأولوية</Label>
                                    <p className="text-sm">{getPriorityText(selectedReminder.priority)}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">التكرار</Label>
                                    <p className="text-sm">
                                      {selectedReminder.repeat === 'none' ? 'بدون تكرار' :
                                       selectedReminder.repeat === 'daily' ? 'يومي' :
                                       selectedReminder.repeat === 'weekly' ? 'أسبوعي' :
                                       selectedReminder.repeat === 'monthly' ? 'شهري' :
                                       selectedReminder.repeat === 'yearly' ? 'سنوي' : ''}
                                    </p>
                                  </div>
                                </div>
                                
                                {selectedReminder.notificationTime && (
                                  <div>
                                    <Label className="text-sm font-medium">وقت التذكير</Label>
                                    <p className="text-sm">{formatDateTime(selectedReminder.notificationTime)}</p>
                                  </div>
                                )}
                                
                                {selectedReminder.description && (
                                  <div>
                                    <Label className="text-sm font-medium">الوصف</Label>
                                    <p className="text-sm">{selectedReminder.description}</p>
                                  </div>
                                )}
                                
                                {selectedReminder.image && (
                                  <div>
                                    <Label className="text-sm font-medium">الصورة المرفقة</Label>
                                    <img
                                      src={selectedReminder.image || "/placeholder.svg"}
                                      alt="صورة التذكير"
                                      className="w-full max-w-sm h-48 object-cover rounded border mt-2"
                                    />
                                  </div>
                                )}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        {reminder.status === 'active' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateReminderStatus(reminder.id, 'completed')}
                            className="text-green-600 hover:text-green-700 hover:bg-green-50"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteReminder(reminder.id)}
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

            {filteredReminders.length === 0 && (
              <div className="text-center py-12">
                <Bell className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-600 dark:text-slate-400 mb-2">
                  لا توجد تذكيرات
                </h3>
                <p className="text-slate-500">
                  {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
                    ? 'لا توجد تذكيرات تطابق معايير البحث'
                    : 'لم يتم إنشاء أي تذكيرات بعد'}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
