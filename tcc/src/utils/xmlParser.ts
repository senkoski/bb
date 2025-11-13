import xml2js from 'xml2js';

export async function parseNFeXML(xmlContent: string) {
  const parser = new xml2js.Parser({ explicitArray: false });

  try {
    const result = await parser.parseStringPromise(xmlContent);

    // Navegação no XML NFe (estrutura padrão brasileira)
    const nfe = result.nfeProc || result.NFe;
    const infNFe = nfe?.NFe?.infNFe || nfe?.infNFe;
    const ide = infNFe?.ide;
    const emit = infNFe?.emit;
    const total = infNFe?.total?.ICMSTot;

    return {
      numero_nf: ide?.nNF || '',
      serie: ide?.serie || '',
      tipo_nf: 'NF-e',
      valor_total: total?.vNF ? parseFloat(total.vNF) : 0,
      fornecedor_nome: emit?.xNome || '',
      fornecedor_cnpj: emit?.CNPJ || emit?.CPF || '',
      data_emissao: ide?.dhEmi || ide?.dEmi || new Date().toISOString(),
      xml: xmlContent,
    };
  } catch (error: any) {
    throw new Error('Erro ao fazer parse do XML: ' + error.message);
  }
}