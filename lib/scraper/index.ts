



import axios from "axios";
import * as cheerio from "cheerio";
import { extractCurrency, extractDescription, extractPrice } from "../utlis";

export async function scrapeAmazonProduct(url: string) {
  if (!url) return;

  const crawlbaseToken = process.env.CRAWLBASE_TOKEN; // 👈 Your Crawlbase API token
  if (!crawlbaseToken) throw new Error("Missing CRAWLBASE_TOKEN environment variable");

  try {
    // ✅ Fetch product page via Crawlbase
    const crawlbaseApi = "https://api.crawlbase.com/";
    const response = await axios.get(crawlbaseApi, {
      params: {
        token: crawlbaseToken,
        url,
        autoparse: false, // we’ll parse manually with cheerio
      },
    });

    const html = response.data;
    const $ = cheerio.load(html);

    // Extract product data
    const title = $("#productTitle").text().trim();

    const currentPrice = extractPrice(
      $(".priceToPay span.a-price-whole"),
      $(".a.size.base.a-color-price"),
      $(".a-button-selected .a-color-base"),
      $(".a-price.a-text-price")
    );

    const originalPrice = extractPrice(
      $("#priceblock_ourprice"),
      $(".a-price.a-text-price span.a-offscreen"),
      $("#listPrice"),
      $("#priceblock_dealprice"),
      $(".a-size-base.a-color-price")
    );

    const outOfStock =
      $("#availability span").text().trim().toLowerCase() ===
      "currently unavailable";

    const images =
      $("#imgBlkFront").attr("data-a-dynamic-image") ||
      $("#landingImage").attr("data-a-dynamic-image") ||
      "{}";

    const imageUrls = Object.keys(JSON.parse(images));
    const currency = extractCurrency($(".a-price-symbol"));
    const discountRate = $(".savingsPercentage").text().replace(/[-%]/g, "");
    const description = extractDescription($);

    // Construct data object
    const data = {
      url,
      currency: currency || "$",
      image: imageUrls[0],
      title,
      currentPrice: Number(currentPrice) || Number(originalPrice),
      originalPrice: Number(originalPrice) || Number(currentPrice),
      priceHistory: [],
      discountRate: Number(discountRate),
      category: "category",
      reviewsCount: 100,
      stars: 4.5,
      isOutOfStock: outOfStock,
      description,
      lowestPrice: Number(currentPrice) || Number(originalPrice),
      highestPrice: Number(originalPrice) || Number(currentPrice),
      averagePrice: Number(currentPrice) || Number(originalPrice),
    };

    return data;
  } catch (error: any) {
    console.error("Failed to scrape product:", error.message);
    throw new Error(`Failed to scrape product: ${error.message}`);
  }
}
