import express from 'express'
import { retornarHistorico, retornarIpcaPorId, retornarIpcaPorAno, calcularReajuste, validacaoErro } from './services/ipca.js'

const app = express();

app.get('/historicoIpca', (req, res) => {
   const ano = req.query.ano
   let resultado;

   if(ano){
      if(ano < 2015 || ano > 2023){
         return res.status(404).json({erro: 'Nenhum histórico encontrado para o ano especificado'})
      }
      else{
         resultado = retornarIpcaPorAno(ano)
      }
   }
   else{
      resultado = retornarHistorico()
   }
   
   res.json(resultado)
})

app.get('/historicoIpca/calcular', (req, res) => {
   console.log('BATEU /ipca')
   const valor = parseInt(req.query.valor)
   const mesInicial = parseInt(req.query.mesInicial)
   const anoInicial = parseInt(req.query.anoInicial)
   const mesFinal = parseInt(req.query.mesFinal)
   const anoFinal = parseInt(req.query.anoFinal)

   if (validacaoErro(valor, mesInicial, anoInicial, mesFinal, anoFinal)) {
    res.status(400).json({ erro: 'Parâmetros inválidos' });
    return;
  }
   const resultado = calcularReajuste(valor, mesInicial, anoInicial, mesFinal, anoFinal)
   res.json({resultado: resultado})
})

app.get('/historicoIpca/:id', (req, res) => {
   const idIpca = parseInt(req.params.id)
   if(idIpca < 1 || idIpca > 101) {
      res.status(404).json({erro: 'Nenhum histórico encontrado'});
   } else {
      res.json(retornarIpcaPorId(idIpca));
   }
})

app.listen(8080, () => {
   console.log('Servidor iniciado na porta 8080')
})