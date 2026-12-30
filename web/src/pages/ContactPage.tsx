import { useState } from 'react';
import QuoteForm from '../features/quote/QuoteForm';

export default function Contact({ search = '' }: { search?: string }) {
  const [channelMessage, setChannelMessage] = useState('');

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
    <QuoteForm search={search}/>
  </section>;
}
