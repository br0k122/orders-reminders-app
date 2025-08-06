'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PenTool, Download, Eye, Calendar, User, FileText, Maximize2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface SignatureViewerProps {
  signature: string
  customerName?: string
  orderDate?: string
  orderId?: string | number
  className?: string
}

export default function SignatureViewer({ 
  signature, 
  customerName, 
  orderDate, 
  orderId,
  className = "" 
}: SignatureViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  const downloadSignature = () => {
    const link = document.createElement('a')
    link.download = `signature-${orderId || Date.now()}.png`
    link.href = signature
    link.click()
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return ''
    return new Date(dateString).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Card className={`signature-viewer ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <PenTool className="w-5 h-5 text-blue-600" />
            التوقيع الإلكتروني
          </CardTitle>
          <Badge variant="secondary" className="flex items-center gap-1">
            <FileText className="w-3 h-3" />
            موثق
          </Badge>
        </div>
        {(customerName || orderDate) && (
          <CardDescription className="space-y-1">
            {customerName && (
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4" />
                <span>العميل: {customerName}</span>
              </div>
            )}
            {orderDate && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4" />
                <span>تاريخ التوقيع: {formatDate(orderDate)}</span>
              </div>
            )}
          </CardDescription>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* معاينة التوقيع */}
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
          <img
            src={signature || "/placeholder.svg"}
            alt="التوقيع الإلكتروني"
            className="max-w-full h-32 object-contain mx-auto cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setIsFullscreen(true)}
          />
        </div>

        {/* معلومات التوقيع */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-1">
            <span className="font-medium text-gray-600 dark:text-gray-400">حالة التوقيع:</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-600">صالح وموثق</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <span className="font-medium text-gray-600 dark:text-gray-400">نوع الملف:</span>
            <span>PNG عالي الجودة</span>
          </div>
        </div>

        {/* أزرار الإجراءات */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFullscreen(true)}
            className="flex items-center gap-2"
          >
            <Maximize2 className="w-4 h-4" />
            عرض كامل
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={downloadSignature}
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            تحميل
          </Button>
        </div>

        {/* نافذة العرض الكامل */}
        <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PenTool className="w-5 h-5" />
                التوقيع الإلكتروني - عرض كامل
              </DialogTitle>
              <DialogDescription>
                {customerName && `توقيع العميل: ${customerName}`}
                {orderDate && ` - ${formatDate(orderDate)}`}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="border rounded-lg p-6 bg-white dark:bg-gray-900">
                <img
                  src={signature || "/placeholder.svg"}
                  alt="التوقيع الإلكتروني"
                  className="max-w-full max-h-96 object-contain mx-auto"
                />
              </div>
              
              {/* معلومات مفصلة */}
              <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    {customerName && (
                      <div>
                        <span className="font-medium text-blue-800 dark:text-blue-200">اسم العميل:</span>
                        <p className="text-blue-700 dark:text-blue-300">{customerName}</p>
                      </div>
                    )}
                    
                    {orderDate && (
                      <div>
                        <span className="font-medium text-blue-800 dark:text-blue-200">تاريخ التوقيع:</span>
                        <p className="text-blue-700 dark:text-blue-300">{formatDate(orderDate)}</p>
                      </div>
                    )}
                    
                    {orderId && (
                      <div>
                        <span className="font-medium text-blue-800 dark:text-blue-200">رقم الطلب:</span>
                        <p className="text-blue-700 dark:text-blue-300">#{orderId}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
              
              <div className="flex justify-end">
                <Button
                  onClick={downloadSignature}
                  className="flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  تحميل التوقيع
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
