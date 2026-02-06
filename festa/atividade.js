const QtdConvidados = parseFloat(prompt("Quantos convidados irão?"))
const ConvidadosAdultos = parseFloat(prompt("Quantos convidados são adultos?"))

const mesaEcadeiras = parseFloat(alert(`Ira ter ${QtdConvidados / 4 } Mesas e cadeiras`))
const salgadinhos = parseFloat(alert(`Ira ter ${QtdConvidados * 18 / 100 * 100} salgadinhos`))
const docinhos = parseFloat(alert(`Ira ter ${QtdConvidados * 6 / 20 * 20} docinhos`))
const refrigerante = parseFloat(alert(`ira ter ${QtdConvidados / 2} refrigerantes`))
const copos = parseFloat(alert(`Tera ${QtdConvidados * 5} copos`))
const pratos = parseFloat(alert(`Tera ${QtdConvidados * 2} pratos`))
const kit = parseFloat(alert(`Tera ${QtdConvidados * 2} kits` ))

const valorSalgadinho = 48.90
const valorDocinho = 42.90
const valorRefrigerante = 8.99
const valorCopo = 12.99
const valorPrato = 4.99
const valorKit = 7.99

const horasFesta = parseFloat(prompt("Quantas horas durará a festa?"))
const horasKaraoke = parseFloat(prompt("Quantas horas de karaokê?"))

const valorMesas = (QtdConvidados / 4) * 17.99
const valorKaraoke = (horasKaraoke / 2) * 27.99
const valorEspaco = horasFesta * 239.99

const totalComidas =
  valorSalgadinho +
  valorDocinho +
  valorRefrigerante +
  valorCopo +
  valorPrato +
  valorKit

const totalDividido =
  valorMesas +
  valorKaraoke +
  valorEspaco

const valorPorAdulto = totalDividido / ConvidadosAdultos
const totalFesta = totalComidas + totalDividido

alert(`Total de convidados: ${QtdConvidados}`)
alert(`Total de adultos: ${ConvidadosAdultos}`)
alert(`Valor total da festa: R$ ${totalFesta.toFixed(2)}`)
alert(`Valor dividido entre adultos: R$ ${totalDividido.toFixed(2)}`)
alert(`Cada adulto pagará: R$ ${valorPorAdulto.toFixed(2)}`)
