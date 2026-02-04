export const categories = [
  "ALL",
  "FRUITS",
  "VEGETABLES",
  "NUTS",
  "OIL",
  "SPICES",
  "CEREALS",
  "OTHERS",
];

export const productsData = [
  // Fruits
  { id: 1, name: "Organic Apple", category: "FRUITS", price: 180, discount: 10, image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce" },
  { id: 2, name: "Banana", category: "FRUITS", price: 60, discount: 5, image: "https://media.istockphoto.com/id/2182890355/photo/bunch-of-bananas-on-wooden-tray-on-dark.jpg?s=2048x2048&w=is&k=20&c=YluSYcAg6WnRXof92FsmVzfm_QtgKxQU7YdAh0UkYto=" },
  { id: 3, name: "Orange", category: "FRUITS", price: 90, discount: 8, image: "https://media.istockphoto.com/id/899238622/photo/tangerine-fruits.webp?a=1&b=1&s=612x612&w=0&k=20&c=7IfhtidO1dFHBIKDnMRCHeTtK5i8OHa3Kpjr8z5DbnM=" },
  { id: 4, name: "Mango", category: "FRUITS", price: 150, discount: 12, image: "https://images.unsplash.com/photo-1553279768-865429fa0078" },

  // Vegetables
  { id: 5, name: "Carrot", category: "VEGETABLES", price: 50, discount: 5, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2Fycm90fGVufDB8fDB8fHww" },
  { id: 6, name: "Tomato", category: "VEGETABLES", price: 40, discount: 4, image: "https://images.unsplash.com/photo-1567306301408-9b74779a11af" },
  { id: 7, name: "Broccoli", category: "VEGETABLES", price: 120, discount: 10, image: "https://images.unsplash.com/photo-1685504445355-0e7bdf90d415?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnJvY29sbGl8ZW58MHx8MHx8fDA%3D" },

  // Nuts
  { id: 8, name: "Almonds", category: "NUTS", price: 700, discount: 15, image: "https://images.unsplash.com/photo-1508779018996-601e37fa274e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YWxtb25kc3xlbnwwfHwwfHx8MA%3D%3D" },
  { id: 9, name: "Cashews", category: "NUTS", price: 850, discount: 12, image: "https://media.istockphoto.com/id/175380070/photo/cashews.webp?a=1&b=1&s=612x612&w=0&k=20&c=yoSc4-C4FdOYC-8eYVfiXyIopC5eQh9W6XZy1BKDfbo=" },

  // Oil
  { id: 10, name: "Cold Pressed Coconut Oil", category: "OIL", price: 420, discount: 10, image: "https://media.istockphoto.com/id/2247352341/photo/virgin-coconut-oil-with-coconut-fruits-on-wooden-table.jpg?s=612x612&w=0&k=20&c=B1f_olne6c-ojIZvUYSkIFbHvaIirk-_YzYywfgrWPc=" },
  { id: 11, name: "Olive Oil", category: "OIL", price: 650, discount: 15, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b2xpdmUlMjBvaWx8ZW58MHx8MHx8fDA%3D" },

  // Spices
  { id: 12, name: "Turmeric Powder", category: "SPICES", price: 90, discount: 6, image: "https://media.istockphoto.com/id/1164067237/photo/turmeric-roots-and-powder-in-wood-spoon.webp?a=1&b=1&s=612x612&w=0&k=20&c=C-L8mmrsnh1yk4ttp2XEKXE6zN0HXGdjRQFRiq-lB-Q=" },
  { id: 13, name: "Red Chilli Powder", category: "SPICES", price: 110, discount: 8, image: "https://images.unsplash.com/photo-1625921133217-8d978f7872b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2hpbGxpJTIwcG93ZGVyfGVufDB8fDB8fHww" },

  // Cereals
  { id: 14, name: "Organic Wheat", category: "CEREALS", price: 65, discount: 5, image: "https://media.istockphoto.com/id/1053358596/photo/wheat-with-bag.jpg?s=612x612&w=0&k=20&c=xEHv8aEjlyF6gGVQHuJsWvuAPnTNHJKVEuvQFIz9CT4=" },
  { id: 15, name: "Brown Rice", category: "CEREALS", price: 80, discount: 6, image: "https://media.istockphoto.com/id/173589620/photo/brown-rice.webp?a=1&b=1&s=612x612&w=0&k=20&c=RAqRmUjUztvQZKs2xS9QOFWTdZNTDbSytotZRgSdrCc=" },

  // Others
  { id: 16, name: "Organic Honey", category: "OTHERS", price: 320, discount: 10, image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62" },
  { id: 17, name: "Herbal Tea", category: "OTHERS", price: 250, discount: 12, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGVhJTIwYmFnc3xlbnwwfHwwfHx8MA%3D%3D" },
];
