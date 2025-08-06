'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PenTool, Download, Copy, Star, Trash2 } from 'lucide-react'

interface SignatureTemplate {
  id: string
  name: string
  signature: string
  category: 'formal' | 'casual' | 'artistic' | 'simple'
  isCustom?: boolean
  createdAt?: string
}

interface SignatureTemplatesProps {
  onSelectTemplate: (signature: string) => void
  onClose: () => void
}

export default function SignatureTemplates({ onSelectTemplate, onClose }: SignatureTemplatesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [customTemplates, setCustomTemplates] = useState<SignatureTemplate[]>([])

  // قوالب التوقيع المُعدة مسبقاً
  const predefinedTemplates: SignatureTemplate[] = [
    {
      id: '1',
      name: 'توقيع رسمي كلاسيكي',
      signature: '/placeholder.svg?height=100&width=300&text=توقيع+رسمي',
      category: 'formal'
    },
    {
      id: '2', 
      name: 'توقيع بسيط وأنيق',
      signature: '/placeholder.svg?height=100&width=300&text=توقيع+بسيط',
      category: 'simple'
    },
    {
      id: '3',
      name: 'توقيع فني مزخرف',
      signature: '/placeholder.svg?height=100&width=300&text=توقيع+فني',
      category: 'artistic'
    },
    {
      id: '4',
      name: 'توقيع غير رسمي',
      signature: '/placeholder.svg?height=100&width=300&text=توقيع+غير+رسمي',
      category: 'casual'
    }
  ]

  const allTemplates = [...predefinedTemplates, ...customTemplates]

  const filteredTemplates = selectedCategory === 'all' 
    ? allTemplates 
    : allTemplates.filter(template => template.category === selectedCategory)

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'formal': return 'رسمي'
      case 'casual': return 'غير رسمي'
      case 'artistic': return 'فني'
      case 'simple': return 'بسيط'
      default: return 'الكل'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'formal': return 'bg-blue-500'
      case 'casual': return 'bg-green-500'
      case 'artistic': return 'bg-purple-500'
      case 'simple': return 'bg-gray-500'
      default: return 'bg-blue-500'
    }
  }

  const handleSelectTemplate = (signature: string) => {
    onSelectTemplate(signature)
    onClose()
  }

  const saveAsTemplate = (signature: string, name: string) => {
    const newTemplate: SignatureTemplate = {
      id: Date.now().toString(),
      name,
      signature,
      category: 'simple',
      isCustom: true,
      createdAt: new Date().toISOString()
    }
    setCustomTemplates(prev => [...prev, newTemplate])
  }

  const deleteCustomTemplate = (id: string) => {
    setCustomTemplates(prev => prev.filter(template => template.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">قوالب التوقيع الجاهزة</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          اختر من مجموعة متنوعة من قوالب التوقيع المُعدة مسبقاً
        </p>
      </div>

      {/* فلترة حسب الفئة */}
      <div className="flex flex-wrap gap-2 justify-center">
        <Button
          variant={selectedCategory === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedCategory('all')}
        >
          الكل ({allTemplates.length})
        </Button>
        {['formal', 'simple', 'artistic', 'casual'].map(category => {
          const count = allTemplates.filter(t => t.category === category).length
          return (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {getCategoryName(category)} ({count})
            </Button>
          )
        })}
      </div>

      {/* قائمة القوالب */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{template.name}</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge className={`${getCategoryColor(template.category)} text-white text-xs`}>
                    {getCategoryName(template.category)}
                  </Badge>
                  {template.isCustom && (
                    <Badge variant="outline" className="text-xs">
                      مخصص
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              {/* معاينة التوقيع */}
              <div className="border rounded-lg p-3 bg-gray-50 dark:bg-gray-900 min-h-[80px] flex items-center justify-center">
                <img
                  src={template.signature || "/placeholder.svg"}
                  alt={template.name}
                  className="max-w-full h-16 object-contain"
                />
              </div>

              {/* معلومات إضافية */}
              {template.createdAt && (
                <p className="text-xs text-gray-500">
                  تم الإنشاء: {new Date(template.createdAt).toLocaleDateString('ar-SA')}
                </p>
              )}

              {/* أزرار الإجراءات */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleSelectTemplate(template.signature)}
                  className="flex-1 flex items-center gap-2"
                >
                  <Copy className="w-3 h-3" />
                  استخدام
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const link = document.createElement('a')
                    link.download = `${template.name}.png`
                    link.href = template.signature
                    link.click()
                  }}
                >
                  <Download className="w-3 h-3" />
                </Button>

                {template.isCustom && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteCustomTemplate(template.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-8">
          <PenTool className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-2">
            لا توجد قوالب
          </h3>
          <p className="text-gray-500">
            لا توجد قوالب في هذه الفئة حالياً
          </p>
        </div>
      )}

      {/* معلومات إضافية */}
      <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Star className="w-3 h-3 text-blue-600" />
            </div>
            <div className="space-y-2 text-sm">
              <h4 className="font-medium text-blue-800 dark:text-blue-200">
                نصائح لاستخدام القوالب:
              </h4>
              <ul className="space-y-1 text-blue-700 dark:text-blue-300">
                <li>• يمكنك تعديل أي قالب بعد اختياره</li>
                <li>• القوالب الرسمية مناسبة للمستندات المهمة</li>
                <li>• القوالب البسيطة سريعة وواضحة</li>
                <li>• يمكنك حفظ توقيعك المخصص كقالب جديد</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
