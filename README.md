# Compra

Lista de súper y calculadora para saber cuánto vas a pagar con el descuento de tu tarjeta.

**[Abrir la web](https://yosoymitxel.github.io/calculadora-para-descuentos/)** · [APK para Android](https://github.com/yosoymitxel/calculadora-para-descuentos/releases/latest/download/compra.apk)

![Lista de compras agrupada por rubro](https://raw.githubusercontent.com/yosoymitxel/yosoymitxel/main/capturas/compra.webp)

## Qué tiene

- **Lista:** productos por grupo, con prioridad y el último precio que pagaste en cada local.
- **Calculadora:** suma lo que vas cargando y aplica la mejor promo del comercio, con su tope.
- **Pedidos:** historial de compras, con exportación a CSV y respaldo.

Funciona sin cuenta y sin internet. Si iniciás sesión, la lista y el historial se sincronizan entre tus dispositivos. Las promos salen de [Hoy con Tarjeta](https://github.com/yosoymitxel/promociones-tarjetas-bancos-paraguay-py) y son estimaciones: confirmalas con el banco.

## Correrlo en tu máquina

No se compila ni tiene dependencias:

```bash
git clone https://github.com/yosoymitxel/calculadora-para-descuentos
cd calculadora-para-descuentos
python3 -m http.server 8080
```

## Con qué está hecho

HTML, CSS y JavaScript, con Supabase para las cuentas y Capacitor para el APK. Cada push a `main` publica la web y un APK nuevo.

La firma del APK, el catálogo inicial y la sincronización están explicados en [docs/desarrollo.md](docs/desarrollo.md).
