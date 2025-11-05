'use client'
import jsPDF from 'jspdf'
import { Download, Plus, Receipt, Trash2 } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

interface ReceiptItem {
  id: number
  description: string
  amount: number
}

export default function ReceiptGenerator() {
  const [businessName, setBusinessName] = useState('')
  const [receiptNumber, setReceiptNumber] = useState('0001')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [items, setItems] = useState<ReceiptItem[]>([
    { id: 1, description: '', amount: 0 }
  ])

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: '', amount: 0 }])
  }

  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id))
    }
  }

  const updateItem = (id: number, field: 'description' | 'amount', value: string | number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const total = items.reduce((sum, item) => sum + (item.amount || 0), 0)

  const generatePDF = () => {
    const doc = new jsPDF()
    
    doc.setFontSize(20)
    doc.text(businessName || 'Business Name', 105, 20, { align: 'center' })
    
    doc.setFontSize(16)
    doc.text('RECEIPT', 105, 35, { align: 'center' })
    
    doc.setFontSize(10)
    doc.text(`Receipt #: ${receiptNumber}`, 20, 50)
    doc.text(`Date: ${date}`, 20, 57)
    
    doc.line(20, 65, 190, 65)
    
    doc.setFontSize(11)
    doc.text('Description', 20, 75)
    doc.text('Amount', 160, 75, { align: 'right' })
    
    doc.line(20, 78, 190, 78)
    
    let yPos = 88
    items.forEach((item) => {
      if (item.description) {
        doc.setFontSize(10)
        doc.text(item.description.substring(0, 50), 20, yPos)
        doc.text(`$${item.amount.toFixed(2)}`, 180, yPos, { align: 'right' })
        yPos += 8
      }
    })
    
    doc.line(20, yPos + 2, 190, yPos + 2)
    
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('TOTAL', 20, yPos + 12)
    doc.text(`$${total.toFixed(2)}`, 180, yPos + 12, { align: 'right' })
    
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text('Thank you for your business!', 105, yPos + 30, { align: 'center' })
    
    doc.save(`receipt-${receiptNumber}.pdf`)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Receipt Details</h3>
            
            <div className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Business Name *</span>
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="input input-bordered"
                  placeholder="Your Business Name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Receipt #</span>
                  </label>
                  <input
                    type="text"
                    value={receiptNumber}
                    onChange={(e) => setReceiptNumber(e.target.value)}
                    className="input input-bordered"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Date</span>
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="input input-bordered"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Items</h3>
              <button
                onClick={addItem}
                className="btn btn-sm btn-primary gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Item
              </button>
            </div>
            
            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={item.id} className="flex gap-2">
                  <div className="form-control flex-1">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      className="input input-bordered input-sm"
                      placeholder="Item description"
                    />
                  </div>
                  <div className="form-control w-32">
                    <input
                      type="number"
                      value={item.amount || ''}
                      onChange={(e) => updateItem(item.id, 'amount', parseFloat(e.target.value) || 0)}
                      className="input input-bordered input-sm"
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                    />
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="btn btn-sm btn-ghost btn-square"
                    disabled={items.length === 1}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="divider"></div>

            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Preview</h3>
              <button
                onClick={generatePDF}
                className="btn btn-primary btn-sm gap-2"
                disabled={!businessName || items.every(i => !i.description)}
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-inner text-gray-900 min-h-96">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold mb-2">{businessName || 'Business Name'}</h1>
                <h2 className="text-xl">RECEIPT</h2>
              </div>
              
              <div className="mb-6 text-sm">
                <p>Receipt #: {receiptNumber}</p>
                <p>Date: {date}</p>
              </div>
              
              <div className="border-t border-b border-gray-300 py-4 mb-4">
                <div className="flex justify-between font-semibold mb-2">
                  <span>Description</span>
                  <span>Amount</span>
                </div>
                {items.map((item) => (
                  item.description && (
                    <div key={item.id} className="flex justify-between py-1">
                      <span>{item.description}</span>
                      <span>${item.amount.toFixed(2)}</span>
                    </div>
                  )
                ))}
              </div>
              
              <div className="flex justify-between text-lg font-bold mb-8">
                <span>TOTAL</span>
                <span>${total.toFixed(2)}</span>
              </div>
              
              <div className="text-center text-sm text-gray-600 mt-12">
                Thank you for your business!
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <div className="flex items-center gap-2 mb-2">
              <Receipt className="w-5 h-5" />
              <h3 className="text-lg font-bold">Quick Receipt</h3>
            </div>
            <p className="text-sm opacity-90">
              Create simple receipts for cash transactions, services, or small purchases. Download as PDF for easy printing or emailing.
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <TipJar />
      </div>
    </div>
  )
}

