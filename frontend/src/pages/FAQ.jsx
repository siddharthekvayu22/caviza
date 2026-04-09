import React, { useState } from 'react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  ShoppingCart, 
  Truck, 
  CreditCard, 
  RotateCcw,
  Shield,
  Package
} from 'lucide-react'

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [openItems, setOpenItems] = useState({})

  const categories = [
    { id: 'all', name: 'All Questions', icon: Search },
    { id: 'orders', name: 'Orders & Shopping', icon: ShoppingCart },
    { id: 'shipping', name: 'Shipping & Delivery', icon: Truck },
    { id: 'payment', name: 'Payment & Billing', icon: CreditCard },
    { id: 'returns', name: 'Returns & Exchanges', icon: RotateCcw },
    { id: 'products', name: 'Products & Quality', icon: Package },
    { id: 'account', name: 'Account & Security', icon: Shield }
  ]

  const faqs = [
    // Orders & Shopping
    {
      id: 1,
      category: "orders",
      question: "How do I place an order?",
      answer: "Simply browse our products, add items to your cart, and proceed to checkout. You can create an account or checkout as a guest. We accept all major credit cards, debit cards, UPI, and cash on delivery."
    },
    {
      id: 2,
      category: "orders",
      question: "Can I modify or cancel my order?",
      answer: "You can modify or cancel your order within 1 hour of placing it by contacting our customer service at hello@cavizastore.com or calling +91 98989 89898. After this window, we may have already started processing your order."
    },
    {
      id: 3,
      category: "orders",
      question: "Do you offer bulk discounts?",
      answer: "Yes! We offer special pricing for bulk orders of 10+ items. Please contact our sales team at sales@cavizastore.com for custom quotes and wholesale pricing."
    },

    // Shipping & Delivery
    {
      id: 4,
      category: "shipping",
      question: "What are your shipping charges?",
      answer: "We offer free shipping on orders above ₹2,999. For orders below this amount, shipping charges are ₹199 within India. International shipping rates vary by destination and are calculated at checkout."
    },
    {
      id: 5,
      category: "shipping",
      question: "How long does delivery take?",
      answer: "Standard delivery takes 3-7 business days within India. Express delivery (1-3 days) is available for an additional charge. International orders typically take 7-14 business days depending on the destination."
    },
    {
      id: 6,
      category: "shipping",
      question: "Do you ship internationally?",
      answer: "Yes, we ship to over 25 countries worldwide. International shipping costs and delivery times vary by destination. All international orders are shipped via DHL or FedEx with tracking."
    },
    {
      id: 7,
      category: "shipping",
      question: "Can I track my order?",
      answer: "Absolutely! Once your order ships, you'll receive a tracking number via email and SMS. You can track your package on our website or directly on the courier's website."
    },

    // Payment & Billing
    {
      id: 8,
      category: "payment",
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), debit cards, UPI payments, net banking, digital wallets (Paytm, PhonePe, Google Pay), and cash on delivery for orders within India."
    },
    {
      id: 9,
      category: "payment",
      question: "Is my payment information secure?",
      answer: "Yes, we use industry-standard SSL encryption and PCI DSS compliant payment gateways. We never store your complete card details on our servers. All transactions are processed securely through trusted payment partners."
    },
    {
      id: 10,
      category: "payment",
      question: "Can I pay in installments?",
      answer: "Yes, we offer EMI options for orders above ₹5,000 through select credit cards and digital lending partners. EMI options are displayed at checkout if available for your order."
    },

    // Returns & Exchanges
    {
      id: 11,
      category: "returns",
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for all products. Items must be unused, in original condition with tags attached. Return shipping is free for defective items, while customer returns may incur a small shipping fee."
    },
    {
      id: 12,
      category: "returns",
      question: "How do I return an item?",
      answer: "Log into your account, go to 'My Orders', select the item you want to return, and follow the return process. You can also email us at returns@cavizastore.com with your order number."
    },
    {
      id: 13,
      category: "returns",
      question: "When will I receive my refund?",
      answer: "Refunds are processed within 5-7 business days after we receive and inspect the returned item. The amount will be credited to your original payment method or store credit, as per your preference."
    },
    {
      id: 14,
      category: "returns",
      question: "Can I exchange an item for a different size or color?",
      answer: "Yes, exchanges are available for size and color variations of the same product, subject to availability. The exchange process is similar to returns, and we'll ship the new item once we receive the original."
    },

    // Products & Quality
    {
      id: 15,
      category: "products",
      question: "Are your products authentic?",
      answer: "Yes, all our products are 100% authentic. We source directly from manufacturers and authorized distributors. Each product comes with authenticity guarantees and quality certifications."
    },
    {
      id: 16,
      category: "products",
      question: "Do you offer product warranties?",
      answer: "Yes, we offer manufacturer warranties on applicable products. Warranty periods vary by product type - typically 6 months to 2 years. Warranty details are mentioned on each product page."
    },
    {
      id: 17,
      category: "products",
      question: "How do I know what size to order?",
      answer: "Each product page includes detailed size charts and measurement guides. You can also contact our customer service for personalized sizing advice. We recommend checking the size guide before ordering."
    },
    {
      id: 18,
      category: "products",
      question: "Are your products sustainable?",
      answer: "Yes, sustainability is core to our brand. We use eco-friendly materials, ethical manufacturing processes, and minimal packaging. Look for our sustainability badges on product pages for specific certifications."
    },

    // Account & Security
    {
      id: 19,
      category: "account",
      question: "Do I need to create an account to shop?",
      answer: "No, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, view purchase history, earn loyalty points, and receive exclusive offers."
    },
    {
      id: 20,
      category: "account",
      question: "How do I reset my password?",
      answer: "Click 'Forgot Password' on the login page, enter your email address, and we'll send you a password reset link. If you don't receive the email within 10 minutes, check your spam folder or contact support."
    },
    {
      id: 21,
      category: "account",
      question: "How is my personal information protected?",
      answer: "We follow strict privacy policies and use advanced security measures to protect your data. We never share your personal information with third parties without consent. Read our Privacy Policy for complete details."
    },
    {
      id: 22,
      category: "account",
      question: "Can I delete my account?",
      answer: "Yes, you can request account deletion by emailing privacy@cavizastore.com. We'll process your request within 7 business days and permanently delete your personal information as per data protection regulations."
    }
  ]

  const toggleItem = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: 'var(--cream)' }}>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Frequently Asked{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Questions
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Find answers to common questions about shopping, shipping, returns, and more.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h3 className="font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <category.icon className="h-4 w-4 mr-2" />
                    {category.name}
                  </Button>
                ))}
              </div>
            </Card>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing {filteredFAQs.length} question{filteredFAQs.length !== 1 ? 's' : ''}
                {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
                {searchTerm && ` matching "${searchTerm}"`}
              </p>
            </div>

            <div className="space-y-4">
              {filteredFAQs.map((faq) => (
                <Card key={faq.id} className="overflow-hidden">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full p-6 text-left hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold pr-4">{faq.question}</h3>
                      {openItems[faq.id] ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      )}
                    </div>
                  </button>
                  
                  {openItems[faq.id] && (
                    <div className="px-6 pb-6">
                      <div className="border-t pt-4">
                        <p className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {filteredFAQs.length === 0 && (
              <Card className="p-12 text-center">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No questions found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search terms or browse different categories.
                </p>
                <Button onClick={() => { setSearchTerm(''); setSelectedCategory('all') }}>
                  Clear Filters
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Contact Support Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-muted-foreground mb-8">
              Can't find what you're looking for? Our customer support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="inline-block">
                <Button size="lg">
                  Contact Support
                </Button>
              </a>
              <a href="mailto:hello@cavizastore.com" className="inline-block">
                <Button variant="outline" size="lg">
                  Email Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQ