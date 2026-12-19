export const CATEGORIES = [
  'All',
  'Ranch & Pasture',
  'Ranch Wear',
  'Everyday Carry',
  "Ciri's Favorites",
] as const

export type Category = (typeof CATEGORIES)[number]
export type ProductCategory = Exclude<Category, 'All'>

export type Favorite = {
  id: string
  category: ProductCategory
  name: string
  note: string
  url: string
}

export const favorites: Favorite[] = [
  {
    id: 'carhartt-insulated-leather-safety-gloves',
    category: 'Ranch & Pasture',
    name: 'Carhartt Insulated Leather Safety Gloves',
    note: 'What I use every day when the temperature drops on the ranch.',
    url: 'https://www.amazon.com/dp/B005I34I9I?tag=dustinmeyertx-20',
  },
  {
    id: 'bates-10-multi-plier-fence-tool',
    category: 'Ranch & Pasture',
    name: 'Bates 10" Multi-Plier Fence Tool',
    note: 'Made in the USA — I use these fencing pliers all the time for wire, nails, and staples.',
    url: 'https://www.amazon.com/dp/B07W3YSP95?tag=dustinmeyertx-20',
  },
  {
    id: 'carhartt-rugged-flex-double-front-work-pants',
    category: 'Ranch Wear',
    name: 'Carhartt Rugged Flex Double-Front Work Pants',
    note: 'I wear these every day, especially when working barbed wire fences.',
    url: 'https://www.amazon.com/dp/B07C94M78P?tag=dustinmeyertx-20',
  },
  {
    id: 'amazon-essentials-long-sleeve-flannel-shirt',
    category: 'Ranch Wear',
    name: 'Amazon Essentials Long-Sleeve Flannel Shirt',
    note: "My go-to flannel when it's cold outside.",
    url: 'https://www.amazon.com/dp/B07BN43G1H?tag=dustinmeyertx-20',
  },
  {
    id: 'beats-fit-pro-noise-cancelling-earbuds',
    category: 'Everyday Carry',
    name: 'Beats Fit Pro Noise Cancelling Earbuds',
    note: 'Worn every day for music, phone calls, and noise cancelling on the tractor or chainsaw.',
    url: 'https://www.amazon.com/dp/B09JL41N9C?tag=dustinmeyertx-20',
  },
  {
    id: 'big-lu-long-lasting-rawhide-free-dog-treats',
    category: "Ciri's Favorites",
    name: 'Big Lu Long-Lasting Rawhide-Free Dog Treats',
    note: 'My dog Ciri absolutely loves these.',
    url: 'https://www.amazon.com/dp/B0HFP6JTD1?tag=dustinmeyertx-20',
  },
]
