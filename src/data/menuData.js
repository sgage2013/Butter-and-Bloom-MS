import pumpkinSpiceCinnamonRolls from '../assets/PSCR.jpg'
import mapleCookies from '../assets/maple-pecan.jpg'
import pumpkinPie from '../assets/pumpkin-pie.jpg'
import pumpkinBread from '../assets/pumpkin-bread.jpg'


export const seasonalHighlights = [
  {
    id: "s1",
    title: "Pumpkin Spice Cinnamon Rolls",
    category: "Cinnamon Rolls",
    description:
      "Warm, soft cinnamon rolls packed with a cozy pumpkin spice and topped with house-made icing.",
    badge: "Fall Favorite",
    image: pumpkinSpiceCinnamonRolls,
   
  },
  // {
  //     id: 's2',
  //     title: 'Gingerbread Cookies',
  //     category: 'Cookies',
  //     desciption: 'Classic holiday gingerbread cookies baked with warm spices and baked fresh to order.',
  //     badge: 'Holiday Special',
  // },
  {
    id: "s3",
    title: "Maple Pecan Cookies",
    category: "Cookies",
    description:
      "Rich maple-infused dough packed with roasted pecans for the perfect crunch.",
    badge: "Fall Favorite",
    image: mapleCookies,
  },
  {
    id: "s4",
    title: "Pumpkin Pie",
    category: "Pies",
    description: "Smooth, spiced holiday classic in a flaky scratch-made crust.",
    badge: "Fall Favorite",
    image: pumpkinPie
  },
  {
    id: "s5",
    title: "Pumpkin Bread",
    category: "Breads",
    description: "Rich, spiced seasonal loaf baked fresh with autumn pumpkin.",
    badge: "Fall Favorite",
    image: pumpkinBread
  },
];

export const fullMenu = {
  cinnamonRolls: [
    {
      id: "cr1",
      name: "Regular Cinnamon Rolls",
      description: "Classic soft dough with sweet glaze.",
    },
    {
      id: "cr2",
      name: "Cream Cheese Iced Cinnamon Rolls",
      description:
        "Topped with rich, house-made cream cheese flavored frosting",
    },
    {
      id: "cr3",
      name: "Apple Cinnamon Rolls",
      description: "Filled with spiced apples and cinnamon sugar",
    },
  ],
  muffins: [
    {
      id: "m1",
      name: "Banana Nut",
      description: "Moist banana muffin loaded with chopped nuts",
    },
    {
      id: "m2",
      name: "Chocolate Chip",
      description: "Fluffy golden muffins studded with chocolate chips",
    },
    {
      id: "m3",
      name: "Blueberry",
      description: "Bursting with sweet blueberries",
    },
    {
      id: "m4",
      name: "Apple Cinnamon",
      description: "Fresh apple chunks with a cinnamon crumb topping",
    },
  ],
  breads: [
    {
      id: "b1",
      name: "Classic Banana Bread",
      description:
        "Moist, tender loaf baked with sweet ripe bananas and a hint of warm vanilla",
    },
    {
      id: "b2",
      name: "Banana Nut Bread",
      description: "Banana bread with an added crunch",
    },
    {
      id: "b3",
      name: "Biscoff Banana Bread",
      description: "Infused and swirled with Biscoff cookie butter",
    },
    {
      id: "b4",
      name: "Cinnamon Swirl Bread",
      description: "Sweet bread with a rich ribbon of cinnamon",
    },
  ],
  specialtyBreads: [
    {
      id: "sb1",
      name: "Soft Dinner Rolls",
      description: "Pillowy, golden-baked yeast rolls brushed with warm butter",
    },
    {
      id: "sb2",
      name: "Garlic Breadsticks",
      description:
        "Soft, savory breadsticks brushed with home-made roasted garlic butter and herbs",
    },
    {
      id: "sb3",
      name: "Parmesan Twists",
      description:
        "Flaky, golden twisted dough baked with savory parmesan and Italian herbs",
    },
  ],
  bagels: [
    {
      id: "bg1",
      name: "Plain Bagels",
      description: "Classic, chewy scratch-baked bagels",
    },
    {
      id: "bg2",
      name: "Everything Bagels",
      description: "Topped with a savory seed, onion, and garlic blend",
    },
    {
      id: "bg3",
      name: "Blueberry Bagels",
      description: "Sweet blueberry-infused dough",
    },
    {
      id: "bg4",
      name: "Jalepeño Cheddar Bagels",
      description: "Spicy kick with a baked cheese crust",
    },
  ],
  cakePops: [
    {
      id: "cp1",
      name: "Classic Vanilla & Chocolate",
      description:
        "Moist, rich cake pops dipped in smooth white or milk chocolate",
    },
    {
      id: "cp2",
      name: "Red Velvet",
      description:
        "Velvety cocoa cake blended with a cream cheese flavored frosting and dipped in white chocolate",
    },
    {
      id: "cp3",
      name: "Funfetti",
      description:
        "Sweet vanilla sprinkle cake dipped in smooth chocolate with festive confetti",
    },
    {
      id: "cp4",
      name: "Cookies & Cream",
      description:
        "Crushed chocolate sandwich cookies folded into rich cake and dipped in white chocolate",
    },
    {
      id: "cp5",
      name: "Strawberry",
      description:
        "Sweet, fruity strawberry cake pops coated in a smooth chocolate shell",
    },
    {
      id: "cp6",
      name: "Biscoff Cookie Butter",
      description:
        "Spiced caramelized biscuit cake blended with cookie butter and dipped in chocolate",
    },
  ],
  cookies: [
    {
      id: "ck1",
      name: "Chocolate Chip",
      description: "Classic golden brown cookies loaded with chips",
    },
    {
      id: "ck2",
      name: "Sugar Cookies",
      description: "Soft-baked sweet sugar cookies",
    },
    {
      id: "ck3",
      name: "Snickerdoodle",
      description: "Soft, buttery vanilla dough rolled in cinnamon and sugar",
    },
    {
      id: "ck4",
      name: "Oatmeal Raisin",
      description: "Chewy oats with sweet raisins and warm spice",
    },
    {
      id: "ck5",
      name: "Peanut Butter",
      description: "Rich, nutty, and traditional",
    },
  ],
  pies: [
    {
      id: "p1",
      name: "Pecan Pie",
      description: "Traditional southern-style rich pecan filling",
    },
    {
      id: "p2",
      name: "Fruit Pies",
      description:
        "Flaky, scratch-made butter crust filled with spiced apples, peaches, or your choice of fruit",
    },
    {
      id: "p3",
      name: "Berry Pies",
      description:
        "Sweet, jammy fruit filling in a golden butter crust—available in blueberry, blackberry, or mixed berry",
    },
    {
      id: "p4",
      name: "Sweet Potato Pie",
      description: "Silky, spiced traditional southern favorite",
    },
  ],
  otherTreats: [
    {
      id: "o1",
      name: "Cobbler",
      description:
        "Warm, bubbly baked fruit, such as peach, apple, or berry, under a golden buttery topping",
    },
    {
      id: "o2",
      name: "Chocolate Covered Strawberries",
      description: "Fresh berries dipped in rich chocolate",
    },
    {
      id: "o3",
      name: "Donut Holes",
      description:
        "Warm, bite-sized donut holes tossed in a sweet vanilla glaze, cinnamon sugar, or dusted with powdered sugar",
    },
  ],
};
