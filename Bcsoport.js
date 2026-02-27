//Mi az osztály?
// Objektumok létrehozására szolgáló sablon amely egységbe foglalja a belőle keletkező objektumok közös tulajdonságait és metódusait.

// Mi a példányosítás?
// Az a folyamat amely során az osztály definíciója alapján egy konkrét egyedi objektum jön létre a memóriában a new kulcsszóval.

// Mi a kapcsolat az osztály és a példány között?
// Az osztály az absztrakt tervrajz vagy típusdefiníció, a páldány (objektum) pedig a memóriában létező konkrét megvalósulása ennek a tervrajznak. Egy osztályból bármennyi pédány létrehozható.

// Mi a higher order function?
// Egy olyan függvény amely más függvényeket fogad el paraméterként és vagy egy másik függvénnyel tér vissza.

// Mit nevezünk callbacknek?
// Egy olyan függvény amelyet paraméterként adunk át egy másik függvénynek hogy az a saját futása során egy adott ponton (pl egy művelet befejeztével) meghívja azt.


// Mit ír ki az alábbi program?
// const foo = (a,b, callback) => {
//  const c = 1;
//  const result = callback(a,b)+1;
//  return { er:result }
// }
// const result = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
// console.log(result.result);
// console.log(result.er)
// ezt írja ki:
// undefined
// 121


// Hogyan módosítaná a programot, hogy short hand property alkalmazásával a visszatérési objektum 
// result tulajdonsága tartalmazza kiszámított eredményt?
// const foo = (a,b, callback) => {
//  const c = 1;
//  const result = callback(a,b)+1;
//  return { result }
// }
// const result = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
// console.log(result.result);
// console.log(result.er)

// Hogyan tudná destructing alkalmazásával létrehozni azt a változót, ami foo függvény visszatérési 
// értékének result tulajdonságát tartalmazza?
// const foo = (a,b, callback) => {
//  const c = 1;
//  const result = callback(a,b)+1;
//  return { result }
// }
// const { result } = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
// console.log(result);
// console.log(result.er)


// Javítsa a programot, hogy abban az esetben ha a és b paraméter nagyobb 10-nél, akkor az 
// eredmény objektum result tulajdonsága 0 értéket vegyen fel.
// Ha a két szám 0 és 10 között van, akkor az eredmény objektum result tulajdonsága a két szám 
// összegét tartalmazza!
// const foo = (a,b, callback) => {

//     const numA = Number(a)
//     const numB = Number(b)
//     let result;

//     if(numA > 10 && numB > 10){
//         result = 0;
//     }
//     else if(numA >= 0 && numA <= 10 && numB >= 0 && numB <= 10){
//         result = callback(numA,numB)
//     }
//     return {result}
  
// }
// const { result } = foo("5", "4", (szam1, szam2) => {return szam1+szam2});
// console.log(result);