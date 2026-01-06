/**
 * This file documents how extraction works.
 * You will copy logic into n8n Function node.
 */

function extractProducts(html) {
  return [
    {
      id: "unique-id",
      title: "Product title",
      price: "123€",
      url: "https://site.com/item"
    }
  ];
}
