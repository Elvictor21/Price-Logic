import { PriceHistoryItem, Product } from "../types/index";

const Notification = {
  WELCOME: 'WELCOME',
  CHANGE_OF_STOCK: 'CHANGE_OF_STOCK',
  LOWEST_PRICE: 'LOWEST_PRICE',
  THRESHOLD_MET: 'THRESHOLD_MET',
}

const THRESHOLD_PERCENTAGE = 40;

// Extracts and returns the price from a list of possible elements.
export function extractPrice(...elements: any) {
  for (const element of elements) {
    const priceText = element.text().trim();

    if(priceText) {
      const cleanPrice = priceText.replace(/[^\d.]/g, '');

      let firstPrice; 

      if (cleanPrice) {
        firstPrice = cleanPrice.match(/\d+\.\d{2}/)?.[0];
      } 

      return firstPrice || cleanPrice;
    }
  }

  return '';
}

// Extracts and returns the currency symbol from an element.
export function extractCurrency(element: any) {
  const currencyText = element.text().trim().slice(0, 1);
  return currencyText ? currencyText : "";
}

// Extracts description from two possible elements from amazon
export function extractDescription($: any) {
  // Common selectors where Amazon puts the product description
  const selectors = [
    "#productDescription",                   // Main description
    "#bookDescription_feature_div",          // Kindle/Book description
    "#feature-bullets ul li",                // Bullet points
    ".a-expander-content p",                 // Hidden expandable sections
    ".a-section .a-spacing-small p",         // Fallback for simple layouts
  ];

  let description = "";

  // Loop through selectors to find the first valid text block
  for (const selector of selectors) {
    const elements = $(selector);
    if (elements.length > 0) {
      const text = elements
        .map((_: any, el: any) => $(el).text().trim())
        .get()
        .join("\n");

      // Ignore short or obviously irrelevant content
      if (text && text.length > 50) {
        description = text;
        break;
      }
    }
  }

  // 🧹 Clean up unwanted metadata and junk text
  description = description
    // Remove Amazon metadata lines (ASIN, Language, etc.)
    .replace(
      /(Kindle Store|ASIN|Language|Publication date|File size|Customer Reviews|To view this video|Accessibility|X-Ray|Word Wise|Page Flip|Print length|Simultaneous device usage).*/gi,
      ""
    )
    // Remove repeated newlines and whitespace
    .replace(/\n{2,}/g, "\n")
    .replace(/\s{2,}/g, " ")
    .trim();

  // If nothing was found, return empty string
  return description || "";
}


export function getHighestPrice(priceList: PriceHistoryItem[]) {
  let highestPrice = priceList[0];

  for (let i = 0; i < priceList.length; i++) {
    if (priceList[i].price > highestPrice.price) {
      highestPrice = priceList[i];
    }
  }

  return highestPrice.price;
}

export function getLowestPrice(priceList: PriceHistoryItem[]) {
  let lowestPrice = priceList[0];

  for (let i = 0; i < priceList.length; i++) {
    if (priceList[i].price < lowestPrice.price) {
      lowestPrice = priceList[i];
    }
  }

  return lowestPrice.price;
}

export function getAveragePrice(priceList: PriceHistoryItem[]) {
  const sumOfPrices = priceList.reduce((acc, curr) => acc + curr.price, 0);
  const averagePrice = sumOfPrices / priceList.length || 0;

  return averagePrice;
}

export const getEmailNotifType = (
  scrapedProduct: Product,
  currentProduct: Product
) => {
  const lowestPrice = getLowestPrice(currentProduct.priceHistory);

  if (scrapedProduct.currentPrice < lowestPrice) {
    return Notification.LOWEST_PRICE as keyof typeof Notification;
  }
  if (!scrapedProduct.isOutOfStock && currentProduct.isOutOfStock) {
    return Notification.CHANGE_OF_STOCK as keyof typeof Notification;
  }
  if (scrapedProduct.discountRate >= THRESHOLD_PERCENTAGE) {
    return Notification.THRESHOLD_MET as keyof typeof Notification;
  }

  return null;
};

export const formatNumber = (num: number = 0) => {
  return num.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};