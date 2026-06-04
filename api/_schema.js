module.exports.documentDraftSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    type: { type: 'string', enum: ['invoice', 'receipt'] },
    clientName: { type: 'string' },
    clientEmail: { type: 'string' },
    clientPhone: { type: 'string' },
    clientAddress: { type: 'string' },
    currencyCode: { type: 'string' },
    issueDate: { type: 'string' },
    dueDate: { type: 'string' },
    paymentStatus: { type: 'string', enum: ['unpaid', 'paid', 'partial'] },
    paymentMethod: { type: 'string' },
    bankDetails: { type: 'string' },
    notes: { type: 'string' },
    termsAndConditions: { type: 'string' },
    amountPaid: { type: 'number' },
    balanceDue: { type: 'number' },
    additionalDiscount: { type: 'number' },
    additionalTax: { type: 'number' },
    shippingFee: { type: 'number' },
    items: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          description: { type: 'string' },
          quantity: { type: 'number' },
          unitPrice: { type: 'number' },
          discount: { type: 'number' },
          tax: { type: 'number' }
        },
        required: ['id', 'name', 'description', 'quantity', 'unitPrice', 'discount', 'tax']
      }
    },
    missingFields: {
      type: 'array',
      items: { type: 'string' }
    }
  },
  required: [
    'type',
    'clientName',
    'clientEmail',
    'clientPhone',
    'clientAddress',
    'currencyCode',
    'issueDate',
    'dueDate',
    'paymentStatus',
    'paymentMethod',
    'bankDetails',
    'notes',
    'termsAndConditions',
    'amountPaid',
    'balanceDue',
    'additionalDiscount',
    'additionalTax',
    'shippingFee',
    'items',
    'missingFields'
  ]
};
