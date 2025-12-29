'use client'

import { useState } from 'react'
import { Phone, Upload, Play, Pause, Download, Volume2 } from 'lucide-react'

interface Contact {
  name: string
  phone: string
  status: 'pending' | 'calling' | 'completed' | 'failed'
}

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [currentCall, setCurrentCall] = useState<number>(-1)
  const [bulkPhones, setBulkPhones] = useState('')

  const products = [
    {
      name: 'A2 गाय का देसी घी',
      price: '₹600-1800',
      benefits: 'शुद्ध, पारंपरिक बिलोना विधि से बना'
    },
    {
      name: 'गोमूत्र अर्क',
      price: '₹80-350',
      benefits: 'आयुर्वेदिक उपयोग के लिए शुद्ध'
    },
    {
      name: 'पंचगव्य',
      price: '₹70-300',
      benefits: 'पांच गौ उत्पादों का मिश्रण'
    },
    {
      name: 'गोबर केक/उपले',
      price: '₹45-180',
      benefits: 'हवन और पूजा के लिए'
    }
  ]

  const hindiScript = `
नमस्ते!
मैं गौ ऑर्गेनिक्स से बोल रही हूं।

हम 100% प्रामाणिक और शुद्ध गाय आधारित उत्पाद प्रदान करते हैं:

${products.map(p => `• ${p.name} - ${p.price}\n  ${p.benefits}`).join('\n\n')}

हमारे सभी उत्पाद:
✓ प्राकृतिक और जैविक
✓ पारंपरिक विधि से तैयार
✓ पूरे भारत में डिलीवरी उपलब्ध

अधिक जानकारी के लिए हमारी वेबसाइट पर जाएं:
🌐 www.gauorganics.in

क्या आप हमारे उत्पादों में रुचि रखते हैं?
धन्यवाद!
`

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const text = event.target?.result as string
        const lines = text.split('\n').filter(line => line.trim())
        const newContacts: Contact[] = lines.map(line => {
          const [name, phone] = line.split(',').map(s => s.trim())
          return {
            name: name || 'Unknown',
            phone: phone || line,
            status: 'pending'
          }
        })
        setContacts(newContacts)
      }
      reader.readAsText(file)
    }
  }

  const handleBulkAdd = () => {
    const phones = bulkPhones.split('\n').filter(p => p.trim())
    const newContacts: Contact[] = phones.map((phone, idx) => ({
      name: `Contact ${contacts.length + idx + 1}`,
      phone: phone.trim(),
      status: 'pending'
    }))
    setContacts([...contacts, ...newContacts])
    setBulkPhones('')
  }

  const simulateCall = async (index: number) => {
    setCurrentCall(index)
    setContacts(prev => prev.map((c, i) =>
      i === index ? { ...c, status: 'calling' } : c
    ))

    // Simulate call duration
    await new Promise(resolve => setTimeout(resolve, 3000))

    const success = Math.random() > 0.2
    setContacts(prev => prev.map((c, i) =>
      i === index ? { ...c, status: success ? 'completed' : 'failed' } : c
    ))
  }

  const startCalling = async () => {
    setIsRunning(true)
    for (let i = 0; i < contacts.length; i++) {
      if (contacts[i].status === 'pending') {
        await simulateCall(i)
        await new Promise(resolve => setTimeout(resolve, 1000))
      }
    }
    setIsRunning(false)
    setCurrentCall(-1)
  }

  const stopCalling = () => {
    setIsRunning(false)
  }

  const downloadReport = () => {
    const report = contacts.map(c =>
      `${c.name},${c.phone},${c.status}`
    ).join('\n')
    const blob = new Blob([report], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'call-report.csv'
    a.click()
  }

  const stats = {
    total: contacts.length,
    completed: contacts.filter(c => c.status === 'completed').length,
    failed: contacts.filter(c => c.status === 'failed').length,
    pending: contacts.filter(c => c.status === 'pending').length
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                🐄 GauOrganics AI कॉल सेंटर
              </h1>
              <p className="text-gray-600">स्वचालित बल्क कॉलिंग एजेंट - महिला हिंदी आवाज़</p>
            </div>
            <a
              href="https://www.gauorganics.in"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
            >
              वेबसाइट पर जाएं
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
              <div className="text-sm text-gray-600">कुल संपर्क</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
              <div className="text-sm text-gray-600">पूर्ण कॉल</div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-red-600">{stats.failed}</div>
              <div className="text-sm text-gray-600">असफल</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              <div className="text-sm text-gray-600">लंबित</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Panel - Upload & Script */}
          <div className="space-y-6">
            {/* Upload Section */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">📞 संपर्क अपलोड करें</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CSV फ़ाइल अपलोड करें (नाम, फ़ोन)
                  </label>
                  <input
                    type="file"
                    accept=".csv,.txt"
                    onChange={handleFileUpload}
                    className="w-full border border-gray-300 rounded-lg p-2"
                  />
                </div>

                <div className="text-center text-gray-500">या</div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    फ़ोन नंबर दर्ज करें (प्रति लाइन एक)
                  </label>
                  <textarea
                    value={bulkPhones}
                    onChange={(e) => setBulkPhones(e.target.value)}
                    placeholder="9876543210&#10;9876543211&#10;9876543212"
                    className="w-full border border-gray-300 rounded-lg p-3 h-32"
                  />
                  <button
                    onClick={handleBulkAdd}
                    className="mt-2 w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition flex items-center justify-center gap-2"
                  >
                    <Upload size={20} />
                    संपर्क जोड़ें
                  </button>
                </div>
              </div>
            </div>

            {/* Script Section */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Volume2 className="text-orange-500" />
                कॉल स्क्रिप्ट (महिला हिंदी आवाज़)
              </h2>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 font-hindi">
                  {hindiScript}
                </pre>
              </div>
            </div>

            {/* Products Info */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">🛒 हमारे उत्पाद</h2>
              <div className="space-y-3">
                {products.map((product, idx) => (
                  <div key={idx} className="bg-green-50 p-3 rounded-lg border border-green-200">
                    <div className="font-bold text-green-800">{product.name}</div>
                    <div className="text-sm text-green-700">{product.price}</div>
                    <div className="text-xs text-gray-600 mt-1">{product.benefits}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Calling Interface */}
          <div className="space-y-6">
            {/* Controls */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 कॉल कंट्रोल</h2>
              <div className="flex gap-4">
                <button
                  onClick={startCalling}
                  disabled={isRunning || contacts.length === 0}
                  className="flex-1 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg font-bold"
                >
                  <Play size={24} />
                  कॉल शुरू करें
                </button>
                <button
                  onClick={stopCalling}
                  disabled={!isRunning}
                  className="flex-1 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg font-bold"
                >
                  <Pause size={24} />
                  रोकें
                </button>
                <button
                  onClick={downloadReport}
                  disabled={stats.completed === 0 && stats.failed === 0}
                  className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Download size={24} />
                </button>
              </div>
            </div>

            {/* Contact List */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">📋 संपर्क सूची</h2>
              <div className="max-h-[600px] overflow-y-auto space-y-2">
                {contacts.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    कोई संपर्क नहीं। कृपया संपर्क अपलोड करें।
                  </div>
                ) : (
                  contacts.map((contact, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border-2 transition ${
                        idx === currentCall
                          ? 'bg-yellow-100 border-yellow-400 animate-pulse'
                          : contact.status === 'completed'
                          ? 'bg-green-50 border-green-300'
                          : contact.status === 'failed'
                          ? 'bg-red-50 border-red-300'
                          : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Phone
                            className={`${
                              idx === currentCall
                                ? 'text-yellow-600 animate-bounce'
                                : contact.status === 'completed'
                                ? 'text-green-600'
                                : contact.status === 'failed'
                                ? 'text-red-600'
                                : 'text-gray-400'
                            }`}
                            size={20}
                          />
                          <div>
                            <div className="font-semibold text-gray-800">{contact.name}</div>
                            <div className="text-sm text-gray-600">{contact.phone}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div
                            className={`text-xs font-bold px-3 py-1 rounded-full ${
                              contact.status === 'pending'
                                ? 'bg-gray-200 text-gray-700'
                                : contact.status === 'calling'
                                ? 'bg-yellow-200 text-yellow-800'
                                : contact.status === 'completed'
                                ? 'bg-green-200 text-green-800'
                                : 'bg-red-200 text-red-800'
                            }`}
                          >
                            {contact.status === 'pending'
                              ? 'लंबित'
                              : contact.status === 'calling'
                              ? 'कॉल चल रही है...'
                              : contact.status === 'completed'
                              ? 'पूर्ण ✓'
                              : 'असफल ✗'}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 bg-white rounded-lg p-4 shadow">
          <p className="text-sm">
            ⚠️ यह एक डेमो सिस्टम है। वास्तविक कॉलिंग के लिए, कृपया Twilio, Exotel, या Knowlarity जैसी सेवाओं के साथ एकीकृत करें।
          </p>
          <p className="text-xs mt-2">
            🌐 <a href="https://www.gauorganics.in" className="text-orange-500 hover:underline">www.gauorganics.in</a>
          </p>
        </div>
      </div>
    </div>
  )
}
