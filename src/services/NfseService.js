import axios from 'axios';

const api = axios.create({
  baseURL: 'https://nfse-container.neemindev.com/api/nfse',
  withCredentials: true
});

const NfseService = {
  emitente: async () => (await api.get('/emitente')).data,
  configurar: async (empresaId, dados) => (await api.post('/configuracao', dados, {
    headers: { 'X-Empresa-Id': String(empresaId) }
  })).data,
  emitirNota: async (emitente, nota) => (await api.post('/emitir/' + emitente.empresaId, nota, {
    headers: { 'X-Emitente': emitente.cnpj }
  })).data,
  consultarNota: async ref => (await api.get('/consultar/' + encodeURIComponent(ref))).data
};

export default NfseService;
