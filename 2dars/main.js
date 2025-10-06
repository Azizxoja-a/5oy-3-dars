
alert("Sizda random sonlar vhiqadi")

let num = Math.floor(Math.random() * 100)

alert( `sizning random son: ` + num )

let rezultat = confirm(`Biz bu sonni 2 ga bo'lib va ko'paytirmoqchimiz`)

if (rezultat) { 
    alert(` Sizning soningiz: ${num} edi ` +
     ` Sizning ${num} 2 ga ko'paytirilganda: ${num * 2} chiqadi `  
   + ` Bu sonni ${num} 2 ga bo'lganda: ${num / 2} chiqadi ` 
   + ` Va bu sonni 3 ga bo'lib ${num / 3} chiqardik `
    )
    
}
