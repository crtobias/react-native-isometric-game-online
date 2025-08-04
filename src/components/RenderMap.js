import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import EditMenu from './EditMenu';
import tileImages from '../assets/tiles';
import agua from "../assets/icons/gota.png"
import { useGame } from '../context/GameContext';
import { useUser } from '../context/UserContext';

const { width: screenW, height: screenH } = Dimensions.get('window');
const TILE_WIDTH = 256;
const TILE_HEIGHT = 128;


export default function RenderMap({ mapa }) {
  const navigation = useNavigation();
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const {
    regarPlanta,
    AddCheck,
    world
  } = useGame();

  const {user} = useUser();

  if (!mapa) return null;

  useEffect(()=>{
    console.log(selectedBlock);
  },[selectedBlock])
  const IdWorld = world.id;
  const mapWidth = mapa.width;
  const mapHeight = mapa.width;
  const fullW = mapWidth * TILE_WIDTH;
  const fullH = mapHeight * TILE_HEIGHT;
  const type = (mapa.type + 's').toLowerCase();
  const userId = user.uid

  const [scale, setScale] = useState(0.40); // lo voy a cambiar para evitar el zoom 
  const pan = useRef(new Animated.ValueXY()).current;

  
  useEffect(() => {
    const centerX = (screenW - fullW * scale) / 1;
    const centerY = (screenH - fullH * scale) / 2;
    pan.setValue({ x: centerX, y: centerY });
  }, []);

  

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 2 || Math.abs(gestureState.dy) > 2,
      onPanResponderGrant: () => {
        pan.setOffset({ x: pan.x._value, y: pan.y._value });
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: () => {
        pan.flattenOffset();
      },
      onPanResponderTerminate: () => {
        pan.flattenOffset();
      },
    })
  ).current;

  const renderGrid = () => {
    const tiles = [];
    const objects = [];

    for (let row = 0; row < mapHeight; row++) {
      for (let col = 0; col < mapWidth; col++) {
        const isoX = (col - row) * (TILE_WIDTH / 2.33);
        const isoY = (col + row) * (TILE_HEIGHT / 2 );

        const tile = mapa.data?.[row]?.[col]?.tile || mapa.defaultTile;
        const obj = mapa.data?.[row]?.[col]?.object;

        tiles.push(
          <TouchableOpacity
            key={`tile-${row}-${col}`}
            style={[styles.tile, { top: isoY, left: isoX, zIndex: row + col }]}
            onPress={() => {
              if (selectionMode) {
                setSelectedBlock({ fila: row, columna: col, valor: tile });
              }
            }}
            activeOpacity={selectionMode ? 0.7 : 1}
          >
            <Image source={tileImages[mapa.defaultTile]} style={styles.tileImage} />
          </TouchableOpacity>
        );

        const overlayImage = tileImages[tile];
        if (overlayImage) {
          tiles.push(
            <TouchableOpacity
              key={`overlay-${row}-${col}`}
              style={[styles.tile, { top: isoY - 98, left: isoX, zIndex: row + col + 1 }]}
              onPress={() => {
                if (selectionMode) {
                  setSelectedBlock({ fila: row, columna: col, valor: tile });
                }
              }}
              activeOpacity={selectionMode ? 0.7 : 1}
            >
              <Image source={overlayImage} style={styles.tileImage} />
            </TouchableOpacity>
          );
        }

        if (obj?.tile && tileImages[obj.tile]) {
          const offsetTop = obj.tile === 'tree' ? 445 : 196;
          const styleImage = obj.tile === 'tree' ? styles.tileImageAlta : styles.tileImage;
        
          let faltan = null;
        
          if (obj.delay != null && obj.plantedAt != null) {
            faltan = Math.ceil((obj.delay * 60 * 60 * 1000 - (Date.now() - obj.plantedAt)) / 1000);
          }
        
          objects.push(
            <TouchableOpacity
              key={`object-${row}-${col}`}
              style={[
                styles.tile,
                { top: isoY - offsetTop, left: isoX, zIndex: row + col + 10 },
              ]}
              onPress={() => {
                if (selectionMode) {
                  setSelectedBlock({ fila: row, columna: col, valor: obj.tile });
                } else if (obj.tile === "bed") {
                  navigation.navigate("Pets");
                }
              }}
              activeOpacity={selectionMode ? 0.7 : 1}
            >
              <Image source={tileImages[obj.tile]} style={styleImage} />
        
              {/* Mostrar texto solo si faltan es mayor a 0 */}
              {faltan !== null && faltan > 0 && <Text style={styles.textFaltan}>{faltan} Seg</Text>}
        
              {/* Mostrar imagen extra si ya se puede regar */}
              {faltan !== null && faltan <= 0 && (
                <TouchableOpacity
                  style={styles.iconRecoleccion}
                  onPress={() => {
                    regarPlanta(type, IdWorld, row, col); // Usás row y col directamente
                    AddCheck(world.id, userId);
                    console.log(world.id, user.uid);
                  }}
                  
                >
                  <Image
                    source={agua} // Reemplazá esto con tu imagen
                    style={styles.imagenRecoleccion}
                  />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          );
        }
        
        
        
      }
    }

    return [...tiles, ...objects];
  };

  return (
    <View style={styles.viewport}>
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.mapContainer,
          {
            transform: [
              { translateX: pan.x },
              { translateY: pan.y },
              { scale: scale },
            ],
            width: fullW,
            height: fullH,
          },
        ]}
      >
        <View style={StyleSheet.absoluteFill}>{renderGrid()}</View>
      </Animated.View>

      {selectionMode && selectedBlock && (
        <EditMenu
          type={type}
          fila={selectedBlock.fila}
          columna={selectedBlock.columna}
          valor={selectedBlock.valor}
        />
      )}

      

      <View style={styles.zoomControls}>
        <TouchableOpacity
          onPress={() => setScale(prev => Math.min(prev + 0.2, 3))}
          style={styles.zoomButton}
        >
          <Text style={styles.zoomText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setScale(prev => Math.max(prev - 0.2, 0.2))}
          style={styles.zoomButton}
        >
          <Text style={styles.zoomText}>-</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSelectionMode(prev => !prev)}
          style={[styles.zoomButton, { backgroundColor: selectionMode ? '#ffd54f' : 'white' }]}
        >
          <Text style={styles.zoomText}>{selectionMode ? 'X' : 'E'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  textFaltan:{
    top:-160,
    textAlign:"center",
    fontSize:20,
  },
  viewport: {
    width: screenW,
    height: screenH,
    overflow: 'hidden',
    backgroundColor: "transparent",
  },
  iconRecoleccion:{
  },
  imagenRecoleccion:{
    top:-300,
    right:-65,
    width:150,
    height:150,
    zIndex:1000000,
  },
  mapContainer: {
    borderRadius: 10,  
    top:0,
    left:0,
    position:"absolute",
  },
  tile: {
    position: 'absolute',
  },
  tileImage: {
    width: TILE_WIDTH + 0,
    height: TILE_WIDTH + 0 ,
    resizeMode: 'contain',
  },
  tileImageAlta: {
    width: TILE_WIDTH,
    height: TILE_WIDTH + 200,
    resizeMode: 'contain',
  },
  zoomControls: {
    position: 'absolute',
    bottom: 200,
    right: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  zoomButton: {
    marginVertical: 5,
    backgroundColor: 'white',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    elevation: 3,
  },
  zoomText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  joystickContainer: {
    position: 'absolute',
    bottom: 70,
    left: 20,
  }
});


