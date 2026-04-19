export interface MenuItem {
  name: string;
  desc: string;
  price: string;
  tag?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    items: [
      { name: "Avocado Toast & Poached Eggs", desc: "Sourdough, smashed avocado, soft herbs, chilli flakes", price: "14", tag: "Vegetarian" },
      { name: "Forest Granola Bowl", desc: "House granola, seasonal berries, coconut yoghurt, honey", price: "12", tag: "Vegan" },
      { name: "Eggs Benedict", desc: "Toasted brioche, smoked salmon, hollandaise, dill", price: "17" },
      { name: "Shakshuka", desc: "Baked eggs, spiced tomato, feta, flatbread", price: "15", tag: "Vegetarian" },
      { name: "Croque Madame", desc: "Ham, Gruyère, béchamel, fried egg, mustard", price: "16" },
      { name: "Bircher Muesli", desc: "Overnight oats, apple, walnuts, vanilla cream", price: "11", tag: "Vegetarian" },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    items: [
      { name: "Pan-Seared Salmon", desc: "Pea purée, crispy capers, lemon butter sauce, watercress", price: "24" },
      { name: "Heirloom Tomato Salad", desc: "Burrata, basil oil, aged balsamic, pine nuts", price: "18", tag: "Vegetarian" },
      { name: "Duck Confit Tartine", desc: "Slow-braised duck, fig jam, pickled onion, rocket", price: "22" },
      { name: "Forest Mushroom Risotto", desc: "Wild mushrooms, truffle oil, aged Parmesan, thyme", price: "20", tag: "Vegetarian" },
      { name: "Steak Frites", desc: "Bavette, herb butter, crisp fries, green salad", price: "28" },
      { name: "Soup du Jour", desc: "Ask your server. Served with sourdough roll", price: "9" },
    ],
  },
  {
    id: "dinner",
    label: "Dinner",
    items: [
      { name: "Beef Tenderloin", desc: "Black garlic jus, celeriac purée, roasted shallots, micro herbs", price: "42" },
      { name: "Lobster Bisque", desc: "Cognac cream, tarragon, grilled baguette", price: "22" },
      { name: "Roasted Halibut", desc: "Saffron beurre blanc, spring vegetables, roe", price: "36" },
      { name: "Lamb Rack Provençal", desc: "Herb crust, ratatouille, rosemary jus", price: "44" },
      { name: "Seasonal Tasting Menu", desc: "5-course chef's selection. Wine pairing available +35", price: "75", tag: "Chef's Pick" },
      { name: "Truffle Gnocchi", desc: "House-made potato gnocchi, black truffle, Pecorino foam", price: "29", tag: "Vegetarian" },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      { name: "Forest Negroni", desc: "Gin, Campari, vermouth, pine-infused syrup, orange", price: "14", tag: "Signature" },
      { name: "Espresso Martini", desc: "Vodka, Kahlúa, double espresso, vanilla", price: "13" },
      { name: "Natural Wine Selection", desc: "Ask your sommelier. Glass from 9, bottle from 38", price: "9+" },
      { name: "Cold Brew Coffee", desc: "Single origin, slow-drip, oat milk option", price: "5" },
      { name: "Botanical Spritz", desc: "Elderflower, cucumber, tonic, mint — alcohol free", price: "8", tag: "No ABV" },
      { name: "Specialty Latte", desc: "Choice of: lavender, cardamom, turmeric, hazelnut", price: "6" },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      { name: "Crème Brûlée", desc: "Tahitian vanilla, caramelised crust, seasonal compote", price: "11", tag: "Classic" },
      { name: "Chocolate Fondant", desc: "70% Valrhona, salted caramel core, hazelnut ice cream", price: "13" },
      { name: "Tarte Tatin", desc: "Caramelised apple, flaky pastry, crème fraîche", price: "12", tag: "Seasonal" },
      { name: "Panna Cotta", desc: "Rose water, fresh raspberry, pistachio crumble", price: "10", tag: "Vegetarian" },
      { name: "Cheese Board", desc: "Selection of 4, walnut bread, quince, honeycomb", price: "18" },
      { name: "Sorbet Trio", desc: "Ask server for today's flavours. Vegan", price: "9", tag: "Vegan" },
    ],
  },
];
