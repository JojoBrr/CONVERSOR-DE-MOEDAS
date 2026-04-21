// cotação do dia
const USD = 4.99
const EUR = 5.88
const GBP = 6.77

// obtendo os elementos do formulário
const form = document.querySelector('form')
const amount = document.getElementById('amount')
const currency = document.getElementById('currency')
const footer =  document.querySelector('main footer')
const description = document.getElementById('description')
const result = document.getElementById('result')

// manipulando o input amount
  amount.addEventListener('input', () => {
    const hasCharactersRegex =  /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, '')
})

// capturando o evento (enviar) de submit do form
form.onsubmit = (event) => {
  event.preventDefault()

  switch(currency.value){
    case 'USD':
      convertCurrency(amount.value, USD, '$')
      break

    case 'EUR':
      convertCurrency(amount.value, EUR, '€')
      break

    case 'GBP':
      convertCurrency(amount.value, GBP, '£')
      break
  }
}

// função para conversão!!
function convertCurrency(amount, price, symbol){
  try{
    // exibindo o conteudo de cotação de moeda
    description.textContent = `${symbol}1 = ${formatCurrencyBRL(price)}`

    // calcula o total
    let total = amount * price

    // formatando o valor!
    total = formatCurrencyBRL(total).replace('R$', '')

    // exibe o resultado!
    result.textContent = `${total} Reais`

    // aplica o footer para exibir o resultado!
    footer.classList.add('show-result')
  }
  // remove o footer se não tem resultado!
  catch (error){
    console.log(error)
    footer.classList.remove('show-result')
    alert('Não foi possível converter :( tente novamente!')
  }
}

// função que converte o valor convertido de descrição para pt-br BRL
function formatCurrencyBRL(value){
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}