# Compra · Lista, calculadora y descuentos

Aplicación web para organizar compras en Paraguay y calcular el total de la compra con descuentos bancarios.

## Flujo principal

La navegación inferior tiene tres entradas permanentes: **Lista**, **Calculadora** (al centro) y **Perfil**.

1. **Lista:** los post-its representan grupos completos de productos; los artículos se marcan como comprados o pendientes. Cada artículo puede llevar las etiquetas Prioridad y Super preferido.
2. **Calculadora:** tocar un producto de la lista abre la calculadora con ese producto asociado. Desde la calculadora también se pueden agregar productos libres que no estén en la lista. Cada línea tiene precio unitario y cantidad, y aparece en la tabla de lo que se va comprando.
3. **Perfil:** cuenta, sincronización, tema claro/oscuro y herramientas de respaldo.

## Calculadora original conservada

La calculadora conserva sus elementos originales: selector de niveles, tope usado, tabla comparativa de descuentos, tabla de productos y cantidades, total, ecuación editable, teclado numérico, exportación CSV y calculadora de regla de tres.

La adaptación agrega el selector de supermercado/lugar de compra. Sus descuentos bancarios se consultan desde `promos.json` de PromoScraper PY; se filtran por la categoría de supermercados y se comparan por banco, porcentaje, tarjetas y vigencia. Los niveles originales (General, Contimarket y Tienda Naranja) siguen disponibles. También se puede aplicar un porcentaje manual.

## Historial y cuentas

Al guardar los precios se conserva producto, asociación con la lista (cuando existe), precio unitario, cantidad, supermercado, banco, promoción, descuento estimado y fecha. La sumatoria se puede exportar a CSV; el historial tiene su propia exportación y respaldo JSON importable.

Sin iniciar sesión, la app funciona en el navegador. Con sesión, sincroniza por usuario la lista, la sumatoria y el historial usando `panel_profiles.data.shoppingList` del proyecto Supabase del panel Web-scrapping.

## Fuente de promociones

`https://yosoymitxel.github.io/promociones-tarjetas-bancos-paraguay-py/promos.json`

Se guarda una copia local para seguir usando la aplicación cuando la fuente no responda. El porcentaje y los topes se muestran como estimaciones; siempre hay que revisar las condiciones oficiales de cada banco.

## Desarrollo local

No requiere build ni dependencias de Node:

```bash
python3 -m http.server 8080
```

Abrí `http://localhost:8080`.


## Gestión de listas y promociones
Los grupos y productos de cada post-it se pueden crear, renombrar y eliminar desde iconos compactos integrados en las tarjetas. Las eliminaciones se conservan al sincronizar la lista entre dispositivos.

El buscador de comercio consulta el catálogo completo de PromoScraper PY y ordena primero las coincidencias de supermercados. Al encontrar un comercio, propone automáticamente la tarjeta/beneficio con mejor porcentaje; el selector contiguo permite elegir otro beneficio manualmente. Las listas largas (comercio, beneficio, producto, local, categoría) se filtran escribiendo con [Awesomplete](https://github.com/LeaVerou/awesomplete) en `src/vendor`; `makePicker` en `main.js` las arma. El total a pagar en caja se destaca por encima del reintegro estimado, que puede acreditarse posteriormente.


## Catálogo inicial por usuario

El catálogo inicial vigente contiene 23 grupos y se aplica mediante la versión 2. Las listas guardadas de versiones anteriores se migran una sola vez cuando cada usuario abre la aplicación o sincroniza su cuenta. La migración sustituye los productos base anteriores, conserva grupos y productos personalizados, el historial y la calculadora. La versión queda almacenada en la lista local y en el perfil de Supabase: los cambios futuros al catálogo predeterminado no sobrescriben listas que ya fueron migradas. No incrementar DEFAULT_CATALOG_VERSION sin una nueva solicitud explícita de actualización global.

## Uso sin conexión y APK para Android

`sw.js` guarda la app (HTML, CSS, JS y fuentes) en caché tras la primera visita, así que abre sin internet. La lista, el historial y la última copia de promociones ya viven en `localStorage`.

El APK se compila solo con GitHub Actions (`.github/workflows/apk.yml`): en cada push a `main` empaqueta la web con Capacitor, compila con Gradle y adjunta `compra.apk` al release. Los archivos van dentro del APK, así que funciona sin conexión desde el primer uso.

El botón **Descargar .apk** del Perfil descarga `releases/latest/download/compra.apk` y se oculta cuando la app ya corre dentro del APK. Dentro del APK, la app consulta el último release al abrirse y, si hay uno más nuevo, muestra **Actualizar app** en el Perfil: se descarga y se instala encima sin perder datos. El APK es de producción (`assembleRelease`) y siempre va firmado con la misma clave, guardada en los secretos del repo `ANDROID_KEYSTORE_B64` (keystore PKCS12 en base64, alias `compra`) y `ANDROID_KEYSTORE_PASSWORD`; sin ellos el workflow falla. Si se pierde la clave, las versiones instaladas no se pueden actualizar: hay que desinstalar. Android pide permitir "orígenes desconocidos".

## Precios de referencia por local

Arriba de la lista, **Precios de referencia** elige un local (los que aparecen en el historial guardado). Cada producto muestra el último precio unitario sin descuento en ese local y, si hubo promoción, el precio con descuento y la fecha. Funciona sin conexión. Para pasar precios entre dispositivos: Perfil → Exportar respaldo / Importar (al importar, el historial se fusiona con el actual).

## Ecosistema

Cuatro apps enlazadas entre sí (botón de apps arriba a la derecha en cada una, definido en `Web-scrapping/apps.js`):

| App | Para qué | Enlaces que recibe |
|---|---|---|
| [Panel](https://yosoymitxel.github.io/Web-scrapping/) | Precios en tiendas, seguimiento, juegos, cartelera | `?q=producto#compras`, `?area=promos&local=X#compras` |
| [Compra](https://yosoymitxel.github.io/calculadora-para-descuentos/) | Lista y calculadora con descuentos | `?producto=&precio=&cant=&lugar=#calculadora` |
| [Promos](https://yosoymitxel.github.io/promociones-tarjetas-bancos-paraguay-py/) | Descuentos con tarjeta por banco | `?q=local`, `#p=id` |
| [Cines](https://yosoymitxel.github.io/cines.com.py/) | Cartelera, salas y horarios | `/pelicula/slug/`, `/cine/slug/` |
