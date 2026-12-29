import { useRef, useState, type FormEvent } from 'react';
import { quoteServices, quoteEstimateFor, serviceFromSearch, prepareQuote, limits } from '../features/quote/quote';

export default function Contact({ search = '' }: { search?: string }) {
  const [service, setService] = useState<string>(() => serviceFromSearch(search));
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [channelMessage, setChannelMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const output = useRef<HTMLTextAreaElement>(null);
  const estimate = quoteEstimateFor(service);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const prepared = prepareQuote({
      nome: String(data.get('nome') ?? ''),
      email: String(data.get('email') ?? ''),
      empresa: String(data.get('empresa') ?? ''),
      servico: service,
      mensagem: String(data.get('mensagem') ?? ''),
    });
    setCopyStatus('');
    if (!prepared.ok) { setResult(''); setError(prepared.error); return; }
    setError('');
    setResult(prepared.text);
  }

  function clearResult() {
    if (result) setResult('');
    if (error) setError('');
    if (copyStatus) setCopyStatus('');
  }

  async function copyQuote() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(result);
      setCopyStatus('Solicitação copiada para a área de transferência. Nenhuma informação foi enviada.');
    } catch {
      output.current?.focus();
      output.current?.select();
      setCopyStatus('Selecione e copie manualmente o texto da solicitação.');
    }
  }

  return <section className="wrap contact-layout">
    <div className="contact-copy">
      <span className="kicker">Contato</span>
      <h1>Vamos conversar sobre<br/><span>seu projeto.</span></h1>
      <p>Conte o que sua empresa precisa. Vamos entender seu cenário e preparar uma proposta alinhada ao seu objetivo.</p>
      <div className="channel-list">
        <h2>Outros canais</h2>
        {['E-mail', 'WhatsApp'].map(channel => <button key={channel} type="button" className="channel" onClick={() => setChannelMessage(channel + ': canal comercial ainda não configurado. Nenhum dado será enviado por este site.')}><span>{channel}</span><span>Consultar canal</span></button>)}
        <p className="channel-message" role="status" aria-live="polite">{channelMessage}</p>
        <small>Atendimento digital em todo o Brasil.</small>
      </div>
    </div>
    <form id="quote" className="quote" onSubmit={submit} onInput={clearResult}>
      <h2>Solicite um orçamento</h2>
      <p className="small">Campos marcados com * são obrigatórios.</p>
      <div className="form-grid">
        <label>Nome *<input name="nome" required maxLength={limits.nome} autoComplete="name" placeholder="Seu nome"/></label>
        <label>E-mail *<input name="email" type="email" required maxLength={limits.email} autoComplete="email" placeholder="voce@empresa.com.br"/></label>
      </div>
      <label>Empresa (opcional)<input name="empresa" maxLength={limits.empresa} autoComplete="organization" placeholder="Nome da empresa"/></label>
      <label>Serviço ou pacote desejado *<select name="servico" required value={service} onChange={event => { setService(event.target.value); clearResult(); }}><option value="">Selecione uma solução</option>{quoteServices.map(([id, title]) => <option key={id} value={id}>{title}</option>)}</select></label>
      <div id="estimate" className="estimate" hidden={!estimate} aria-live="polite">{estimate && <><strong>{estimate.title}</strong><span>{estimate.detail}</span></>}</div>
      <label>Conte sobre seu projeto *<textarea name="mensagem" rows={5} required maxLength={limits.mensagem} placeholder="O que você gostaria de desenvolver ou melhorar?"/></label>
      <button type="submit" className="button primary">Preparar solicitação</button>
      <p className="small">Sua solicitação será preparada apenas neste dispositivo. O envio ainda não está disponível; nenhum dado será enviado ou armazenado pelo site.</p>
      {error && <div className="feedback" role="alert">{error}</div>}
      {result && <div className="feedback">
        <p role="status">Solicitação preparada. Nenhuma informação foi enviada.</p>
        <label>Texto para copiar<textarea ref={output} readOnly rows={10} value={result} onInput={event => event.stopPropagation()}/></label>
        <button type="button" className="button secondary" onClick={copyQuote}>Copiar solicitação</button>
        <p role="status">{copyStatus}</p>
      </div>}
    </form>
  </section>;
}
