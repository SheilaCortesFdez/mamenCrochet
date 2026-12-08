/* ═══════════════════════════════════════════
   mCrochet — catalog.js
   Catálogo de productos.
   Para añadir un producto nuevo:
   1. Pon la imagen en la carpeta img/
   2. Añade una entrada aquí abajo
   ═══════════════════════════════════════════ */
var catalogData = [
  {
    id: 1,
    name: "Hollow Knight",
    category: "Fantasía",
    price: 20.00,
    stock: "Disponible por encargo",
    image: "img/elCaballeroHornet.jpg",
    description: { es: "Amigurumis de crochet hechos a mano inspirados en The Knight y Hornet de Hollow Knight.", en: "Handmade crochet amigurumi inspired by The Knight and Hornet from Hollow Knight. Carefully crafted with quality materials and great attention to detail, they're perfect for collectors, fans of the game, home décor, or as a unique gift.." }
  },
   {
     id: 2,
     name: "Huntrix",
     category: "Muñeca",
     price: 60.00,
     stock: "Disponible por encargo",
     image: "img/huntrix.jpg",
     description: { es: "¡El grupo completo de HUNTRIX convertido en adorables muñecos de crochet! (Precio por muñeca - 20€)", en: "The full HUNTRIX group recreated as adorable handmade crochet dolls! Each character has been carefully crocheted with patience and dedication, capturing their unique details and personality." }
   },
  {
    id: 3,
    name: "Grinch",
    category: "Fantasía",
    price: 10.00,
    stock: "Disponible por encargo",
    image: "img/grinch.jpg",
    description: { es: "Amigurumi navideño popular, tejido generalmente en verde con punto bajo, caracterizado por una expresión gruñona, ojos amarillos de seguridad, cejas bordadas y a menudo con traje rojo de fieltro o lana.", en: "Popular Christmas amigurumi, usually knitted in green with single crochet, characterized by a grumpy expression, yellow safety eyes, embroidered eyebrows and often with a red felt or wool suit." }
  },
  {
    id: 4,
    name: "Novia Cadaver",
    category: "Fantasía",
    price: 25.00,
    stock: "Disponible por encargo",
    image: "img/noviaCadaver.jpg",
    description: { es: "Amigurumi gótico-tierno, generalmente tejido con hilo de algodón en tonos azul pálido, blanco y gris. Caracterizada por un vestido de novia andrajoso, cabello largo azul, detalles bordados (ojos, cicatrices) y a menudo un velo de novia.", en: "A cute gothic amigurumi, usually crocheted with cotton yarn in pale blue, white, and gray tones. Characterized by a tattered wedding dress, long blue hair, embroidered details (eyes, scars), and often a bridal veil, it is made using basic techniques and double crochet stitches." }
  },
  {
    id: 5,
    name: "Simba",
    category: "Animal",
    price: 30.00,
    stock: "Disponible por encargo",
    image: "img/simba.jpg",
    description: { es: "Peluche tejido a mano, generalmente con hilo de algodón color marrón-dorado y crema", en: "Hand-knitted plush toy, usually made with brown-gold and cream colored cotton yarn" }
  },
  {
    id: 6,
    name: "Sony",
    category: "Fantasía",
    price: 30.00,
    stock: "Disponible por encargo",
    image: "img/sony.jpg",
    description: { es: "Muñeco tejido a mano, generalmente diseñado con la técnica japonesa de amigurumi (tejido en espiral con puntos bajos), que representa al famoso erizo azul de los videojuegos.", en: "A hand-knitted doll, usually designed using the Japanese amigurumi technique (knitting in a spiral with single crochet stitches), representing the famous blue hedgehog from video games." }
  },
  {
    id: 7,
    name: "Tarta de Fresa",
    category: "Muñeca",
    price: 20.00,
    stock: "Disponible por encargo",
    image: "img/tartaFresa.jpg",
    description: { es: "Un dulce amigurumi con forma de tarta de fresa, tejido a mano con mucho cariño. Su diseño tierno y colorido lo convierte en un detalle perfecto para decorar cualquier rincón, regalar o añadir a una colección de amigurumis.", en: "A sweet strawberry cake-shaped amigurumi, lovingly handmade. Its cute, colorful design makes it a perfect decorative accent, a lovely gift, or a great addition to an amigurumi collection. Each piece is handcrafted, so it may feature small details that make it unique." }
  },
     {
       id: 8,
       name: "Bebé Triceratops",
       category: "Animal",
       price: 15.00,
       stock: "Disponible por encargo",
       image: "img/pinkDino.jpg",
       description: { es: "Bebé Triceratops de color rosa.", en: "Pink Baby Triceratops." }
     },
      {
        id: 9,
        name: "Dulce Primavera",
        category: "Muñeca",
        price: 25.00,
        stock: "Disponible por encargo",
        image: "img/muñecaAzul.jpg",
        description: { es: "Muñeca amigurumi tejida a mano con crochet, de cabello rosa y un delicado conjunto en tonos pastel con sombrero y un pequeño bolsito de rana.", en: "Handmade crochet amigurumi doll with pink hair, wearing a charming pastel outfit, matching hat, and a cute little frog purse. Carefully crafted with attention to every detail, this one-of-a-kind doll is perfect for display, collecting, or as a thoughtful gift." }
      },
     {
       id: 10,
       name: "Ratoncita Hada Blanca",
       category: "Animal",
       price: 20.00,
       stock: "Disponible por encargo",
       image: "img/sleepRat.jpg",
       description: { es: "Una encantadora ratoncita tejida a crochet con un delicado vestido blanco, gorrito puntiagudo con pompón y un simpático flequillo amarillo. Sus grandes orejas, mejillas sonrosadas y pequeña lengüita le dan una expresión dulce y divertida.", en: "A charming crochet mouse featuring a delicate white dress, a pointed hat with a fluffy pom-pom, and cheerful yellow bangs. Her oversized ears, rosy cheeks, and tiny tongue create an adorable and playful expression. Handmade using the amigurumi technique, this cute doll is perfect for decoration, gifting, or adding to any crochet character collection." }
     },
   {
     id: 11,
     name: "Muñeca Multicolor",
     category: "Muñeca",
     price: 25.00,
     stock: "Disponible por encargo",
     image: "img/muñecaMulticolor.jpg",
     description: { es: "Una encantadora muñeca tejida a crochet con un delicado vestido multicolor, gorrito a juejo con el vestido y un preciso ramo de flores. Sus  mejillas sonrosadas le dan una expresión dulce y cálida. ", en: "A charming crochet doll featuring a delicate multicolored dress, a matching hat, and a lovely bouquet of flowers. Her rosy cheeks give her a sweet, warm expression. Handmade using the amigurumi technique, she is perfect for decoration, gifting, or adding to a collection of crocheted characters." }
   },
   {
     id: 12,
     name: "Ricitos de Oro",
     category: "Muñeca",
     price: 25.00,
     stock: "Disponible por encargo",
     image: "img/ricitosDeOro.jpg",
     description: { es: "Niña curiosa, traviesa y dulce apariencia, famosa por su larga y brillante cabellera rubia y rizada.", en: "A curious, mischievous girl with a sweet appearance, famous for her long, shiny, curly blonde hair." }
   },
   {
       id: 13,
       name: "Niño Dj",
       category: "Muñeco",
       price: 22.00,
       stock: "Disponible por encargo",
       image: "img/rapero.jpg",
       description: { es: "Este pequeño aventurero de crochet está listo para llenar de música y alegría cualquier rincón de la casa. Tejido completamente a mano, puntada a puntada, es una pieza única creada con paciencia, dedicación y mucho amor.", en: "This little crochet adventurer is ready to fill any corner of the home with music and joy. Entirely handmade, stitch by stitch, it is a unique piece created with patience, dedication, and lots of love." }
   },
  {
    id: 14,
    name: "Pingüinos enamorados",
    category: "Animal",
    price: 10.00,
    stock: "Disponible por encargo",
    image: "img/PingüinosPareja.png",
    description: { es: "🐧💕 ¡Pequeños pingüinitos hechos a mano! Pareja de adorables pingüinos amigurumi tejidos a crochet, con mucho mimo y detalle. En tonos rosa y negro, con sus alitas, patitas y caritas llenas de encanto. (Puedes elegir el color de la pareja). Ideales como llaveros, para regalar o para llevar siempre contigo. ", en: "🐧💕 Little handmade penguins! A pair of adorable crocheted amigurumi penguins, made with lots of care and attention to detail. In pink and black tones, with their little wings, feet, and faces full of charm. (You can choose the color of the pair). Perfect as keychains, gifts, or to carry with you everywhere." }
  },
  {
    id: 15,
    name: "Geisha",
    category: "Muñeca",
    price: 26.00,
    stock: "Disponible por encargo",
    image: "img/Geisha.png",
    description: { es: "Preciosa muñeca japonesa tejida a crochet, con un elegante kimono azul decorado con pequeñas flores, peinado tradicional y delicados detalles artesanales.", en: "Beautiful Japanese crocheted doll, with an elegant blue kimono decorated with small flowers, traditional hairstyle and delicate handcrafted details." }
  },
  {
    id: 16,
    name: "Pareja de Osos",
    category: "Animal",
    price: 30.00,
    stock: "Disponible por encargo",
    image: "img/parejaOsos.jpg",
    description: { es: "🐻💕 Pareja de ositos amigurumi hechos a mano. Una tierna pareja de ositos, hembra y macho, tejidos a crochet con mucho cariño y cuidando cada detalle. Dos muñequitos llenos de dulzura, ideales para regalar, decorar o celebrar el amor.", en: "🐻💕 Handmade amigurumi bear couple. A sweet pair of bears, female and male, crocheted with lots of love and attention to detail. Two little dolls full of sweetness, perfect for gifting, decorating, or celebrating love." }
  },
  {
    id: 17,
    name: "Mamá y Papá Noel",
    category: "Navidad",
    price: 30.00,
    stock: "Disponible por encargo",
    image: "img/parejaNoel.jpg",
    description: { es: "🎅🎄 Papá y Mamá Noel amigurumi hechos a manoUna entrañable pareja navideña tejida a crochet con mucho cariño y cuidando cada detalle.Dos preciosos muñequitos llenos de ternura, perfectos para decorar tu hogar esta Navidad o para regalar algo especial.", en: "🎅🎄Handmade Amigurumi Santa and Mrs. Claus A lovable Christmas couple crocheted with lots of care and attention to detail.Two adorable little dolls full of tenderness, perfect for decorating your home this Christmas or giving as a special gift." }
  }
];

