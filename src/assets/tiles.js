import grass from '../assets/map/Grass1.png';
import dirt from '../assets/map/Dirt1.png';
import madera from "../assets/map/Wood1.png"
import farmland from "../assets/map/Farmland1.png"
import wheatSeed from "../assets/map/Wheat1.png"
import wheat1 from "../assets/map/Wheat2.png"
import wheat2 from "../assets/map/Wheat3.png"
import base from '../assets/map/Dirt1.png';

import catNNL from "../assets/cat/catNNL.png"
import catNNS from "../assets/cat/catNNS.png"
import catNTL from "../assets/cat/catNTL.png"
import catNTS from "../assets/cat/catNTS.png"
import catGTS from "../assets/cat/catGTS.png"
import catGNL from "../assets/cat/catGNL.png"
import catFTS from "../assets/cat/catFTS.png"
import catFNL from "../assets/cat/catFNL.png"

import Carrot1 from "../assets/map/Carrot1.png"
import Carrot2 from "../assets/map/Carrot2.png"
import Carrot3 from "../assets/map/Carrot3.png"

import Potato1 from "../assets/map/Potato1.png"
import Potato2 from "../assets/map/Potato2.png"
import Potato3 from "../assets/map/Potato3.png"

const tileImages = {
  // básicos
  wood:madera,
  grass: grass,
  dirt: dirt,
  none: null,
  farmland: farmland,
  madera: madera,

  wheatSeed: wheatSeed,
  wheat1: wheat1,
  wheat2: wheat2,

  Potato1:Potato1,
  Potato2:Potato2,
  Potato3:Potato3,

  Carrot1:Carrot1,
  Carrot2:Carrot2,
  Carrot3:Carrot3,



  base: base,

  // nuevos decorativos y funcionales
  bookshelf: base,
  chest: base,
  lamp: base,
  carpet: base,
  flower: base,
  bush: base,
  rock: base,
  mushroom: base,
  cactus: base,
  brick: base,
  roof: base,
  door: base,
  window: base,
  furnace: base,
  anvil: base,
  sign: base,

  //Mascotas
  cat:catFNL,

  catFCL:catFNL,
  catFCS:catFNL,
  catFTL:catFNL,
  catFTS:catFTS,
  catFNL:catFNL,
  catFNS:catFNL,

  catGCL:catFNL,
  catGCS:catFNL,
  catGTL:catFNL,
  catGTS:catGTS,
  catGNL:catGNL,
  catGNS:catFNL,

  catNCL:catFNL,
  catNCS:catFNL,
  catNTL:catNTL,
  catNTS:catNTS,
  catNNL:catNNL,
  catNNS:catNNS,
  
};

export default tileImages;
