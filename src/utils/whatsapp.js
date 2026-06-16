import { site } from "../data/site";

export const createWhatsAppLink = (message) => {
  return `https://wa.me/${site.phoneNumber}?text=${encodeURIComponent(message)}`;
};

export const createProductOrderLink = (productName) => {
  const message = `Hello MORFAL, I want to order ${productName}. Is this product still available?`;
  return createWhatsAppLink(message);
};

export const createGeneralOrderLink = () => {
  return createWhatsAppLink(site.whatsappGeneralMessage);
};
