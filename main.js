// 1. k sonini n marta chiqarish
let k = 5;
let n1 = 3;

for (let i = 0; i < n1; i++) {
    console.log(k);
}
// ====================================
// 2. Konfet narxlari (0.1 dan 1 kg gacha)
let price = 10000; // 1kg narxi

for (let i = 1; i <= 10; i++) {
    let kg = i / 10;
    console.log(kg + " kg = " + (kg * price));
}
// ==============================================
// 3. A dan B gacha, har son o‘zicha chiqadi
let A = 3;
let B = 5;

for (let i = A; i <= B; i++) {
    for (let j = 0; j < i; j++) {
        console.log(i);
    }
}
// ===============================================
// 4. Sonning bo‘luvchilari
let n = 12;
for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
        console.log(i);
    }
}
// ================================================
// 5. Tub sonni tekshirish
let n2 = 7;
let isPrime = true;

if (n2 <= 1) isPrime = false;

for (let i = 2; i < n2; i++) {
    if (n2 % i === 0) {
        isPrime = false;
        break;
    }
}

console.log(isPrime ? "Tub son" : "Tub emas");
// ====================================================
// 2karadan 9karragacha
for (let i = 2; i <= 9; i++) {
    console.log("=== " + i + " karra ===");

    for (let j = 1; j <= 10; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }
}
// =========================================================