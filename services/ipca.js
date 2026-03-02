import historicoInflacao from "../dados/dados.js";

export const retornarHistorico = () => {
   return historicoInflacao;
}

export const retornarIpcaPorId = (id) => {
   const ipca = historicoInflacao.find(ipca => ipca.id == id);
   return ipca;
}

export const retornarIpcaPorAno = (ano) => {
   const ipcas = historicoInflacao.filter(ipca => ipca.ano == ano);
   return ipcas;
}

export const calcularReajuste = (valor, mesInicial, anoInicial, mesFinal, anoFinal) => {
   const historicoFiltrado = historicoInflacao.filter(historico => {
      if(anoInicial === anoFinal){
         return historico.ano === anoInicial && historico.mes >= mesInicial && historico.mes <= mesFinal
      } else {
         return (
            (historico.ano === anoInicial && historico.mes >= mesInicial) ||
            (historico.ano > anoInicial && historico.ano < anoFinal) ||
            (historico.ano === anoFinal && historico.mes <= mesFinal)
         )
      }
   })

   let taxasMensais = 1;
   for(const elemento of historicoFiltrado) {
      taxasMensais *= (elemento.ipca / 100) + 1;
   }

   const resultado = valor * taxasMensais;
   return parseFloat(resultado.toFixed(2));
}

export const validacaoErro = (valor, mesInicial, anoInicial, mesFinal, anoFinal) => {
  const anoLimiteFinal = historicoInflacao[historicoInflacao.length - 1].ano;
  const anoLimiteInicial = historicoInflacao[0].ano
  const mesLimiteFinal = historicoInflacao[historicoInflacao.length - 1].mes;
  if (
    isNaN(valor) ||
    isNaN(mesInicial) ||
    isNaN(anoInicial) ||
    isNaN(mesFinal) ||
    isNaN(anoFinal) ||
    mesInicial < 1 || mesInicial > 12 ||
    anoInicial < anoLimiteInicial || anoInicial > anoLimiteFinal ||
    mesFinal < 1 || mesFinal > 12 ||
    anoFinal < anoLimiteInicial || anoFinal > anoLimiteFinal ||
    (anoFinal === anoLimiteFinal && mesFinal > mesLimiteFinal) ||
    anoFinal < anoInicial ||
    (anoFinal == anoInicial && mesFinal < mesInicial)
  ) {
    return true;
  } else {
    return false;
  }
};