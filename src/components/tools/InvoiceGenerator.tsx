'use client'
import { jsPDF } from 'jspdf'
import { Download, Plus, Printer, Trash2, Upload, X } from 'lucide-react'
import { useRef, useState } from 'react'
import TipJar from '../TipJar'

interface LineItem {
  id: string
  description: string
  quantity: number
  rate: number
}

interface InvoiceData {
  businessName: string
  businessAddress: string
  businessEmail: string
  businessPhone: string
  businessLogo: string
  clientName: string
  clientAddress: string
  clientEmail: string
  invoiceNumber: string
  invoiceDate: string
  dueDate: string
  paymentTerms: string
  lineItems: LineItem[]
  taxRate: number
  notes: string
}

export default function InvoiceGenerator() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>({
    businessName: '',
    businessAddress: '',
    businessEmail: '',
    businessPhone: '',
    businessLogo: '',
    clientName: '',
    clientAddress: '',
    clientEmail: '',
    invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    paymentTerms: 'Net 30',
    lineItems: [
      { id: '1', description: '', quantity: 1, rate: 0 }
    ],
    taxRate: 0,
    notes: ''
  })

  const [previewMode, setPreviewMode] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const invoiceRef = useRef<HTMLDivElement>(null)

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setInvoiceData({ ...invoiceData, businessLogo: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const removeLogo = () => {
    setInvoiceData({ ...invoiceData, businessLogo: '' })
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const addLineItem = () => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      rate: 0
    }
    setInvoiceData({
      ...invoiceData,
      lineItems: [...invoiceData.lineItems, newItem]
    })
  }

  const removeLineItem = (id: string) => {
    if (invoiceData.lineItems.length > 1) {
      setInvoiceData({
        ...invoiceData,
        lineItems: invoiceData.lineItems.filter(item => item.id !== id)
      })
    }
  }

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
    setInvoiceData({
      ...invoiceData,
      lineItems: invoiceData.lineItems.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    })
  }

  const calculateSubtotal = () => {
    return invoiceData.lineItems.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  }

  const calculateTax = () => {
    return calculateSubtotal() * (invoiceData.taxRate / 100)
  }

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax()
  }

  const generatePDF = () => {
    const pdf = new jsPDF()
    const pageWidth = pdf.internal.pageSize.getWidth()
    let yPos = 20

    if (invoiceData.businessLogo) {
      try {
        pdf.addImage(invoiceData.businessLogo, 'PNG', 15, yPos, 30, 30)
      } catch (e) {
        console.error('Error adding logo to PDF:', e)
      }
      yPos += 35
    }

    pdf.setFontSize(24)
    pdf.setFont('helvetica', 'bold')
    pdf.text('INVOICE', pageWidth - 15, 20, { align: 'right' })

    pdf.setFontSize(10)
    pdf.setFont('helvetica', 'bold')
    pdf.text('From:', 15, yPos)
    pdf.setFont('helvetica', 'normal')
    yPos += 6
    pdf.text(invoiceData.businessName || 'Your Business', 15, yPos)
    yPos += 5
    if (invoiceData.businessAddress) {
      const addressLines = pdf.splitTextToSize(invoiceData.businessAddress, 80)
      pdf.text(addressLines, 15, yPos)
      yPos += addressLines.length * 5
    }
    if (invoiceData.businessEmail) {
      pdf.text(invoiceData.businessEmail, 15, yPos)
      yPos += 5
    }
    if (invoiceData.businessPhone) {
      pdf.text(invoiceData.businessPhone, 15, yPos)
      yPos += 5
    }

    let rightYPos = invoiceData.businessLogo ? 60 : 35
    pdf.setFont('helvetica', 'bold')
    pdf.text('Invoice #:', pageWidth - 80, rightYPos)
    pdf.setFont('helvetica', 'normal')
    pdf.text(invoiceData.invoiceNumber, pageWidth - 15, rightYPos, { align: 'right' })
    rightYPos += 6
    pdf.setFont('helvetica', 'bold')
    pdf.text('Date:', pageWidth - 80, rightYPos)
    pdf.setFont('helvetica', 'normal')
    pdf.text(invoiceData.invoiceDate, pageWidth - 15, rightYPos, { align: 'right' })
    rightYPos += 6
    pdf.setFont('helvetica', 'bold')
    pdf.text('Due Date:', pageWidth - 80, rightYPos)
    pdf.setFont('helvetica', 'normal')
    pdf.text(invoiceData.dueDate, pageWidth - 15, rightYPos, { align: 'right' })

    yPos += 10
    pdf.setFont('helvetica', 'bold')
    pdf.text('Bill To:', 15, yPos)
    pdf.setFont('helvetica', 'normal')
    yPos += 6
    pdf.text(invoiceData.clientName || 'Client Name', 15, yPos)
    yPos += 5
    if (invoiceData.clientAddress) {
      const clientAddressLines = pdf.splitTextToSize(invoiceData.clientAddress, 80)
      pdf.text(clientAddressLines, 15, yPos)
      yPos += clientAddressLines.length * 5
    }
    if (invoiceData.clientEmail) {
      pdf.text(invoiceData.clientEmail, 15, yPos)
      yPos += 5
    }

    yPos += 15

    pdf.setFont('helvetica', 'bold')
    pdf.setFillColor(59, 130, 246)
    pdf.rect(15, yPos, pageWidth - 30, 8, 'F')
    pdf.setTextColor(255, 255, 255)
    pdf.text('Description', 20, yPos + 5.5)
    pdf.text('Qty', pageWidth - 85, yPos + 5.5, { align: 'center' })
    pdf.text('Rate', pageWidth - 60, yPos + 5.5, { align: 'center' })
    pdf.text('Amount', pageWidth - 20, yPos + 5.5, { align: 'right' })
    yPos += 10

    pdf.setTextColor(0, 0, 0)
    pdf.setFont('helvetica', 'normal')

    invoiceData.lineItems.forEach((item) => {
      if (yPos > 250) {
        pdf.addPage()
        yPos = 20
      }

      const amount = item.quantity * item.rate
      const descLines = pdf.splitTextToSize(item.description || 'Item', 100)
      pdf.text(descLines, 20, yPos + 5)
      pdf.text(item.quantity.toString(), pageWidth - 85, yPos + 5, { align: 'center' })
      pdf.text(`$${item.rate.toFixed(2)}`, pageWidth - 60, yPos + 5, { align: 'center' })
      pdf.text(`$${amount.toFixed(2)}`, pageWidth - 20, yPos + 5, { align: 'right' })
      yPos += Math.max(descLines.length * 5, 8)
    })

    yPos += 10
    const subtotal = calculateSubtotal()
    const tax = calculateTax()
    const total = calculateTotal()

    pdf.setFont('helvetica', 'bold')
    pdf.text('Subtotal:', pageWidth - 60, yPos)
    pdf.setFont('helvetica', 'normal')
    pdf.text(`$${subtotal.toFixed(2)}`, pageWidth - 20, yPos, { align: 'right' })
    yPos += 6

    if (invoiceData.taxRate > 0) {
      pdf.setFont('helvetica', 'bold')
      pdf.text(`Tax (${invoiceData.taxRate}%):`, pageWidth - 60, yPos)
      pdf.setFont('helvetica', 'normal')
      pdf.text(`$${tax.toFixed(2)}`, pageWidth - 20, yPos, { align: 'right' })
      yPos += 6
    }

    pdf.setFontSize(12)
    pdf.setFont('helvetica', 'bold')
    pdf.text('Total:', pageWidth - 60, yPos)
    pdf.text(`$${total.toFixed(2)}`, pageWidth - 20, yPos, { align: 'right' })

    if (invoiceData.notes) {
      yPos += 15
      pdf.setFontSize(10)
      pdf.setFont('helvetica', 'bold')
      pdf.text('Notes:', 15, yPos)
      yPos += 6
      pdf.setFont('helvetica', 'normal')
      const notesLines = pdf.splitTextToSize(invoiceData.notes, pageWidth - 30)
      pdf.text(notesLines, 15, yPos)
    }

    pdf.save(`invoice-${invoiceData.invoiceNumber}.pdf`)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-4 justify-end print:hidden">
        <button
          onClick={() => setPreviewMode(!previewMode)}
          className="btn btn-outline btn-sm"
        >
          {previewMode ? 'Edit Mode' : 'Preview Mode'}
        </button>
      </div>

      <div className={`grid ${previewMode ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'} gap-6`}>
        {!previewMode && (
          <div className="space-y-6">
            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4">Your Business Information</h3>
                
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Business Logo</span>
                  </label>
                  {invoiceData.businessLogo ? (
                    <div className="relative w-32 h-32 mb-2">
                      <img 
                        src={invoiceData.businessLogo} 
                        alt="Business Logo" 
                        className="w-full h-full object-contain rounded-lg border border-base-300"
                      />
                      <button
                        onClick={removeLogo}
                        className="btn btn-circle btn-xs btn-error absolute -top-2 -right-2"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="btn btn-outline btn-sm gap-2"
                      >
                        <Upload className="w-4 h-4" />
                        Upload Logo
                      </button>
                    </div>
                  )}
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Business Name *</span>
                  </label>
                  <input
                    type="text"
                    value={invoiceData.businessName}
                    onChange={(e) => setInvoiceData({ ...invoiceData, businessName: e.target.value })}
                    className="input input-bordered"
                    placeholder="Your Company Name"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Address</span>
                  </label>
                  <textarea
                    value={invoiceData.businessAddress}
                    onChange={(e) => setInvoiceData({ ...invoiceData, businessAddress: e.target.value })}
                    className="textarea textarea-bordered"
                    placeholder="123 Business St, City, State 12345"
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input
                      type="email"
                      value={invoiceData.businessEmail}
                      onChange={(e) => setInvoiceData({ ...invoiceData, businessEmail: e.target.value })}
                      className="input input-bordered"
                      placeholder="hello@business.com"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Phone</span>
                    </label>
                    <input
                      type="tel"
                      value={invoiceData.businessPhone}
                      onChange={(e) => setInvoiceData({ ...invoiceData, businessPhone: e.target.value })}
                      className="input input-bordered"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4">Client Information</h3>
                
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Client Name *</span>
                  </label>
                  <input
                    type="text"
                    value={invoiceData.clientName}
                    onChange={(e) => setInvoiceData({ ...invoiceData, clientName: e.target.value })}
                    className="input input-bordered"
                    placeholder="Client Company Name"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Address</span>
                  </label>
                  <textarea
                    value={invoiceData.clientAddress}
                    onChange={(e) => setInvoiceData({ ...invoiceData, clientAddress: e.target.value })}
                    className="textarea textarea-bordered"
                    placeholder="456 Client Ave, City, State 67890"
                    rows={2}
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input
                    type="email"
                    value={invoiceData.clientEmail}
                    onChange={(e) => setInvoiceData({ ...invoiceData, clientEmail: e.target.value })}
                    className="input input-bordered"
                    placeholder="client@email.com"
                  />
                </div>
              </div>
            </div>

            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4">Invoice Details</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Invoice Number</span>
                    </label>
                    <input
                      type="text"
                      value={invoiceData.invoiceNumber}
                      onChange={(e) => setInvoiceData({ ...invoiceData, invoiceNumber: e.target.value })}
                      className="input input-bordered"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Payment Terms</span>
                    </label>
                    <select
                      value={invoiceData.paymentTerms}
                      onChange={(e) => setInvoiceData({ ...invoiceData, paymentTerms: e.target.value })}
                      className="select select-bordered"
                    >
                      <option>Due on Receipt</option>
                      <option>Net 15</option>
                      <option>Net 30</option>
                      <option>Net 60</option>
                      <option>Net 90</option>
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Invoice Date</span>
                    </label>
                    <input
                      type="date"
                      value={invoiceData.invoiceDate}
                      onChange={(e) => setInvoiceData({ ...invoiceData, invoiceDate: e.target.value })}
                      className="input input-bordered"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Due Date</span>
                    </label>
                    <input
                      type="date"
                      value={invoiceData.dueDate}
                      onChange={(e) => setInvoiceData({ ...invoiceData, dueDate: e.target.value })}
                      className="input input-bordered"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">Line Items</h3>
                  <button onClick={addLineItem} className="btn btn-primary btn-sm gap-2">
                    <Plus className="w-4 h-4" />
                    Add Item
                  </button>
                </div>

                <div className="space-y-4">
                  {invoiceData.lineItems.map((item, index) => (
                    <div key={item.id} className="card bg-base-100 dark:bg-base-200 shadow">
                      <div className="card-body p-4">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-semibold">Item {index + 1}</span>
                          {invoiceData.lineItems.length > 1 && (
                            <button
                              onClick={() => removeLineItem(item.id)}
                              className="btn btn-ghost btn-xs btn-circle text-error"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        
                        <div className="form-control">
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                            className="input input-bordered input-sm"
                            placeholder="Description of service or product"
                          />
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="form-control">
                            <label className="label py-1">
                              <span className="label-text text-xs">Quantity</span>
                            </label>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateLineItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                              className="input input-bordered input-sm"
                              min="0"
                              step="0.01"
                            />
                          </div>

                          <div className="form-control">
                            <label className="label py-1">
                              <span className="label-text text-xs">Rate ($)</span>
                            </label>
                            <input
                              type="number"
                              value={item.rate}
                              onChange={(e) => updateLineItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                              className="input input-bordered input-sm"
                              min="0"
                              step="0.01"
                            />
                          </div>

                          <div className="form-control">
                            <label className="label py-1">
                              <span className="label-text text-xs">Amount</span>
                            </label>
                            <input
                              type="text"
                              value={`$${(item.quantity * item.rate).toFixed(2)}`}
                              className="input input-bordered input-sm"
                              disabled
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="divider"></div>

                <div className="form-control w-32">
                  <label className="label">
                    <span className="label-text">Tax Rate (%)</span>
                  </label>
                  <input
                    type="number"
                    value={invoiceData.taxRate}
                    onChange={(e) => setInvoiceData({ ...invoiceData, taxRate: parseFloat(e.target.value) || 0 })}
                    className="input input-bordered input-sm"
                    min="0"
                    max="100"
                    step="0.01"
                  />
                </div>

                <div className="bg-base-100 dark:bg-base-200 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span className="font-semibold">${calculateSubtotal().toFixed(2)}</span>
                  </div>
                  {invoiceData.taxRate > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>Tax ({invoiceData.taxRate}%):</span>
                      <span className="font-semibold">${calculateTax().toFixed(2)}</span>
                    </div>
                  )}
                  <div className="divider my-1"></div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-primary">${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4">Additional Notes</h3>
                <div className="form-control">
                  <textarea
                    value={invoiceData.notes}
                    onChange={(e) => setInvoiceData({ ...invoiceData, notes: e.target.value })}
                    className="textarea textarea-bordered"
                    placeholder="Payment instructions, terms and conditions, thank you message, etc."
                    rows={4}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={previewMode ? 'max-w-4xl mx-auto w-full' : ''}>
          <div className="sticky top-4">
            <div className="card bg-white shadow-2xl print:shadow-none" ref={invoiceRef}>
              <div className="card-body p-8 print:p-12">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    {invoiceData.businessLogo && (
                      <img 
                        src={invoiceData.businessLogo} 
                        alt="Logo" 
                        className="w-24 h-24 object-contain mb-4"
                      />
                    )}
                    <h2 className="text-3xl font-bold text-gray-800">INVOICE</h2>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Invoice #: <span className="font-semibold text-gray-800">{invoiceData.invoiceNumber}</span></p>
                    <p className="text-sm text-gray-600">Date: <span className="font-semibold text-gray-800">{invoiceData.invoiceDate}</span></p>
                    <p className="text-sm text-gray-600">Due: <span className="font-semibold text-gray-800">{invoiceData.dueDate}</span></p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">From:</h3>
                    <p className="font-semibold text-gray-900">{invoiceData.businessName || 'Your Business'}</p>
                    {invoiceData.businessAddress && (
                      <p className="text-sm text-gray-600 whitespace-pre-line">{invoiceData.businessAddress}</p>
                    )}
                    {invoiceData.businessEmail && (
                      <p className="text-sm text-gray-600">{invoiceData.businessEmail}</p>
                    )}
                    {invoiceData.businessPhone && (
                      <p className="text-sm text-gray-600">{invoiceData.businessPhone}</p>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Bill To:</h3>
                    <p className="font-semibold text-gray-900">{invoiceData.clientName || 'Client Name'}</p>
                    {invoiceData.clientAddress && (
                      <p className="text-sm text-gray-600 whitespace-pre-line">{invoiceData.clientAddress}</p>
                    )}
                    {invoiceData.clientEmail && (
                      <p className="text-sm text-gray-600">{invoiceData.clientEmail}</p>
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto mb-6">
                  <table className="table w-full">
                    <thead>
                      <tr className="bg-blue-500 text-white">
                        <th className="text-left">Description</th>
                        <th className="text-center">Qty</th>
                        <th className="text-center">Rate</th>
                        <th className="text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoiceData.lineItems.map((item) => (
                        <tr key={item.id} className="border-b border-gray-200">
                          <td className="text-gray-800">{item.description || 'Item'}</td>
                          <td className="text-center text-gray-800">{item.quantity}</td>
                          <td className="text-center text-gray-800">${item.rate.toFixed(2)}</td>
                          <td className="text-right text-gray-800">${(item.quantity * item.rate).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end mb-6">
                  <div className="w-64 space-y-2">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal:</span>
                      <span className="font-semibold">${calculateSubtotal().toFixed(2)}</span>
                    </div>
                    {invoiceData.taxRate > 0 && (
                      <div className="flex justify-between text-gray-700">
                        <span>Tax ({invoiceData.taxRate}%):</span>
                        <span className="font-semibold">${calculateTax().toFixed(2)}</span>
                      </div>
                    )}
                    <div className="divider my-1"></div>
                    <div className="flex justify-between text-xl font-bold text-gray-900">
                      <span>Total:</span>
                      <span className="text-blue-600">${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {invoiceData.notes && (
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="font-bold text-gray-800 mb-2">Notes:</h4>
                    <p className="text-sm text-gray-600 whitespace-pre-line">{invoiceData.notes}</p>
                  </div>
                )}

                <div className="flex gap-4 mt-6 print:hidden">
                  <button onClick={generatePDF} className="btn btn-primary gap-2 flex-1">
                    <Download className="w-4 h-4" />
                    Download PDF
                  </button>
                  <button onClick={handlePrint} className="btn btn-outline gap-2 flex-1">
                    <Printer className="w-4 h-4" />
                    Print
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <TipJar />
      </div>
    </div>
  )
}

