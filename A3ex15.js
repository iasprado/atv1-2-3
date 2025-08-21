function subs (){
var a = new Date()
console.log (a.getDate())
var b = new Date()
console.log (b.getFullYear())
var c = new Date()
console.log (c.toLocaleDateString('pt-BR'))
var d = new Date()
console.log (d.toLocaleTimeString('pt-BR'))
var ee = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
var e = new Date()
console.log ((ee[e.getDay()]))
}
subs ()