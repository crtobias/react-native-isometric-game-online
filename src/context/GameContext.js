import React, { createContext, useState, useContext, useEffect } from 'react';
import { db, rtdb } from '../firebase/firebase';
import { collection, addDoc, getDocs, doc, query, where, deleteDoc, doc as fsDoc, getDoc, updateDoc } from 'firebase/firestore';
import {  getDatabase,ref, set, get, update, onValue, off, push } from 'firebase/database';
import { useAlert } from './AlertContext';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [world, setWorld] = useState(null);
  const [farm, setFarm] = useState(null);
  const [home, setHome] = useState(null);
  const [storage, setStorage] = useState(null)
  const [worlds, setWorlds] = useState([]);
  const [shop, setShop] = useState(null)
  const [pets, setPets] = useState([])
  const { showAlert } = useAlert();


  const getShopData = async () => {
    const shopRef = doc(db, "shop", "1");

    try {
      const docSnap = await getDoc(shopRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        console.log("Datos del shop:", data);
        setShop(data)
        return data;
      } else {
        console.log("El documento 'shop/1' no existe.");
        return null;
      }
    } catch (error) {
      console.error("Error al obtener el documento:", error);
      return null;
    }
  };

  const subscribeToPath = (path, setter, transform = data => data) => {
    const dbRef = ref(rtdb, path);
    const unsubscribe = onValue(dbRef, snapshot => {
      if (snapshot.exists()) {
        const rawData = snapshot.val();
        setter(transform(rawData));
      } else {
        setter(null);
      }
    }, error => {
      console.error(`Error en suscripción a ${path}:`, error);
    });
    return () => off(dbRef);
  };
  
  const transformPets = data =>
    Object.entries(data || {}).map(([id, petData]) => ({ id, ...petData }));
  
  useEffect(() => {
    if (!world || !world.id) return;
  
    const worldId = world.id;
  
    getShopData();
  
    const unsubFarm = subscribeToPath(`farms/${worldId}`, setFarm);
    const unsubHome = subscribeToPath(`homes/${worldId}`, setHome);
    const unsubStorage = subscribeToPath(`storages/${worldId}`, setStorage);
    const unsubPets = subscribeToPath(`pets/${worldId}`, setPets, transformPets);
  
    return () => {
      unsubFarm();
      unsubHome();
      unsubStorage();
      unsubPets();
    };
  }, [world]);
  


  const togglePlantObject = async (tipo, id, fila, columna) => {
    try {
      const cellRef = ref(rtdb, `${tipo}/${id}/data/${fila}/${columna}`);

      const snapshot = await get(cellRef);
      if (!snapshot.exists()) {
        console.log("No existe data en la celda");
        return;
      }

      const currentData = snapshot.val();
      const currentTile = currentData.object.tile;
      const plantedAt = currentData.object.plantedAt || 0;
      const now = Date.now();

      const segundosPasados = now - plantedAt;

      if (segundosPasados < 30000) {
        const segundosRestantes = Math.ceil((30000 - segundosPasados) / 1000);
        console.log(`Todavía no pasaron 30 segundos. Faltan ${segundosRestantes} segundos.`);
        alert(`Todavía no pasaron 30 segundos. Faltan ${segundosRestantes} segundos.`)
        return;
      }

      let newTile;
      if (currentTile === "planta1") {
        newTile = "planta2";
      } else if (currentTile === "planta2") {
        newTile = "planta3";
      } else if (currentTile === "planta3") {
        newTile = null;
        alert("Planta Cosechada +5 Oro")
        addGoldWorld(5)
      } else {
        console.log("El tile actual no es planta1, planta2 ni planta3.");
        return;
      }

      const updatedData = {
        ...currentData,
        object: {
          ...currentData.object,
          tile: newTile,
          plantedAt: now,
        },
      };

      await set(cellRef, updatedData);

      console.log(`Tile actualizado en ${tipo}/${id}/data/${fila}/${columna} a`, newTile);
    } catch (error) {
      console.error("Error al actualizar el tile:", error);
    }
  };

  const getWorldsByCreator = async (nickname) => {
    try {
      // Obtener el UID del jugador por su nickname
      const q = query(collection(db, 'players'), where('nickname', '==', nickname));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        throw new Error(`No se encontró un jugador con el nickname "${nickname}".`);
      }

      const playerId = querySnapshot.docs[0].id;

      // Buscar los mundos donde el jugador es firstCreator
      const worldsQuery1 = query(
        collection(db, 'worlds'),
        where('firstCreator', '==', playerId)
      );
      const worldsSnapshot1 = await getDocs(worldsQuery1);

      const worlds1 = worldsSnapshot1.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Buscar los mundos donde el jugador es secondCreator
      const worldsQuery2 = query(
        collection(db, 'worlds'),
        where('secondCreator', '==', playerId)
      );
      const worldsSnapshot2 = await getDocs(worldsQuery2);

      const worlds2 = worldsSnapshot2.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Combinar ambos resultados
      const allWorlds = [...worlds1, ...worlds2];

      // Actualizar el estado 'worlds'
      setWorlds(allWorlds);

      return allWorlds;

    } catch (error) {
      console.error("Error al obtener los mundos:", error);
      throw error;
    }
  }

  const getWorldById = async (worldId) => {
    try {
      const docRef = fsDoc(db, 'worlds', worldId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) throw new Error("No se encontró el mundo");

      const worldData = { id: docSnap.id, ...docSnap.data() };
      console.log(worldData);

      setWorld(worldData);
      return worldData;
    } catch (error) {
      throw error;
    }
  };

  const getFarmByWorldId = async (worldId) => {
    try {
      const snapshot = await get(ref(rtdb, `farms/${worldId}`));
      if (!snapshot.exists()) throw new Error("No se encontró la granja");
      const data = snapshot.val();
      console.log(data);
      setFarm(data);
      return data;
    } catch (error) {
      throw error;
    }
  };

  const getHomeByWorldId = async (worldId) => {
    try {
      const snapshot = await get(ref(rtdb, `homes/${worldId}`));
      if (!snapshot.exists()) throw new Error("No se encontró la casa");
      const data = snapshot.val();
      setHome(data);
      return data;
    } catch (error) {
      throw error;
    }
  };

  const createMapStructure = (type, worldId) => {
    const baseData = {
      type,
      WorldId: worldId,
      storage: [],
      width: 2,
      height: 2,
      defaultTile: "dirt",
      data: Array.from({ length: 4 }, () =>
        Array.from({ length: 4 }, () => ({ tile: "none" }))
      ),
    };
    return baseData;
  };

  const createMapStructureHome = (type, worldId) => {
    const baseData = {
      type,
      WorldId: worldId,
      storage: [],
      width: 2,
      height: 2,
      defaultTile: "wood",
      data: Array.from({ length: 4 }, () =>
        Array.from({ length: 4 }, () => ({ tile: "wood" }))
      ),
    };
    return baseData;
  };

  const createFarm = async (worldId) => {
    const farmData = createMapStructure("Farm", worldId);
    const farmRef = ref(rtdb, `farms/${worldId}`);
    await set(farmRef, farmData);
  };

  const createHome = async (worldId) => {
    const homeData = createMapStructureHome("Home", worldId);
    const homeRef = ref(rtdb, `homes/${worldId}`);
    await set(homeRef, homeData);
  };



  const createStorage = async (worldId) => {
    const initialStorage = {
      farmland: 1,
      grass: 9,
      wheatSeed: 1,
    };

    const storageRef = ref(rtdb, `storages/${worldId}`);
    await set(storageRef, initialStorage);
  };

  const getUIDByNickname = async (nickname) => {
    const q = query(collection(db, 'players'), where("nickname", "==", nickname));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      throw new Error(`No se encontró un jugador con el nickname "${nickname}".`);
    }

    return querySnapshot.docs[0].id;
  };

  const CreateSolicitud = async (NamePlayer, NameSecondPlayer, nameWorld, dificultad) => {
    try {
      // Verificar si el segundo jugador existe
      const q = query(collection(db, 'players'), where('nickname', '==', NameSecondPlayer));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        throw new Error('El jugador destino no existe.');
      }

      // Si existe, se crea la solicitud
      await addDoc(collection(db, 'solicitudes'), {
        NameWorld: nameWorld,
        FirstCreator: NamePlayer,
        SecondCreator: NameSecondPlayer,
        Dificultad: dificultad,
        Status: 'pendiente',
        addressee: NameSecondPlayer,
      });

    } catch (error) {
      throw error;
    }
  };

  const rejectSolicitud = async (solicitudId) => {
    try {
      await deleteDoc(doc(db, "solicitudes", solicitudId));
    } catch (error) {
      throw error;
    }
  };

  const getSolicitudes = async (nickname) => {
    try {
      const q = query(collection(db, 'solicitudes'), where('addressee', '==', nickname));
      const querySnapshot = await getDocs(q);

      const solicitudes = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      return solicitudes;

    } catch (error) {
      throw error;
    }
  };

  // Crear mundo con check en lugar de riego
  const CreateWorld = async (nicknamePlayer1, nicknamePlayer2, nameWorld, dificultad) => {
    const uid1 = await getUIDByNickname(nicknamePlayer1);
    const uid2 = await getUIDByNickname(nicknamePlayer2);

    const worldDoc = await addDoc(collection(db, 'worlds'), {
      xp: 0,
      lvl: 1,
      petsSpace: 1,
      nameWorld,
      farmID: "",
      homeID: "",
      firstCreator: uid1,
      secondCreator: uid2,
      firstCreatorName: nicknamePlayer1,
      secondCreatorName: nicknamePlayer2,
      dificultad,
      score: 0,
      Gold: 250,
      Life: 5,
      Status: 'Activo',

      // Datos para la misión diaria
      check: {
        [uid1]: false,
        [uid2]: false
      },
      racha: 0,
      day: 0,
      lastCheck: Date.now() // guardamos el momento actual para controlar el reinicio diario
    });

    const worldId = worldDoc.id;

    await createFarm(worldId);
    await createStorage(worldId);
    await createHome(worldId);
  };

  const expandFarmMap = async (worldId) => {
    const db = getDatabase();
    const farmRef = ref(db, `farms/${worldId}`);
  
    try {
      const snapshot = await get(farmRef);
      if (!snapshot.exists()) {
        console.error("No existe la granja con ese ID");
        return;
      }
  
      const farmData = snapshot.val();
      const mapData = farmData.data || {};
      const defaultTile = "none";
  
      // Como mapData es objeto, no array, obtenemos filas y columnas con Object.keys
      const rowKeys = Object.keys(mapData);
      const currentRows = rowKeys.length;
  
      // Para columnas tomamos la fila 0 (si existe)
      const colKeys = rowKeys.length > 0 ? Object.keys(mapData[rowKeys[0]]) : [];
      const currentCols = colKeys.length;
  
      const newRowIndex = currentRows;       // índice para nueva fila
      const newColIndex = currentCols;       // índice para nueva columna
  
      // 1. Agregar UNA columna al final de cada fila existente
      for (const rowKey of rowKeys) {
        mapData[rowKey][newColIndex] = { tile: defaultTile };
      }
  
      // 2. Agregar UNA fila nueva con todas las columnas + la nueva
      const newRow = {};
      for (let col = 0; col <= newColIndex; col++) {
        newRow[col] = { tile: defaultTile };
      }
      mapData[newRowIndex] = newRow;
  
      // 3. Actualizar metadata
      farmData.data = mapData;
      farmData.width = newColIndex + 1;
      farmData.height = newRowIndex + 1;
  
      await set(farmRef, farmData);
      console.log(`Granja '${worldId}' expandida a ${farmData.width}x${farmData.height}`);
    } catch (error) {
      console.error("Error al expandir la granja:", error);
    }
  };
  
  

  // Función para agregar check diario
  const AddCheck = async (worldId, userId) => {
    const worldRef = doc(db, 'worlds', worldId);
    const worldSnap = await getDoc(worldRef);

    if (!worldSnap.exists()) {
      console.error("El mundo no existe");
      return;
    }

    const worldData = worldSnap.data();
    const check = worldData.check || {};

    // Marcamos que el usuario hizo el check diario
    check[userId] = true;

    await updateDoc(worldRef, {
      check,
    });

    console.log(`✅ El usuario ${userId} agregó su check diario en el mundo ${worldId}`);
  };


  const getPetSprite = (pet) => {
    const { hunger = 0, entertainment = 0, dirtiness = 0, type = "Gato" } = pet;
  
    // Físico: F = Flaco, G = Gordo, N = Normal
    const physical = hunger > 70 ? "F" : hunger < 30 ? "G" : "N";
  
    // Mental: C = Contento, T = Triste, N = Normal
    const mental = entertainment > 70 ? "C" : entertainment < 30 ? "T" : "N";
  
    // Limpieza: L = Limpio, S = Sucio
    const cleanliness = dirtiness < 30 ? "L" : "S";
  
    // Tipo de mascota: solo "Gato" por ahora, retorna "cat" como prefijo
    const typePrefix = type === "Gato" ? "cat" : type.toLowerCase();
  
    return `${typePrefix}${physical}${mental}${cleanliness}`;
  };
  

  const createPetRTDB = async (worldId, name, type, favoriteFood) => {
    try {

      const petRef = ref(rtdb, `pets/${worldId}`);
      const newPetRef = push(petRef);

      const newPet = {
        name,
        type,
        favoriteFood,
        level: 1,
        experience: 0,
        hunger: 0,
        dirtiness: 0,
        happiness: 100,
        entertainment: 100,
        health: 100,
        mood: 'happy',
        lastFed: Date.now(),
        lastCleaned: Date.now(),
        lastPlayed: Date.now(),
        lastUpdated: Date.now(),
        sprite: "GatoNNL"
      };
      

      await set(newPetRef, newPet);

      console.log('Mascota creada exitosamente en RTDB.');
    } catch (error) {
      console.error('Error al crear la mascota:', error);
    }
  };

  const updatePetStatus = async (worldId) => {
    const petRef = ref(rtdb, `pets/${worldId}`);
    const snapshot = await get(petRef);
  
    if (!snapshot.exists()) {
      console.log("❌ No hay mascotas.");
      return;
    }
  
    const petsData = snapshot.val();
    const now = Date.now();
  
    for (const petId in petsData) {
      const pet = petsData[petId];
      const lastUpdate = pet.lastUpdated || now;
      const hoursPassed = (now - lastUpdate) / (1000 * 60 * 60);
  
      if (hoursPassed < 1) continue; // Esperamos al menos 1 hora para degradar
  
      const hoursSinceFed = (now - pet.lastFed) / (1000 * 60 * 60);
      const hoursSincePlayed = (now - pet.lastPlayed) / (1000 * 60 * 60);
      const hoursSinceCleaned = (now - pet.lastCleaned) / (1000 * 60 * 60);
  
      // Calculamos el nuevo estado
      const hunger = Math.min(100, pet.hunger + Math.floor(hoursSinceFed * 5));
      const entertainment = Math.max(0, pet.entertainment - Math.floor(hoursSincePlayed * 5));
      const dirtiness = Math.min(100, pet.dirtiness + Math.floor(hoursSinceCleaned * 3));
  
      const happiness = Math.max(0, 100 - hunger - dirtiness + entertainment / 2);
      const health = Math.max(0, pet.health - Math.floor((hunger + dirtiness) / 20));
  
      const updatedPet = {
        ...pet,
        hunger,
        entertainment,
        dirtiness,
        happiness,
        health,
        sprite: getPetSprite({ ...pet, hunger, entertainment, dirtiness }),
        lastUpdated: now
      };
      
  
      await update(ref(rtdb, `pets/${worldId}/${petId}`), updatedPet);
    }
  
    console.log("🐾 Mascotas actualizadas al cargar el mundo.");
  };
  

  const modificarStorageRTDB = async (item, tipoOperacion, cantidad = 1) => {
    try {
      const storageRef = ref(rtdb, `storages/${world.id}`);
      const snapshot = await get(storageRef);

      let storage = snapshot.exists() ? snapshot.val() : {};

      const cantidadActual = storage[item] || 0;

      if (tipoOperacion === 'restar') {
        if (cantidadActual < cantidad) return false;

        const nuevaCantidad = cantidadActual - cantidad;

        if (nuevaCantidad <= 0) {
          delete storage[item];
        } else {
          storage[item] = nuevaCantidad;
        }

      } else if (tipoOperacion === 'sumar') {
        storage[item] = cantidadActual + cantidad;
      }

      await set(storageRef, storage); // guardar el nuevo estado
      return true;

    } catch (error) {
      console.error("Error modificando el storage en RTDB:", error);
      return false;
    }
  };

  const updateGridValue = async (tipo, id, fila, columna, nuevoValor) => {
    const item = nuevoValor?.tile;
    if (!item || item === "none") return false;

    // 1. Verificar que hay en el storage local (world.storage)
    const cantItem = storage?.[item] || 0;
    if (cantItem < 1) {
      console.warn(`No hay suficiente "${item}" en el storage para colocar.`);
      alert(`No hay suficiente "${item}" en el storage para colocar.`);
      return false;
    }

    try {

      // 1. eliminar y guardar los bloques de ese grid
      await DeleteGridCell(tipo, id, fila, columna)

      // 2. Actualizar el grid en la RTDB
      const path = `${tipo}/${id}/data/${fila}/${columna}`;
      await update(ref(rtdb), { [path]: nuevoValor });
      console.log(`Valor actualizado en ${path}`);

      // 3. Restar 1 del storage en RTDB
      await modificarStorageRTDB(item, "restar", 1);

      return true;
    } catch (error) {
      console.error("Error al actualizar la celda:", error);
      return false;
    }
  };

  const updateGridObjectOnly = async (tipo, id, fila, columna, nuevoObjeto) => {
    const item = nuevoObjeto?.tile;
    if (!item || item === "none") return false;

    // Verificar si hay suficiente en el storage local (world.storage)
    const cantItem = storage?.[item] || 0;
    if (cantItem < 1) {
      alert(`No hay suficiente "${item}" en el storage para colocar.`);
      return false;
    }

    try {
      const cellRef = ref(rtdb, `${tipo}/${id}/data/${fila}/${columna}`);

      // Obtener la celda actual
      const snapshot = await get(cellRef);
      const currentData = snapshot.exists() ? snapshot.val() : {};
      if (currentData.tile == "none") {
        console.log("no tiene piso para colocar el objeto");
        return false
      }

      // Reemplazar solo la propiedad "object", mantener las demás (como "tile")
      const updatedData = {
        ...currentData,
        object: nuevoObjeto
      };

      // Guardar la celda actualizada
      await set(cellRef, updatedData);
      console.log(`Propiedad 'object' actualizada en ${tipo}/${id}/data/${fila}/${columna}`);

      // Restar 1 del storage en RTDB
      await modificarStorageRTDB(item, "restar", 1);

      return true;
    } catch (error) {
      console.error("Error al actualizar la propiedad 'object':", error);
      return false;
    }
  };

  const updateGridSeedOnly = async (tipo, id, fila, columna, nuevoObjeto) => {
    const item = nuevoObjeto?.tile;
    if (!item || item === "none") return false;

    // Verificar si hay suficiente en el storage local (world.storage)
    const cantItem = storage?.[item] || 0;
    if (cantItem < 1) {
      alert(`No hay suficiente "${item}" en el storage para colocar.`);
      return false;
    }

    try {
      const cellRef = ref(rtdb, `${tipo}/${id}/data/${fila}/${columna}`);

      // Obtener la celda actual
      const snapshot = await get(cellRef);
      const currentData = snapshot.exists() ? snapshot.val() : {};
      console.log(currentData.tile, "este es");

      if (currentData.tile === "farmland") {
        // Reemplazar solo la propiedad "object", mantener las demás (como "tile")
        const updatedData = {
          ...currentData,
          object: nuevoObjeto
        }

        // Guardar la celda actualizada
        await set(cellRef, updatedData);
        console.log(`Propiedad 'object' actualizada en ${tipo}/${id}/data/${fila}/${columna}`);

        // Restar 1 del storage en RTDB
        await modificarStorageRTDB(item, "restar", 1);

        return true;
      } else {
        aler("No se puede plantar: el tile no es 'farmland'. Es:", currentData.tile);
        return false;
      }
    } catch (error) {
      console.error("Error al actualizar la propiedad 'object':", error);
      alert("Error al actualizar la propiedad 'object':", error);
      return false;
    }
  };

  const DeleteGridCell = async (tipo, id, fila, columna) => {
    try {
      const cellRef = ref(rtdb, `${tipo}/${id}/data/${fila}/${columna}`);
      const snapshot = await get(cellRef);
      const nuevoValor = { tile: "none" };

      if (snapshot.exists()) {
        const datos = snapshot.val();
        const tile = datos.tile;
        const obj = datos.object?.tile;  // Verifica si existe antes de acceder

        console.log("Datos anteriores:", datos);

        // Sumar al storage si existen
        if (tile) await modificarStorageRTDB(tile, "sumar", 1);
        if (obj) await modificarStorageRTDB(obj, "sumar", 1);

        // Reemplazar con valor vacío
        await set(cellRef, nuevoValor);
        console.log(`Celda en fila ${fila}, columna ${columna} reemplazada por`, nuevoValor);

      } else {
        console.log("La celda no existe o está vacía.");
        return null;
      }
    } catch (error) {
      console.error("Error al obtener o modificar la celda:", error);
      return null;
    }
  };


  const addGoldWorld = async (cant) => {
    const id = world.id;
    const worldRef = doc(db, "worlds", id);

    try {
      const docSnap = await getDoc(worldRef);
      if (docSnap.exists()) {
        const currentGold = docSnap.data().Gold || 0;
        const newGold = currentGold + cant + 2;

        await updateDoc(worldRef, { Gold: newGold });
      } else {
        console.log("El mundo no existe.");
      }
    } catch (error) {
      console.error("Error al sumar oro:", error);
    }
  };

  const removeGoldWorld = async (cant) => {
    const id = world.id;
    const worldRef = doc(db, "worlds", id);

    try {
      const docSnap = await getDoc(worldRef);
      if (docSnap.exists()) {
        const currentGold = docSnap.data().Gold || 0;

        if (currentGold >= cant) {
          const newGold = currentGold - cant;
          await updateDoc(worldRef, { Gold: newGold });
          return true;
        } else {
          console.log("Oro insuficiente.");
          return false;
        }
      } else {
        console.log("El mundo no existe.");
        return false;
      }
    } catch (error) {
      console.error("Error al restar oro:", error);
      return false;
    }
  };

  const regarPlanta = async (tipo, id, fila, columna) => {
    try {
      const cellRef = ref(rtdb, `${tipo}/${id}/data/${fila}/${columna}`);
      const snapshot = await get(cellRef);

      if (!snapshot.exists()) {
        console.warn("No hay datos en la celda");
        return;
      }

      const currentData = snapshot.val();
      const objectData = currentData.object || {};

      const {
        tile,
        plantedAt = 0,
        delay = 1, // en horas
        stages = [],
      } = objectData;

      if (!tile || stages.length === 0) {
        alert("Esta celda no contiene una planta válida.");
        return;
      }

      const now = Date.now();
      const tiempoPasado = now - plantedAt;
      const delayMs = delay * 60 * 60 * 1000;

      const stageIndex = stages.indexOf(tile);
      if (stageIndex === -1) {
        alert("No se reconoce esta etapa de la planta.");
        return;
      }

      if (tiempoPasado < delayMs) {
        const faltan = Math.ceil((delayMs - tiempoPasado) / 1000);
        alert(`Aún no podés regar. Faltan ${faltan} segundos.`);
        return;
      }

      let newTile = null;
      let mensaje = "";

      if (stageIndex < stages.length - 1) {
        newTile = stages[stageIndex + 1];
        mensaje = `¡La planta creció! Nueva etapa: ${newTile}`;
      } else {
        newTile = null;
        mensaje = "¡Cosechada! +5 oro";
        addGoldWorld(5);
      }

      const updatedObject = {
        ...objectData,
        tile: newTile,
        plantedAt: now,
      };

      await set(cellRef, {
        ...currentData,
        object: updatedObject,
      });

      showAlert(mensaje);
    } catch (error) {
      console.error("Error al regar la planta:", error);
    }
  };

 
  const feedPet = async (worldId, petId, amount = 25) => {
    const petRef = ref(rtdb, `pets/${worldId}/${petId}`);
    const snapshot = await get(petRef);
    const pet = snapshot.val();
  
    if (!pet) return;
  
    const currentHunger = pet.hunger ?? 0;
    const newHunger = Math.max(0, currentHunger - amount);
  
    const updatedPet = {
      ...pet,
      hunger: newHunger,
      sprite: getPetSprite({ ...pet, hunger: newHunger }),
      lastFed: Date.now(),
    };
  
    await update(petRef, updatedPet);
  };
  
  const playWithPet = async (worldId, petId, amount = 25) => {
    const petRef = ref(rtdb, `pets/${worldId}/${petId}`);
    const snapshot = await get(petRef);
    const pet = snapshot.val();
  
    if (!pet) return;
  
    const currentEntertainment = pet.entertainment ?? 0;
    const newEntertainment = Math.min(100, currentEntertainment + amount);
  
    const updatedPet = {
      ...pet,
      entertainment: newEntertainment,
      sprite: getPetSprite({ ...pet, entertainment: newEntertainment }),
      lastPlayed: Date.now(),
    };
  
    await update(petRef, updatedPet);
  };
  
  const cleanPet = async (worldId, petId, amount = 25) => {
    const petRef = ref(rtdb, `pets/${worldId}/${petId}`);
    const snapshot = await get(petRef);
    const pet = snapshot.val();
  
    if (!pet) return;
  
    const currentDirtiness = pet.dirtiness ?? 0;
    const newDirtiness = Math.max(0, currentDirtiness - amount);
  
    const updatedPet = {
      ...pet,
      dirtiness: newDirtiness,
      sprite: getPetSprite({ ...pet, dirtiness: newDirtiness }),
      lastCleaned: Date.now(),
    };
  
    await update(petRef, updatedPet);
  };
  
  
  const fakeOldTimestamps = async (worldId, petId) => {
    const petRef = ref(rtdb, `pets/${worldId}/${petId}`);
    const oldTime = Date.now() - 6 * 60 * 60 * 1000; // 6 horas atrás
  
    await update(petRef, {
      lastFed: oldTime,
      lastPlayed: oldTime,
      lastCleaned: oldTime,
      lastUpdated: oldTime,
    });
  
    const snapshot = await get(petRef);
    console.log("⏳ Simulaste que pasaron 6 horas.");
    return { id: petId, ...snapshot.val() };
  };
  

  return (
    <GameContext.Provider
      value={{
        feedPet,playWithPet,cleanPet,
        world, setWorld,
        farm, setFarm,
        storage, setStorage,
        home, setHome,
        CreateSolicitud,
        CreateWorld,
        getSolicitudes,
        rejectSolicitud,
        getFarmByWorldId,
        getHomeByWorldId,
        getWorldById,
        world,
        worlds,
        getWorldsByCreator,
        updateGridValue,
        updateGridObjectOnly,
        togglePlantObject,
        DeleteGridCell,
        addGoldWorld,
        removeGoldWorld,
        shop,
        modificarStorageRTDB,
        regarPlanta,
        updateGridSeedOnly,
        createPetRTDB,
        pets,setPets,
        AddCheck,
        updatePetStatus,
        fakeOldTimestamps,
        expandFarmMap
      }}
    >

      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
