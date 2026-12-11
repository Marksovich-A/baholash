import Fuse from 'fuse.js';

// Matnni apostrof (o', g', ‘, ’) va chiziqchalardan tozalash
export function normalizeText(text = '') {
  return text
    .toLowerCase()
    .replace(/['‘’`\-_]/g, '') // "Bug'doy" -> "bugdoy", "Coca-Cola" -> "cocacola"
    .replace(/\s+/g, ' ')
    .trim();
}

// 1. HomePage uchun asosiy qidiruv funksiyasi
export function searchItems(items, query) {
  const cleanQuery = normalizeText(query);

  if (!cleanQuery) {
    return items;
  }

  const preparedItems = items.map((item) => {
    const variantNames = Array.isArray(item.variants)
      ? [...new Set(item.variants.map((v) => v.name))].join(' ')
      : '';

    const fullText = `${item.name || ''} ${item.type || ''} ${variantNames}`;

    return {
      original: item,
      searchText: normalizeText(fullText),
    };
  });

  const fuse = new Fuse(preparedItems, {
    keys: ['searchText'],
    ignoreLocation: true,
    threshold: 0.3,
    useExtendedSearch: true,
  });

  const queryWords = cleanQuery.split(' ');
  const searchPattern =
    queryWords.length > 1
      ? { $and: queryWords.map((word) => ({ searchText: word })) }
      : cleanQuery;

  return fuse.search(searchPattern).map((result) => result.item.original);
}
