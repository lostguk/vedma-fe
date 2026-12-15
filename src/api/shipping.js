import apiClient from './client'

export function calculateShipping(products, address, promoCode) {
  return apiClient.post('/shipping/calculate', {
    products,
    address,
    ...(promoCode ? { promo_code: promoCode } : {}),
  })
}
