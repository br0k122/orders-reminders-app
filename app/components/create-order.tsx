'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Package, User, Phone, MapPin, Camera, QrCode, DollarSign, Calendar, PenTool, CheckCircle } from 'lucide-react'
import SignaturePad from './signature-pad'

export default function CreateOrder({ onCreateOrder }) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    orderType: '',
    description: '',
    price: '',
    deliveryDate: '',
    priority: 'normal',
    images: [],
    signature: null,
    location: null
  })

  const [errors, setErrors] = useState({})
  const [isSignaturePadOpen, setIsSignaturePadOpen] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'اسم العميل مطلوب'
    }
    
    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'رقم الهاتف مطلوب'
    } else if (!/^[0-9+\-\s()]+$/.test(formData.customerPhone)) {
      newErrors.customerPhone = 'رقم الهاتف غير صحيح'
    }
    
    if (!formData.orderType) {
      newErrors.orderType = 'نوع الطلب مطلوب'
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'وصف الطلب مطلوب'
    }
    
    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'السعر مطلوب ويجب أن يكون أكبر من صفر'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    onCreateOrder(formData)
    
    // إعادة تعيين النموذج
    setFormData({
      customerName: '',
      customerPhone: '',
      customerAddress: '',
      orderType: '',
      description: '',
      price: '',
      deliveryDate: '',
      priority: 'normal',
      images: [],
      signature: null,
      location: null
    })
    setErrors({})
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, e.target.result]
        }))
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const handleLocationCapture = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
          }))
        },
        (error) => {
          console.error('خطأ في الحصول على الموقع:', error)
        }
      )
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500'
      case 'important': return 'bg-orange-500'
      default: return 'bg-blue-500'
    }
  }

  const handleSignatureSave = (signatureData: string) => {
    setFormData(prev => ({ ...prev, signature: signatureData }))
    setIsSignaturePadOpen(false)
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5 text-blue-600" />
          إنشاء طلب جديد
        </CardTitle>
        <CardDescription>
          أضف طلب جديد مع جميع التفاصيل والمرفقات المطلوبة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* معلومات العميل */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <User className="w-4 h-4" />
                معلومات العميل
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">اسم العميل *</Label>
                  <Input
                    id="customerName"
                    value={formData.customerName}
                    onChange={(e) => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
                    placeholder="أدخل اسم العميل"
                    className={errors.customerName ? 'border-red-500' : ''}
                  />
                  {errors.customerName && <p className="text-red-500 text-sm">{errors.customerName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customerPhone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    رقم الهاتف *
                  </Label>
                  <Input
                    id="customerPhone"
                    value={formData.customerPhone}
                    onChange={(e) => setFormData(prev => ({ ...prev, customerPhone: e.target.value }))}
                    placeholder="أدخل رقم الهاتف"
                    className={errors.customerPhone ? 'border-red-500' : ''}
                  />
                  {errors.customerPhone && <p className="text-red-500 text-sm">{errors.customerPhone}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customerAddress" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    العنوان
                  </Label>
                  <Textarea
                    id="customerAddress"
                    value={formData.customerAddress}
                    onChange={(e) => setFormData(prev => ({ ...prev, customerAddress: e.target.value }))}
                    placeholder="أدخل عنوان العميل"
                    rows={2}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleLocationCapture}
                    className="w-full"
                  >
                    <MapPin className="w-4 h-4 ml-2" />
                    تحديد الموقع الحالي
                  </Button>
                  {formData.location && (
                    <Badge variant="secondary" className="w-full justify-center">
                      تم تحديد الموقع: {formData.location.lat.toFixed(4)}, {formData.location.lng.toFixed(4)}
                    </Badge>
                  )}
                </div>
              </div>
            </Card>

            {/* تفاصيل الطلب */}
            <Card className="p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Package className="w-4 h-4" />
                تفاصيل الطلب
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>نوع الطلب *</Label>
                  <Select
                    value={formData.orderType}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, orderType: value }))}
                  >
                    <SelectTrigger className={errors.orderType ? 'border-red-500' : ''}>
                      <SelectValue placeholder="اختر نوع الطلب" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="repair">إصلاح</SelectItem>
                      <SelectItem value="maintenance">صيانة</SelectItem>
                      <SelectItem value="installation">تركيب</SelectItem>
                      <SelectItem value="consultation">استشارة</SelectItem>
                      <SelectItem value="delivery">توصيل</SelectItem>
                      <SelectItem value="other">أخرى</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.orderType && <p className="text-red-500 text-sm">{errors.orderType}</p>}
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

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price" className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      السعر *
                    </Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="0.00"
                      className={errors.price ? 'border-red-500' : ''}
                    />
                    {errors.price && <p className="text-red-500 text-sm">{errors.price}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deliveryDate" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      تاريخ التسليم
                    </Label>
                    <Input
                      id="deliveryDate"
                      type="date"
                      value={formData.deliveryDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, deliveryDate: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* وصف الطلب */}
          <div className="space-y-2">
            <Label htmlFor="description">وصف الطلب *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="أدخل وصف مفصل للطلب"
              rows={4}
              className={errors.description ? 'border-red-500' : ''}
            />
            {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
          </div>

          {/* رفع الصور */}
          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <Camera className="w-4 h-4" />
              صور الطلب
            </Label>
            <Input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="file:ml-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            
            {formData.images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`صورة ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 left-2 w-6 h-6 p-0"
                      onClick={() => removeImage(index)}
                    >
                      ×
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* التوقيع الإلكتروني */}
          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <PenTool className="w-4 h-4" />
              التوقيع الإلكتروني
            </Label>
            
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsSignaturePadOpen(true)}
                className="flex items-center gap-2"
              >
                <PenTool className="w-4 h-4" />
                {formData.signature ? 'تعديل التوقيع' : 'إضافة التوقيع'}
              </Button>
              
              {formData.signature && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setFormData(prev => ({ ...prev, signature: null }))}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  حذف التوقيع
                </Button>
              )}
            </div>
            
            {formData.signature && (
              <Card className="p-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">معاينة التوقيع:</Label>
                  <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                    <img
                      src={formData.signature || "/placeholder.svg"}
                      alt="التوقيع الإلكتروني"
                      className="max-w-full h-32 object-contain mx-auto"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    تم حفظ التوقيع بنجاح
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* أزرار الإجراءات */}
          <div className="flex gap-4 pt-6">
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
              <Package className="w-4 h-4 ml-2" />
              إنشاء الطلب
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData({
                  customerName: '',
                  customerPhone: '',
                  customerAddress: '',
                  orderType: '',
                  description: '',
                  price: '',
                  deliveryDate: '',
                  priority: 'normal',
                  images: [],
                  signature: null,
                  location: null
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

{/* نافذة التوقيع الإلكتروني */}
<SignaturePad
  isOpen={isSignaturePadOpen}
  onClose={() => setIsSignaturePadOpen(false)}
  onSave={handleSignatureSave}
  initialSignature={formData.signature}
/>
