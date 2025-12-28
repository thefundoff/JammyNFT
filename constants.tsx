
import { NewsItem, JammyCharacter, NFTItem } from './types';

export const HERO_CHARACTERS: JammyCharacter[] = [
  { id: '1', name: 'Blue Jammy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1cMaHbFZKBrnsa_7hrYDCTIyysm0ydOq-JTJBV_dBcwoUGQQm7D-crl5-MeR5JxalKkkm_VnBpQAXPE4l8LcT0PMP7QtbNLwpSDHHhCdRKDcZlG5Q_Lav_0-qvM8GvkiNKb7DE3pxZrZXQmeTJSBVm3Sz6VdZQSrTA55zS-GKkhVm9I72iCwq3oEZRrl6SlmiK4rEGcBmO-hrLqOCmVAsrLVWT-iByf5uKLpqeedjvAP4DEDsr9wHR7I_eFrbE4nDOuzNrTc_O2w' },
  { id: '2', name: 'Red Jammy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEnhuIDBvHgv2qUpdYCqd7CLoqNuU-dgyIV_c9nV9Z6UpkVo9FRNXN71CVlplc3iExmpE4UOjDSP3IOTRJ61Ng3OMjx1mW53A9Ad9cZXN3620WxouwNwKfPsPYlJBoHP4QWJh-9DAbuK8HKEevyJlJucJycAjD-TCnB2GOPghIrHHFDjHU-YA4UXBszu2-Y3A1y_8HUVf9TQHcD-pwo-ZI4AB5TQNmJBZkHbE4JRCM30Yih2MOoArie8TOsZgg9r0KZZV47ea97D4' },
  { id: '3', name: 'Yellow Jammy', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDClAv9AnkEP7_GedY9kHDKdCb3KGT1SD_SDbWI01P8_DcYPQ7MmK2y0cwIBShNDTYKwgfl98oyZwvpx9TIZ3TIm32peGhYyVNvR39aPoeBFyE7zA4pkI92AwA4AeQyJGZxOpC25HEvg-bJybAUpfXcWmyhv0hOqs6F9YhIxLUOmBKTyYwHjJ1Ov4Gx8SJZjObUfVr0uVGEz-rLJad3dijJ3--cm6IRKsIvNl2rQn77hI2Chs62IiEeKa7C4pIntfrRvYoY5I-q_Dc' }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n1',
    title: "Jammy NFTs' Sales Surge 500% On Mystery Map.",
    source: 'YAHOO FINANCE',
    author: 'DANNY PARK',
    authorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpvoiuA46UOXJ9VRENvvdz45azJX5P_S2qwmTQqp1XMzhiLU1Sn0I6TuSa2HBDsqv7BBMJD1RTwDbTd6OOZIwe6MFND-c54-DZDQpNPBgBMOgdGeRnaWqgRunEgWfPCnqCz4V7TQI4lZs3TjLtTJZEFa6eK7ScYjjRFTEzN9tYrWZk0Dxd7TXU1Kzsx_7zsf9Lwgs5stPTtaRN7Em744yx9DltyX1DCOebi7dWLaHQDdycnQy0QKDDjPdxbZPpK1mj2FDJBT4vYPQ',
    bannerImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK6kVscVoZBjvO_txxxMAq_-g9Du2fGWXxubebp4obRlnXKF-IEDbxaU7wIig4C1JH5NXH3I_KSPB5fppxS4IsdhEOBARJo_n1dgXiXqR9zUGMzMEoMINL6ho7UWSsjSSXbuxLdDCNKZTOSHuDgxMFRWeTpEAQm3y_qhDgUenszzNK5oWsa5jil7Rx1e1szaTf47CirBILxx8M_jLWeuW96SVfasTtuwFtuwgzJwGHrXBhnOmbkudBdNCnPy9eYJBwa4SclnHbsRY',
    isNew: true
  },
  {
    id: 'n2',
    title: 'Jammy Helps Help Drive Weekly NFT Sales To More Than $400 Million.',
    source: 'BUSINESS INSIDER',
    author: 'MATTHEW FOX',
    authorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCupDyEco9rjgP3ftpJmbwWLfuQ2-pFDLPzYNL8klihEyMCZrqXyTDBz3SS_QUIqvw-Cqt8chpGkYwn0N6XMTEc6Zz0yxnMCzA74qUleLtu--DsKqltFZvHKvQCw4ZHA29iXfMVGEklRnLL1Z8HOuYQfZ3LRoZd6UMxaXPwXkvKVy2yvwX56T8ap4U5uB7dfY3eBLf0xb-6piFNi1-Yk6zKM0qvdhQt3wraRAhVNKjDLS8Q69TmQALU6gRp7uR1ts3Uzb0PY4rWvRs',
    bannerImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATch6W_KNB6EcIcW7epk4Zt2HNPVP2O07H1-MMOs2jPi6lVIcs1AtIrRD46ESC03Bil_hx1FdBYWRJl6FLGV118pu_wzRZwkzsSKJHhfkR0Khlbwy3_G5Jm9maZJS0s_MUSZF04JyG4s7-zn5YAlL7L_LmDVeppgqPINpWGaNSJ_rePt-Tc2s6YvAD4nrcX2wcWsjAKDOPiu9PDoxZA1Yn5vQeaDzsUR06XjUs4vAhCIjRshKW78ApxjnVJTk4zlGEjc5-NqVP5gI'
  },
  {
    id: 'n3',
    title: 'I Joined A Jammy NFT Club Because Apparently That\'s What We Do Now.',
    source: 'THE NEW YORK TIMES',
    author: 'KEVIN ROOSE',
    authorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBx7QLLokJXDEvansp7DbdWY1yDirOFrQDMflmYLnOCIRZOoC8lJeZ3O5UHQFgLPRNye1M242pgH5N0-ypbLKurVlmC7MtYvDr4urv0gmNiCX0XvlYSA2sPReQ8YLb5FPlzdOUl8w3gzagD6pVqt0pZ5Vc7bnTEaWNsl4nTxJkGLVm-UjI2FK0_bBjWMA6nCMMBR5Cr_aBe51QyPU2QW8TmiJR51NwC5Hvrc57efDEWyG23VNU1lSkQ6YkGvQM8fKEPg9glAK2QNzA',
    bannerImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0FBejK6Sf-HficyKkImYO4_ectuYWklYy8Lb2jnRPPV-iTRobCjPjSY2UqqhFbAVNLjpMJKK0dVGw2stijNOV4QOt6ZWsN7KQQnwvmTRSnArReb-weiINoZMqi1iRA75XBF4d2V_6PxmpQpsbmqXyktjDFUPcQi7LfH3T259NJMQOCJXYY1iAl712hYkBvlykLu7WSBj3ye5t2C9FrQEpIMKR2H3wJviAVRQqurvpKQ8WgoYj8OowyewtkEEivXjATCxLpcMJzIA'
  }
];

export const MOCK_NFTS: NFTItem[] = [
  {
    id: '1',
    title: 'Cosmic Jam #402',
    collection: 'Cosmic Vibes',
    price: 0.5,
    usdPrice: '$920',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '2',
    title: 'Neon Glitch Face',
    collection: 'Retro Punks',
    price: 1.2,
    usdPrice: '$2,208',
    image: 'https://images.unsplash.com/photo-1633177317976-3f9bc45e1d1d?auto=format&fit=crop&q=80&w=400',
    timeLeft: '2h 45m left',
    isAuction: true,
    highestBid: 1.2
  },
  {
    id: '3',
    title: 'Geometric Dreams 01',
    collection: 'Shape Shifters',
    price: 0.05,
    usdPrice: '$92',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '4',
    title: 'Golden Flow',
    collection: 'Luxury Cuts',
    price: 2.5,
    usdPrice: '$4,600',
    image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '5',
    title: 'Midnight Void',
    collection: 'Dark Arts',
    price: 0.85,
    usdPrice: '$1,564',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400',
    timeLeft: '12m left',
    isAuction: true
  },
  {
    id: '6',
    title: 'Bored Ape Cousin',
    collection: 'Ape Club',
    price: 15,
    usdPrice: '$27k',
    image: 'https://images.unsplash.com/photo-1643101809754-43a91784611a?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '7',
    title: 'System 32',
    collection: 'Tech Nostalgia',
    price: 0.3,
    usdPrice: '$552',
    image: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '8',
    title: 'Color Burst #99',
    collection: 'Spectrum',
    price: 0.12,
    usdPrice: '$220',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=400',
  }
];
