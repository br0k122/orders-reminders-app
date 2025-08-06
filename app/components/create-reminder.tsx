'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Calendar, Clock, Bell, ImageIcon, Repeat } from 'lucide-react'
import { Badge } from "@/components/ui/badge"

export default function CreateReminder({ onCreateReminder }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    category: '',
    priority: 'normal',
    repeat: 'none',
    soundNotification: true,
    image: null
  })

  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'عنوان التذكير مطلوب'
    }
    
    if (!formData.date) {
      newErrors.date = 'تاريخ التذكير مطلوب'
    }
    
    if (!formData.time) {
      newErrors.time = 'وقت التذكير مطلوب'
    }
    
    if (!formData.category) {
      newErrors.category = 'تصنيف التذكير مطلوب'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const reminderData = {
      ...formData,
      notificationTime: new Date(`${formData.date}T${formData.time}`).getTime()
    }

    onCreateReminder(reminderData)
    
    // إعادة تعيين النموذج
    setFormData({
      title: '',
      description: '',
      date: '',
      time: '',
      category: '',
      priority: 'normal',
      repeat: 'none',
      soundNotification: true,
      image: null
    })
    setErrors({})
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setFormData(prev => ({ ...prev, image: e.target.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500'
      case 'important': return 'bg-orange-500'
      default: return 'bg-blue-500'
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-orange-500" />
          إنشاء تذكير جديد
        </CardTitle>
        <CardDescription>
          أضف تذكير جديد مع إعدادات متقدمة للإشعارات والتكرار
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* عنوان التذكير */}
          <div className="space-y-2">
            <Label htmlFor="title">عنوان التذكير *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="أدخل عنوان التذكير"
              className={errors.title ? 'border-red-500' : ''}
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
          </div>

          {/* الوصف */}
          <div className="space-y-2">
            <Label htmlFor="description">الوصف</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="أدخل وصف التذكير (اختياري)"
              rows={3}
            />
          </div>

          {/* التاريخ والوقت */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                التاريخ *
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                className={errors.date ? 'border-red-500' : ''}
              />
              {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                الوقت *
              </Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                className={errors.time ? 'border-red-500' : ''}
              />
              {errors.time && <p className="text-red-500 text-sm">{errors.time}</p>}
            </div>
          </div>

          {/* التصنيف والأولوية */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>التصنيف *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
              >
                <SelectTrigger className={errors.category ? 'border-red-500' : ''}>
                  <SelectValue placeholder="اختر التصنيف" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="work">عمل</SelectItem>
                  <SelectItem value="personal">شخصي</SelectItem>
                  <SelectItem value="health">صحة</SelectItem>
                  <SelectItem value="finance">مالية</SelectItem>
                  <SelectItem value="family">عائلة</SelectItem>
                  <SelectItem value="other">أخرى</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
            </div>

            <div className="space-y-2">
              <Label>الأولوية</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor('normal')}`}></div>
                      عادي
                    </div>
                  </SelectItem>
                  <SelectItem value="important">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor('important')}`}></div>
                      مهم
                    </div>
                  </SelectItem>
                  <SelectItem value="urgent">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor('urgent')}`}></div>
                      عاجل
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* التكرار */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Repeat className="w-4 h-4" />
              تكرار التذكير
            </Label>
            <Select
              value={formData.repeat}
              onValueChange={(value) => setFormData(prev => ({ ...prev, repeat: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">بدون تكرار</SelectItem>
                <SelectItem value="daily">يومي</SelectItem>
                <SelectItem value="weekly">أسبوعي</SelectItem>
                <SelectItem value="monthly">شهري</SelectItem>
                <SelectItem value="yearly">سنوي</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* رفع صورة */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              إرفاق صورة (اختياري)
            </Label>
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="file:ml-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {formData.image && (
              <div className="mt-2">
                <img
                  src={formData.image || "/placeholder.svg"}
                  alt="معاينة الصورة"
                  className="w-32 h-32 object-cover rounded-lg border"
                />
              </div>
            )}
          </div>

          {/* إعدادات الإشعار */}
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div className="space-y-1">
              <Label className="text-sm font-medium">الإشعار الصوتي</Label>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                تشغيل صوت عند وصول التذكير
              </p>
            </div>
            <Switch
              checked={formData.soundNotification}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, soundNotification: checked }))}
            />
          </div>

          {/* أزرار الإجراءات */}
          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
              <Bell className="w-4 h-4 ml-2" />
              إنشاء التذكير
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData({
                  title: '',
                  description: '',
                  date: '',
                  time: '',
                  category: '',
                  priority: 'normal',
                  repeat: 'none',
                  soundNotification: true,
                  image: null
                })
                setErrors({})
              }}
            >
              إعادة تعيين
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
