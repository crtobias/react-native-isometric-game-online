# 🕹️ Juego 2D Isométrico con React Native + Expo

Un juego 2D isométrico multiplataforma hecho con **React Native + Expo**, **sin usar motores de juegos externos**. Todo el sistema gráfico, de colisiones, niveles y jugadores fue implementado desde cero usando JavaScript y lógica propia.

*les pido perdon por el desorden del codigo hoy viendolo para publicarlo quiero matar a mi yo de hace unos meses , lo intente acomodar lo maximo posible pero al ser tantos archivos seguro algunas cosas no estan perfectas ademas de tener comentarios*

---

## 🚀 Características principales

- **Multijugador en tiempo real** usando Firebase Realtime Database.
- Creá tu granja, plantá, cosechá, subí de nivel y compartí el mundo con otros jugadores.
- Manejo de sprites e imágenes isométricas hecho a mano.
- Todo funciona usando **contextos de React**, Firebase y lógica propia.

---

## ⚙️ Sobre el motor gráfico

> **Importante:** No se utiliza ninguna librería de gráficos ni motores de juego.  
Todo el sistema visual fue construido desde cero con fórmulas matemáticas.  
Si querés modificar cómo se ven o se comportan los sprites, podés ir al archivo `renderMap.js`. Ahí vas a encontrar funciones matemáticas que te pueden entretener un buen rato si te gusta experimentar.

**Recomendación:**  
Para evitar errores o tener que configurar tamaños manualmente, simplemente mantené los sprites con las dimensiones ya predefinidas por defecto.

---

## 📋 Cosas a tener en cuenta

1. **Conexión con Firebase:**  
   Solo necesitás configurar `firebase.js`. El juego usa Firebase Realtime Database y otras funcionalidades.

2. **Agregar nuevos bloques/sprites:**  
   Los sprites deben tener **exactamente el mismo tamaño** que los existentes (pixel por pixel), para que se rendericen correctamente. Podés usar uno como base y dibujar encima.

3. **Agregar precios a ítems (shop):**  
   En Firebase Database, agregá una colección llamada `shop` con valores clave/valor.  
   Ejemplo:
   ```json
   {
     "Carrot1": 22,
     "Tomato": 35
   }
   ```

4. **Agregar nuevas plantas:**  
   En `EditMenu.js` podés ver cómo agregar nuevas plantas y configurar su comportamiento (tiempos de crecimiento, estaciones, etc.).

---

## 🧠 Estructura general

- `GameContext` y `UserContext`: donde viven las funciones más importantes, desde guardar progreso hasta manejar interacciones con el mundo.
- `renderMap`: se encarga de tomar los datos de Realtime Database (en formato JSON), y convertirlos en visuales en tiempo real.
- Toda la lógica de **inventario, niveles, solicitudes de amistad, mundos, etc.** está implementada usando Firebase.
---

## 📌 Estado del proyecto

> El desarrollo del juego fue pausado por falta de diseñador gráfico y UX/UI.  
Aunque la funcionalidad está bastante bien implementada, decidí frenar el proyecto para no continuar sin una estética que me deje conforme. Prefiero hacer algo con lo que esté orgulloso, y en este momento no podía lograrlo sin ayuda visual.

---
##  Cosas que me gustaria algun dia hacer

1. hay una seccion de mascotas sin terminar pero maneja estados de mascotas y sus diferentes estados de animo esta bueno pero era la parte que mas requeria de crear animaciones y por el momento no me veo capaz de hacer animaciones que esten a la altura.
2. acomodar de alguna manera el motor grafico para que se acomoden mejor los sprites.
3. agregar animaciones , estaria bueno en el mundo cambiar las imagenes por animaciones con sprites o gif para darle mas vida al juego pero nose como afectaria al rendimiento en movil asi que se tendria que ver.
4. mejorar ux/ui y en general un poco todo


---

## Muuuy importante

tambien tiene una funcion en firebase function la cual cada 24hs revisa si las personas se conectaro y interacturaron con el mundo y si no lo hicieron le saca una vida a ese mundo revisa el campo de Check en world , Esta funcion es muy importante la pueden desactivar o la pueden usar dejo el ejemplo de como lo usaba yo en la carpeta Function24HS.


---

## 📩 Contacto

Si tenés dudas, querés usar el código, aprender o simplemente chusmear el proyecto, escribime sin problema:

📧 **tgonzalezarriola@gmail.com**

¡Gracias por tomarte el tiempo de leer!  
Espero que te sirva, te inspire o al menos te divierta un rato. 🙌
