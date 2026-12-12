/*
 * JUSTIFICACIÓN DE LOS JUEGOS DE PRUEBA (criterio CORRECT)
 *
 * Antes de ver cada caso, debemos tener claro que el criterio CORRECT nos
 * sirve como guía para no dejarnos ninguna situación importante sin probar.
 * Por lo tanto, vamos punto por punto:
 *
 * - Cardinality (cobertura de ramas): probamos un caso típico por cada uno de
 *   los 6 resultados posibles (de 0 a 5), de manera que se ejecutan todas las
 *   ramas if/else de la función.
 *
 * - Range (valores límite): los errores suelen aparecer en las fronteras, por
 *   eso probamos justo a ambos lados de cada comparación:
 *   venta = 499 / 500: es el cambio entre las dos ramas principales.
 *   factor 50 / 60 (límite "factor > 50"): un 54% redondea a 50 y no lo
 *   supera, pero un 55% redondea a 60 y sí lo supera. Además, usamos
 *   venta 100 y 1000 para comprobar que el límite se comporta igual en
 *   las dos ramas.
 *   factor 100 / 90: un 95% redondea a 100 (tipo 5) y un 94% a 90 (tipo 4).
 *   factor 0 / 10: un 4% devuelto redondea a 0 (tipo 0) y un 5% a 10
 *   (tipo 1).
 *
 * - Conformance (formato): en la página los valores salen de <input>.value,
 *   es decir, llegan como CADENAS DE TEXTO ("1000" y no 1000). Por eso
 *   comprobamos que la función da el mismo resultado con cadenas numéricas
 *   que con números.
 *
 * - Existence / Range con entradas no válidas (venta = 0, retorno > venta,
 *   negativos, texto no numérico, vacío): El código no valida nada, así que
 *   no fijamos un resultado esperado inventado. Quedan como test.todo para
 *   dejar constancia de que habría que decidir cómo se comporta (por ejemplo,
 *   validando la entrada).
 *
 * - Ordering, Reference y Time: no aplican. La función no depende del orden
 *   de las llamadas, ni de variables externas, ni del tiempo, y tampoco
 *   guarda estado.
 */
const { calculaTipo } = require("./indexNOK");

test("tipo 5: venta >= 500 y nada devuelto (factor 100)", () => {
    expect(calculaTipo(1000, 0)).toBe(5);
});

test("tipo 4: venta >= 500 y 10% devuelto (factor 90)", () => {
    expect(calculaTipo(1000, 100)).toBe(4);
});

test("tipo 3: venta < 500 y 20% devuelto (factor 80)", () => {
    expect(calculaTipo(100, 20)).toBe(3);
});

test("tipo 2: venta < 500 y 80% devuelto (factor 20)", () => {
    expect(calculaTipo(100, 80)).toBe(2);
});

test("tipo 1: venta >= 500 y 70% devuelto (factor 30)", () => {
    expect(calculaTipo(1000, 700)).toBe(1);
});

test("tipo 0: venta >= 500 y todo devuelto (factor 0)", () => {
    expect(calculaTipo(1000, 1000)).toBe(0);
});

test("venta 499 (< 500) y nada devuelto -> rama baja, tipo 3", () => {
    expect(calculaTipo(499, 0)).toBe(3);
});

test("venta 500 (>= 500) y nada devuelto -> rama alta, tipo 5", () => {
    expect(calculaTipo(500, 0)).toBe(5);
});

test("venta 499 (< 500) y todo devuelto -> rama baja, tipo 2 (no existe tipo 0 aquí)", () => {
    expect(calculaTipo(499, 499)).toBe(2);
});

test("venta 500 (>= 500) y todo devuelto -> rama alta, tipo 0", () => {
    expect(calculaTipo(500, 500)).toBe(0);
});

test("límite factor > 50, rama alta: 54% -> factor 50, no supera 50 -> tipo 1", () => {
    expect(calculaTipo(1000, 460)).toBe(1);
});

test("límite factor > 50, rama alta: 55% -> factor 60, supera 50 -> tipo 4", () => {
    expect(calculaTipo(1000, 450)).toBe(4);
});

test("límite factor > 50, rama baja: 54% -> factor 50, no supera 50 -> tipo 2", () => {
    expect(calculaTipo(100, 46)).toBe(2);
});

test("límite factor > 50, rama baja: 55% -> factor 60, supera 50 -> tipo 3", () => {
    expect(calculaTipo(100, 45)).toBe(3);
});

test("límite factor 100: 95% -> factor 100 -> tipo 5", () => {
    expect(calculaTipo(1000, 50)).toBe(5);
});

test("límite factor 100: 94% -> factor 90 -> tipo 4", () => {
    expect(calculaTipo(1000, 60)).toBe(4);
});

test("límite factor 0: 4% -> factor 0 -> tipo 0", () => {
    expect(calculaTipo(1000, 960)).toBe(0);
});

test("límite factor 0: 5% -> factor 10 -> tipo 1", () => {
    expect(calculaTipo(1000, 950)).toBe(1);
});

test("entrada como texto: '1000' y '0' -> tipo 5", () => {
    expect(calculaTipo("1000", "0")).toBe(5);
});

test("entrada como texto: '1000' y '100' -> tipo 4", () => {
    expect(calculaTipo("1000", "100")).toBe(4);
});

test("entrada como texto: '1000' y '700' -> tipo 1", () => {
    expect(calculaTipo("1000", "700")).toBe(1);
});

test("entrada como texto: '1000' y '1000' -> tipo 0", () => {
    expect(calculaTipo("1000", "1000")).toBe(0);
});

test("entrada como texto: '100' y '20' -> tipo 3", () => {
    expect(calculaTipo("100", "20")).toBe(3);
});

test("entrada como texto: '100' y '80' -> tipo 2", () => {
    expect(calculaTipo("100", "80")).toBe(2);
});

test("cadenas y números dan el mismo resultado", () => {
    expect(calculaTipo("600", "200")).toBe(calculaTipo(600, 200));
});

test.todo("Entradas no validas");