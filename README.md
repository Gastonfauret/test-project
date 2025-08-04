Instalacion de proyecto React Native:
npx rn-new@latest nombreDeProyecto --nativewind

Instalacion de Libreria Nativewind:
npm install nativewind react-native-reanimated@~3.17.4 react-native-safe-area-context@5.4.0
npm install --dev tailwindcss@^3.4.17 prettier-plugin-tailwindcss@^0.5.11

Creacion del archivo tailwind.config.js:
npx tailwindcss init

Reemplazar lo siguiente en el archivo tailwind.config.js:

/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}

En el archivo de estilos global.css, reemplazar si no lo tiene ya, por lo siguiente:
@tailwind base;
@tailwind components;
@tailwind utilities;

En el archivo babel.config.js, reemplazara si no lo tiene ya, por lo siguiente:
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};

Crear si no lo esta, en la carpeta raiz, el archivo metro.config.js y reemplazar por lo siguiente:
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
 
const config = getDefaultConfig(__dirname)
 
module.exports = withNativeWind(config, { input: './global.css' })

Importar el archivo global.css en el archivo app.tsx:
import './global.css';

En el archivo app.json, reemplazar el parametro web en las dependencias de expo:
Reemplazar lo siguiente:
"web": {
      "favicon": "./assets/favicon.png"
    },

Debe quedar de la siguiente manera:
"web": {
      "bundler": "metro"
    }

