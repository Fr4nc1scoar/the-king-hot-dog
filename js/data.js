const products = [
    // HOT DOG
    { id: "hd1", name: "Cachorro", description: "Salchipollo, repollo, cebolla, papas de perro y salsas tradicionales", price: 1.50, category: "hotdog" },
    { id: "hd2", name: "Hot Dog", description: "Salchicha tipo Wieners, repollo, cebolla, queso amarillo, papas de perro, maíz en granos y salsas.", price: 2.50, category: "hotdog" },
    { id: "hd3", name: "Salchiqueso", description: "Salchicha, lechuga, cebolla, papa, queso telita y salsas.", price: 3.00, category: "hotdog" },
    { id: "hd4", name: "Jumbo", description: "2 panes tipo jumbo, salchicha de pollo, lechuga, tomate, cebolla, repollo, queso amarillo, papas de perro, salsas y maíz", price: 4.50, category: "hotdog" },
    { id: "hd5", name: "Jumbo Especial", description: "Alemana-Polaca-Frankfurt Wieners. 1 pan tipo jumbo especial, 1 salchicha ahumada, lechuga, tomate, cebolla, repollo, queso amarillo, papas de perro, salsas y maíz.", price: 5.00, category: "hotdog" },
    { id: "hd6", name: "Mechi Perro", description: "Lechuga, tomate, cebolla, papas de perro, carne mechada, maíz en grano, queso amarillo o queso telita.", price: 6.00, category: "hotdog" },
    { id: "hd7", name: "Patacón (Lo Nuevo)", description: "Plátano verde o maduro, carne de pepito, pechuga de pollo ó carne mechada, tomate, queso telita, huevo, lechuga y salsas.", price: 9.50, category: "hotdog" },

    // PEPITOS
    { id: "p1", name: "Pepito de Carne", description: "400 gr de carne, lechuga, tomate, cebolla, queso amarillo, repollo, papas de perro y 150gr de papas fritas", price: 12.00, category: "pepitos" },
    { id: "p2", name: "Pepito de Pollo", description: "400 gr de filet de pollo, lechuga, repollo, tomate, cebolla, queso amarillo, papas de perro y 150gr de papas fritas", price: 12.00, category: "pepitos" },
    { id: "p3", name: "Pepito Mixto", description: "400 gr de filet de pollo, 400gr de carne, lechuga, repollo, tomate, cebolla, queso amarillo, papas de perro y 150gr de papas fritas", price: 18.00, category: "pepitos" },

    // GRATINADOS
    { id: "g1", name: "El Quesuo", description: "Canilla, carne de lomito, pechuga de pollo, queso de crema, parmesano, mozzarella, queso cheddar tipo americano Kraft y 150gr de papas fritas.", price: 10.00, category: "gratinados" },
    { id: "g2", name: "El Jardinero", description: "Canilla, carne de lomito, pechuga de pollo, pimentón, cebollas salteadas, queso parmesano y/o telita y 150gr de papas fritas.", price: 10.00, category: "gratinados" },
    { id: "g3", name: "El Pizzero", description: "Canilla, carne de lomito, pechuga de pollo, mozzarella, maíz, tocineta, jamón y 150gr de papas fritas.", price: 11.00, category: "gratinados" },

    // COMBO BURGER (Include in Burger Category)
    { id: "b1", name: "Combo Burger Pollo", description: "150 gr de pollo, lechuga, tomate, cebolla, huevo, tocineta, queso cheddar tipo americano Kraft y salsas + 150gr de papas fritas", price: 7.00, category: "burger" },
    { id: "b2", name: "Combo Burger Carne", description: "150 gr de carne, lechuga, tomate, cebolla, huevo, tocineta, queso cheddar tipo americano Kraft y salsas + 150gr de papas fritas", price: 8.00, category: "burger" },

    // BURGER 
    { id: "b3", name: "Carne Burger", description: "300gr de carne, lechuga, tomate, cebolla, huevo, jamón, queso amarillo, tocineta, repollo, papas de perro y salsas.", price: 11.00, category: "burger" },
    { id: "b4", name: "Pollo Burger", description: "350 gr de filet de pollo, lechuga, tomate, cebolla, huevo, jamón, queso amarillo, tocineta, repollo, papas de perro y salsas.", price: 9.50, category: "burger" },
    { id: "b5", name: "Chuleta Burger", description: "400 gr de chuleta ahumada, lechuga, tomate, cebolla, huevo, jamón, queso amarillo, tocineta, repollo, papas de perro y salsas.", price: 10.50, category: "burger" },
    { id: "b6", name: "On Fire", description: "2 carnes de 150 gr, cebolla caramelizada, chorizo, tocineta, queso cheddar tipo americano Kraft y la salsa de la casa.", price: 12.00, category: "burger" },
    { id: "b7", name: "Mixta", description: "Carne Pollo / Pollo Chuleta / Carne Chuleta", price: 16.00, category: "burger" },
    { id: "b8", name: "Americana", description: "2 carnes, 2 queso cheddar tipo americano Kraft, tocineta, pepinillo, huevo y salsas", price: 10.00, category: "burger" },
    { id: "b9", name: "Full Chesse", description: "150gr de pollo o carne, lechuga, tomate, cebolla, huevo, tocineta, queso mozzarella empanizado + 150gr de papas fritas", price: 10.00, category: "burger" },
    { id: "b10", name: "Crispy King", description: "200gr de pollo crispy, lechuga, tomate, huevo, tocineta, salsas y queso americano", price: 10.00, category: "burger" },
    { id: "b11", name: "Tolinga Burger", description: "2 carnes, queso mozzarella empanizado, tocineta, pepinillo, huevo y salsas + 150 gr de papas", price: 12.00, category: "burger" },
    { id: "b12", name: "Hambur Keto", description: "300 gr de carne o 300 gr de pollo, lechuga, tomate, cebolla, 2 lonjas de queso cheddar tipo americano Kraft y salsas.", price: 6.00, category: "burger" },

    // SHAWARMAS
    { id: "s1", name: "Shawarma Carne", description: "300 gr de carne, lechuga, tomate, pepino y salsa de ajo", price: 7.00, category: "shawarmas" },
    { id: "s2", name: "Shawarma Pollo", description: "300 gr de filet de pollo, lechuga, tomate, pepino y salsa de ajo", price: 7.00, category: "shawarmas" },
    { id: "s3", name: "Shawarma Mixto", description: "150 gr de filet de pollo, 150gr de carne, lechuga, tomate, pepino y salsa de ajo", price: 7.00, category: "shawarmas" },
    { id: "s4", name: "Sándwich de Falafel", description: "Falafel, lechuga, tomate, pepino y salsa de ajo", price: 6.00, category: "shawarmas" },

    // KIDS
    { id: "k1", name: "Nuggets con Papas", description: "4 unidades de nuggets, 150 gr de papas fritas y salsa de tomate", price: 5.00, category: "kids" },
    { id: "k2", name: "Burger Kids", description: "Carne o pollo, salsa de tomate, mayonesa y queso amarillo + 100gr de papas fritas", price: 5.00, category: "kids" },
    { id: "k3", name: "Cajita King", description: "Burguer, Nuggets ó tequeños + Papas fritas + Bebida + Sorpresa", price: 9.00, category: "kids" },

    // PAPAS
    { id: "pa1", name: "Papas Fritas", description: "400gr de papas fritas", price: 4.50, category: "papas" },
    { id: "pa2", name: "Salchipapas", description: "200gr de papas fritas, 2 salchichas tipo wieners, salsa de tomate, queso amarillo", price: 5.00, category: "papas" },
    { id: "pa3", name: "Papas Mixtas", description: "300 gr de papas fritas, 300gr de carne y/o pollo, guasacaca, salsa de tomate, queso amarillo y maíz en grano", price: 10.00, category: "papas" },
    { id: "pa4", name: "Papas Cheddar con Tocineta", description: "300gr de papas fritas, tocineta, queso fundido.", price: 7.50, category: "papas" },

    // IMPERDIBLES
    { id: "imp1", name: "Submarino", description: "250 gr de carne, pollo ó mixto, queso fundido y queso cheddar tipo americano Kraft, cebolla y tocineta sofrita + 200gr de papas fritas", price: 9.00, category: "imperdibles" },
    { id: "imp2", name: "Triángulo King", description: "Pan árabe, 150 gr de pollo, tomate, lechuga, huevo, jamón, queso y tocineta.", price: 7.00, category: "imperdibles" },
    { id: "imp3", name: "Granjero", description: "150 gr de pollo a la plancha ó pollo empanizado, lechuga, tomate, queso cheddar tipo americano Kraft y sus salsas + 100 gr de papas fritas", price: 7.00, category: "imperdibles" },
    { id: "imp4", name: "Parrilla King", description: "500gr de carne, 500gr de pollo, 1 chorizo, ensalada mixta, pan con ajo, morcilla y 250gr de papas fritas", price: 25.00, category: "imperdibles" },
    { id: "imp5", name: "Ensalada Cesar", description: "Lechuga, tocineta, croutones, queso parmesano, aderezo y pollo a la plancha", price: 7.00, category: "imperdibles" },
    { id: "imp6", name: "Ración de Tequeños", description: "6 unidades", price: 5.00, category: "imperdibles" },
    { id: "imp7", name: "Tenders de Pollo", description: "100 gr de tiras de pollo crispy acompañado con 150 gr de papas fritas", price: 6.00, category: "imperdibles" },

    // EXTRAS
    { id: "ex1", name: "Huevo", description: "Extra", price: 0.50, category: "extras" },
    { id: "ex2", name: "Queso Telita", description: "Extra", price: 1.00, category: "extras" },
    { id: "ex3", name: "Pan al Ajillo", description: "Extra", price: 1.00, category: "extras" },
    { id: "ex4", name: "Chorizo", description: "Extra", price: 1.50, category: "extras" },
    { id: "ex5", name: "Mozzarella 150G", description: "Extra", price: 2.00, category: "extras" },
    { id: "ex6", name: "Papas de Perro", description: "Extra", price: 0.50, category: "extras" },
    { id: "ex7", name: "Maíz", description: "Extra", price: 0.50, category: "extras" },
    { id: "ex8", name: "Tocineta", description: "Extra", price: 1.50, category: "extras" },
    { id: "ex9", name: "Jamón y Queso", description: "Extra", price: 1.50, category: "extras" },
    { id: "ex10", name: "200 GR Chuleta", description: "Extra", price: 3.50, category: "extras" },
    { id: "ex11", name: "150 GR Pollo Crispy", description: "Extra", price: 3.50, category: "extras" },
    { id: "ex12", name: "200 GR de Filete de Pollo", description: "Extra", price: 3.00, category: "extras" },
    { id: "ex13", name: "150 GR de Pollo de Shawarma", description: "Extra", price: 3.50, category: "extras" },
    { id: "ex14", name: "200 GR de Carne de Pepito", description: "Extra", price: 4.00, category: "extras" },
    { id: "ex15", name: "150 GR de Lomito", description: "Extra", price: 4.50, category: "extras" },

    // BEBIDAS Y JUGOS
    { id: "beb1", name: "Refresco Botella", description: "", price: 1.00, category: "bebidas" },
    { id: "beb2", name: "Refresco de Lata", description: "", price: 2.00, category: "bebidas" },
    { id: "beb3", name: "Refresco 1 L", description: "", price: 1.50, category: "bebidas" },
    { id: "beb4", name: "Refresco 1.5 L", description: "", price: 2.00, category: "bebidas" },
    { id: "beb5", name: "Malta de Botella", description: "", price: 0.75, category: "bebidas" },
    { id: "beb6", name: "Malta de Lata", description: "", price: 1.00, category: "bebidas" },
    { id: "beb7", name: "Lipton 1.5 L", description: "", price: 4.00, category: "bebidas" },
    { id: "beb8", name: "Nestea", description: "", price: 2.00, category: "bebidas" },
    { id: "beb9", name: "Yukery Botella", description: "", price: 1.00, category: "bebidas" },
    { id: "beb10", name: "Yukery 500ML", description: "", price: 2.00, category: "bebidas" },
    { id: "beb11", name: "Yukery 1.5 L", description: "", price: 4.00, category: "bebidas" },
    { id: "beb12", name: "Gatorade", description: "", price: 2.00, category: "bebidas" },
    { id: "beb13", name: "Té Lipton", description: "", price: 2.00, category: "bebidas" },
    { id: "beb14", name: "Jugo de Lata", description: "", price: 1.50, category: "bebidas" },
    { id: "beb15", name: "Agua 600ML", description: "", price: 1.00, category: "bebidas" },
    { id: "beb16", name: "Agua 1.5L", description: "", price: 1.50, category: "bebidas" },
    { id: "beb17", name: "Agua Sparking", description: "", price: 1.50, category: "bebidas" },
    { id: "beb18", name: "Soda de Lata", description: "", price: 2.00, category: "bebidas" },
    { id: "beb19", name: "Cerveza Botella", description: "", price: 0.75, category: "bebidas" },
    { id: "beb20", name: "Cerveza de Lata", description: "", price: 1.00, category: "bebidas" },
    { id: "beb21", name: "Promo de Cerveza", description: "Consultar promoción", price: 0.00, category: "bebidas" }, // Dummy price, needs clarification

    // JUGOS Y MERENGADAS (Combined into BEBIDAS via tab logic, but keeping same category ID for ease)
    { id: "jug1", name: "Jugo de Parchita", description: "Jugo Natural", price: 3.00, category: "bebidas" },
    { id: "jug2", name: "Jugo de Piña", description: "Jugo Natural", price: 3.00, category: "bebidas" },
    { id: "jug3", name: "Jugo de Fresa", description: "Jugo Natural / Merengada", price: 3.00, category: "bebidas" },
    { id: "jug4", name: "Jugo de Lechoza", description: "Jugo Natural", price: 3.00, category: "bebidas" },
    { id: "jug5", name: "Jugo de Guanábana", description: "Jugo Natural", price: 3.00, category: "bebidas" },
    { id: "jug6", name: "Jugo de Melón", description: "Jugo Natural", price: 3.00, category: "bebidas" },
    { id: "jug7", name: "Jugo de Mora", description: "Jugo Natural", price: 3.00, category: "bebidas" },
    { id: "jug8", name: "Jugo de Durazno", description: "Jugo Natural", price: 3.00, category: "bebidas" },
    { id: "jug9", name: "Jugo de Guayaba", description: "Jugo Natural", price: 3.00, category: "bebidas" },
    { id: "jug10", name: "Merengada de Cambur", description: "Merengada", price: 3.00, category: "bebidas" },
    { id: "jug11", name: "Merengada de Cerelac", description: "Merengada", price: 3.50, category: "bebidas" },
    { id: "jug12", name: "Merengada de Toddy", description: "Merengada", price: 3.50, category: "bebidas" },
    { id: "jug13", name: "Merengada de Fresa", description: "Merengada", price: 3.50, category: "bebidas" },
    { id: "jug14", name: "Merengada de Oreo", description: "Merengada", price: 3.50, category: "bebidas" },
    { id: "jug15", name: "Merengada de Chocolate", description: "Merengada", price: 3.50, category: "bebidas" }
];
