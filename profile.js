// profile.js-პროფილის ბარათი და ცვლადის ტიპების შემოწმება
const firstName = "ლიკა"
const lastName = "ჭანტურია"
const city = "თბილისი"
let age = 25
let isStudent = true 
let sessionsDone = 2
let hasPet = false
// აქ შევცვლი ცვლადს მნიშვნელობას
sessionsDone = sessionsDone + 1 
console.log(`--- Profile Card ---
Name: ${firstName}
lastName: ${lastName}
City: ${city}
Age: ${age}
hasPet: ${hasPet}
Completed Lectures:${sessionsDone}
Student:${isStudent}`)
console.log(`typeof firstName: ${typeof firstName}`)
console.log(`typeof age: ${typeof age}`)
console.log(`typeof isStudent: ${typeof isStudent}`)

