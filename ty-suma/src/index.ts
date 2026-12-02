function calculatePrice(sale: [string, number, number, boolean]) {
  const [productName, unitPrice, amount, paid] = sale;
  let total = unitPrice * amount;
  console.log(
    `Producto: ${productName} \nPrecio unitario:$ ${unitPrice} \nCantidad: ${amount}\nTotal: ${total}\nEstado: ${paid ? "Pagado" : "Aún no ha pagado"}`,
  );
}

calculatePrice(["Piñata Hello Kitty", 450, 2, true]);

let product: [string, number, boolean];

product = ["Piñata Kuromi", 450, true];
console.log(product);
product[1] = 500;

console.log(
  product[1],
  "Esto se supone que es el valor reasignado porque sí es posible modificar un valor ",
);

// ============= AQUÍ INICIANDO LOS GENERICS <T> CON FUNCTIONS ==============

function getValue<T>(value: T): T {
  return value;
}

const productT = getValue<string>("Piñata Rilakkuma");
const priceT = getValue<number>(450);
const availableT = getValue<boolean>(true);

console.log(`Producto: ${productT}`);
console.log(`Precio: ${priceT}`);
console.log(`Disponible: ${availableT}`);

//============ GENERICS WITH ARRAYS===========0
function getLast<T>(items: [T, ...T[]]): T {
  return items[items.length - 1]!;
}

const last = getLast<string>([
  "My meloddy",
  "Rilakkuma",
  "Hello Kitty",
  "Capibara",
  "Pikachu",
]);
console.log(`El último elemento del array es ${last}`);

console.log("ROSARIO FUENTES GARCIA");

//=========== PARTIAL =========

interface Stick {
  name: string;
  stock: number;
  available: boolean;
  price: number;
  colors: string[];
}

const updatedPinata: Partial<Stick> = {
  name: "Stick Piñata 45 cm",
  stock: 40,
  price: 45,
  colors: ["blue", "red", "purple"],
};

console.log(
  `El ${updatedPinata.name} tiene disponibiliad de ${updatedPinata.stock}, con precio de ${updatedPinata.price} cada, con colores de ${updatedPinata.colors}`,
);

interface ProductoPinata {
  name: string;
  price: number;
  stock: number;
  available: boolean;
  size: number;
}

type PinataInventory = Pick<ProductoPinata, "name" | "stock" | "available">;
// ahora pinata inventory tiene unicamente name, stock y available.
const inventoryItem: PinataInventory = {
  name: "Piñata Pastel",
  stock: 5,
  available: true,
};

console.log(
  `Datos de inventory item ${inventoryItem.name}, ${inventoryItem.stock}, ${inventoryItem.available}`,
);

type PinataVenta = Omit<ProductoPinata, "stock" | "size">;

const productoVenta: PinataVenta = {
  name: "Piñata pastel boda",
  available: true,
  price: 950,
};
console.log(productoVenta);

// ====== TIPO RECORD =======

type Sizes = "small" | "medium" | "large";

type sizePrice = Record<Sizes, number>;

const prices: sizePrice = {
  small: 180,
  medium: 360,
  large: 560,
};

console.log(
  `Configured prices for sizes are small ${prices.small}, medium: ${prices.medium}, large: ${prices.large}`,
);
//===== Objeto que almacene el stock disponible de las categorías

type Category = "cakePinata" | "numbers" | "christmasLight";

type InventarioCategorias = Record<Category, number>;

const inventario: InventarioCategorias = {
  cakePinata: 14,
  numbers: 20,
  christmasLight: 12,
};

console.log(
  `Inventario de cake piñaatas: ${inventario.cakePinata} y de numeros ${inventario.numbers} y de Christmas lights de ${inventario.christmasLight}`,
);

//== Tema práctico con Required <T,K>;
interface PinataPokemon {
  name: string;
  price?: number;
  stock?: boolean;
  available: boolean;
  size: number;
}

type PinataCompleta = Required<PinataPokemon>;
const producto: PinataCompleta = {
  name: "Piñata Pikachu",
  price: 240,
  stock: true,
  available: true,
  size: 54,
};

console.log(
  ` Mi producto de piñata required es ${producto.name}, el precio es de ${producto.price}, ${producto.stock ? "sí" : "no"} hay stock ${producto.available ? "disponible" : "no disponible"}, y mide ${producto.size} cm de alto`,
);

// UTILITY TYPES QUE TABAJAN CON UNIONS

type PinataSize = "small" | "medium" | "large" | "extra-large";

type AvailableSizeKitty = Exclude<
  PinataSize,
  "medium" | "large" | "extra-large"
>;

let sizeA: AvailableSizeKitty;

sizeA = "small";

console.log(`El tamaño permitido para las piñatas de Hello Kitty es ${sizeA}`);

type Sections =
  | "piñatas"
  | "numbers"
  | "garlands"
  | "christmas lights"
  | "candies";

type Home = Extract<Sections, "garlands" | "christmas lights">;

const cat: Home = "christmas lights";

console.log(`Esto es una categoría de Home y es ${cat}`);

//NonNullable<T>

type ProductDescription = string | undefined | null;

type ValidDescription = NonNullable<ProductDescription>;

const pinataDescription: ValidDescription =
  "This beautiful piñata its all you want for christmas";

console.log(`Piñata description ${pinataDescription}`);

/// ReturnType<T> permite obtener automàticamente el tipo de dato que devuelve una función
//hago una simple función que devuelve un objeto, porque Ts puede inferir que esta función devuelve un objeto con tres propiedades

function getProductInformation() {
  return {
    id: 101,
    name: "Piñata birthday cake",
    price: 450,
    available: true,
    category: "cakes",
    size: 56,
  };
}
console.log(
  "- - - - - - - - Esto es antes de que se ejecute la función de retorno de tipo - - - - - - - - - - -",
);
type ObjectTypeCake = ReturnType<typeof getProductInformation>;

const validCake: ObjectTypeCake = {
  id: 104,
  name: "Wedding pink cake",
  price: 450,
  available: true,
  category: "cakes",
  size: 14,
};
console.log(
  `El producto de cake resultante es ${validCake.id}, ${validCake.name}, mide ${validCake.size} cm`,
);

//Parameters <T> permite obtener el tipo de los parámetros que recibe una función
//creo una función para registrar mi producto de tipo piñata

function createProduct(name: string, price: number, stock: number) {
  return { name, price, stock };
}
// ahora quiero obtener el tipo de sus parámetros de name, price, stock
type ProductPams = Parameters<typeof createProduct>;
// creamos una tupla con esos parametros
const productParams: ProductPams = ["Piñata Kuromi", 450, 4];
console.log(`Mi tupla resultante fue ${productParams}`);

console.log(
  " - - - - -Aquí es donde repaso lo aprendido pero casi olvidado - - - - - - ",
);
console.log("¯\_(ツ)_/¯");
//Reto 1
interface Pinata {
  name: string;
  price: number;
  stock: number;
  available: boolean;
  size?: number;
}

type PinataSSize = "small" | "medium" | "large" | "extra-large";

type PinataUpdate = Partial<Pinata>;

const myPinataCake: PinataUpdate = {
  name: "Piñata Cake quinceañera",
  price: 450,
  size: 450,
};

console.log(
  `Los datos de la piñata cake son: ${myPinataCake.name}, su precio es de $${myPinataCake.price}, su tamaño es de ${myPinataCake.size} cm`,
);

//RETO 2

type PinataBasicInfo = Pick<Pinata, "name" | "price">;

const myBasicCake: PinataBasicInfo = {
  name: "Pink Cake Birthday",
  price: 800,
};

console.log(
  `El segundo reto me dice que solo cree n tipoo que permita name and price: ${myBasicCake.name}  y el precio es de ${myBasicCake.price} `,
);

// RETO 3 com Omit

type PinataWithoutStock = Omit<Pinata, "stock" | "available">;

const myPinataNoStock: PinataWithoutStock = {
  name: "Piñata ",
  price: 781,
};
console.log(
  `Este es el tercer reto y decidí abordarlo con Omit ${myPinataNoStock.name}, ${myPinataNoStock.price}`,
);
//RETO 4
type kidsSizes = Exclude<PinataSSize, "large" | "extra-large">;

//RETO 5
type PremiumSizes = Extract<PinataSSize, "large" | "extra-large">;

//RETO 6

function createCake() {
  return { name: "wedding cake", price: 789, size: 65 };
}

type typeCakeFunction = ReturnType<typeof createCake>;

const myNewCake: typeCakeFunction = {
  name: "Adrian's Wedding",
  price: 950,
  size: 75,
};

console.log(
  `Este es el reto 5. El resultado es ${myNewCake.name} /n $${myNewCake.price} y  ${myNewCake.size}`,
);

//PARAMETERS

function createCakeParams(
  name: string,
  price: number,
  size: number,
  isCustom: boolean,
) {
  return { name, price, size, isCustom };
}

type typeParamsCake = Parameters<typeof createCakeParams>;

const myCakeData: typeParamsCake = ["Piñata Wedding cake", 950, 70, true];

console.log(myCakeData);

// MODULO 14 — CLASES

class GoodGreeter {
  name: string;
  music: string;
  age: number;
  lang: string;
  constructor(name: string, music: string, age: number, lang: string) {
    this.name = name;
    this.music = music;
    this.age = age;
    this.lang = lang;
  }
}

class Cake {
  name: string;
  price: number;
  diameter: number;
  isCustom: boolean;
  constructor(
    name: string,
    price: number,
    diameter: number,
    isCustom: boolean,
  ) {
    this.name = name;
    this.price = price;
    this.diameter = diameter;
    this.isCustom = isCustom;
  }

  ShowCakeInformation() {
    console.log(
      `La piñata ${this.name}, cuesta ${this.price} y mide ${this.diameter} de diámetro, y esta piñata ${this.isCustom ? "sí" : "no"} es personalizable `,
    );
  }
}

//I'M GONNA GREATE A OBJECT BASED ON ITS CLASS

const cakeBirthdayPiñata = new Cake("HBD Piñata", 230, 45, true);
const weddingPiñata = new Cake("Wedding Party", 1500, 55, false);

// AND NOW, I'M GONNA USE ITS METHODS

console.log("- - - - - - - apartir de aquí muestro sus método - - - - - - -");
cakeBirthdayPiñata.ShowCakeInformation();
weddingPiñata.ShowCakeInformation();

class Sanrio {
  public name: string;
  public size: number;
  isCustom: boolean;
  price: number;
  protected available: boolean;
  protected material: string;

  constructor(
    name: string,
    isCustom: boolean,
    price: number,
    size: number,
    available: boolean,
    material: string,
  ) {
    this.name = name;
    this.isCustom = isCustom;
    this.price = price;
    this.size = size;
    this.available = available;
    this.material = material;
  }

  showInformation() {
    console.log(
      `El precio de ${this.name} es de ${this.price}. En el tamaño de ${this.size} cm, el cual ${this.isCustom ? "sí" : "no"} es personalizable, y actualmente ${this.available ? "" : "no"} se encuentra dispnible para compra.`,
    );
  }
}

class PremiumSanrio extends Sanrio {
  showPremiumInformation() {
    console.log(`Esto muestra información adicional de las propiedades protected:
      
      ${this.available}, ${this.price}, ${this.isCustom}, ${this.material}`);
  }
}

const pinataHelloKitty = new Sanrio(
  "Piñata Hello Kitty conejo",
  true,
  289,
  45,
  true,
  "cartón",
);

pinataHelloKitty.showInformation();
console.log(pinataHelloKitty.isCustom);
console.log(pinataHelloKitty.price);

class Productos {
  readonly id: number;
  name: string;
  price: number;
  readonly category: string;

  constructor(id: number, name: string, price: number, category: string) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  public showInformtion() {
    console.log(`Esta es la información de una de mis instancias de Productos:
    ${this.id}, ${this.name}, ${this.price} and ${this.category}
      `);
  }
}

const myCake = new Productos(1, "Birthday cake", 450, "Piñatas");
// esto no debe de funcionar myCake.category = "Piñatas";

console.log(myCake.name);
myCake.name = "Happry Birthday";
console.log(
  "Esto ocurre desués de la reasignación del valor de name, pasa de Birthday cake a Happy Birthday",
);
myCake.showInformtion();

//Esta es mi clase general de prodcuto de piñatas, characterPinata, NumberPinata,Garland and a CandyHolderi
// todas compartiran propiedades como, id,name,price,available, stock, isAvailable(), isCustom, description, category.

class PandasProduct {
  constructor(
    id: number,
    name: string,
    price: number,
    stock: number,
    isAvailable: boolean,
    isCustom: boolean,
    description: string,
    category: string,
  ) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
    this.isAvailable = isAvailable;
    this.isCustom = isCustom;
    this.description = description;
    this.category = category;
  }
  id: number;
  name: string;
  price: number;
  stock: number;
  isAvailable: boolean;
  isCustom: boolean;
  description: string;
  category: string;
}

class NumberPinata extends PandasProduct {
  number: number;
  height: number;
  balloonType: string;
  constructor(
    id: number,
    name: string,
    price: number,
    stock: number,
    isAvailable: boolean,
    isCustom: boolean,
    description: string,
    category: string,
    number: number,
    height: number,
    balloonType: string,
  ) {
    super(id, name, price, stock, isAvailable, isCustom, description, category);
    this.number = number;
    this.height = height;
    this.balloonType = balloonType;
  }

  showNumberInformation() {
    console.log(`This is the complete information
           
      ${this.id}, ${this.name}, ${this.price}, ${this.stock}, ${this.isAvailable}, ${this.isCustom}, ${this.description}, ${this.category}, ${this.number}, ${this.height}, ${this.balloonType} `);
  }
}

class CakePinata extends PandasProduct {}

class PokemonPinata extends PandasProduct {}

class SanrioPinata extends PandasProduct {}

class CandyHolder extends PandasProduct {}

class Garland extends PandasProduct {
  materials: string[];
  length: number;
  customText: string | undefined;

  constructor(
    id: number,
    name: string,
    price: number,
    stock: number,
    isAvailable: boolean,
    isCustom: boolean,
    description: string,
    category: string,
    materials: string[],
    length: number,
    customText?: string,
  ) {
    super(id, name, price, stock, isAvailable, isCustom, description, category);
    this.materials = materials;
    this.length = length;
    this.customText = customText;
  }

  showGarlandOwnPros() {
    console.log(
      `Las propiedades adicionales son materiales, ${this.materials}, ${this.customText ?? " "} , y mide ${this.length} m}`,
    );
  }
}

const numberFour = new NumberPinata(
  14,
  "Piñata número ocho fiesta decoración infantil",
  450,
  14,
  true,
  false,
  "Hermosa piñata de colores arcoíris pensada en la distribución",
  "piñatas de tambor",
  4,
  50,
  "metalic",
);
//95585249;
numberFour.showNumberInformation();
console.log(numberFour.number);

const hearthCandyHolder = new CandyHolder(
  187,
  "Candy Holder Hello Kitty",
  450,
  45,
  true,
  false,
  "Hermosos dulceros en forma de corazón, contiene 20 dulceros individuales de diferentes colores",
  "Candy Holders",
);

console.log(
  "Esto muestra la información de mi instancia de Candy Holder, una declarada para las formas de corazón 💗",
);
console.log(hearthCandyHolder.name);
console.log(hearthCandyHolder.description);
console.log(hearthCandyHolder.price);

const helloKittGarland = new Garland(
  244,
  "Guirnalda de Pochaco",
  50,
  4,
  true,
  false,
  "Guirnalda de personaje pochacco, para fiestas de cumpleaños y eventos con temática de Hello Kitty",
  "Guirnaldas",
  ["Foami", "Diamantina", "liston"],
  3,
  "Rebecca",
);

//esta es la instancia de las guirnaldas que me faltaba
console.log("esta es la instancia de las guirnaldas que me faltaba");
helloKittGarland.showGarlandOwnPros();

const pokemonGarland = new Garland(
  88,
  "Guirnalda de Pokémon",
  45,
  4,
  true,
  true,
  "Esta debe ser la guirnalda sin nombre",
  "Guirnaldas ",
  ["Foami", "listón"],
  3,
);
