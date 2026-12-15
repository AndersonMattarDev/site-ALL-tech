import { FaWhatsapp, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import imagem from '../components/layout/img/imgHome.jpg';
import imagemSites from '../components/layout/img/sistema-html-para-o-conceito-de-sites.jpg';
import imagemMarketing from '../components/layout/img/logo mkt.jpg';
import imagemSistemas from '../components/layout/img/imagem_sistemas.jpg';
import imagemRedes from '../components/layout/img/hardware_rede.jpg';
import imagemIA from '../components/layout/img/agente_IA.jpg';
import imagemConsultoria from '../components/layout/img/acessoria_TI.jpg';
import imagemSeguranca from '../components/layout/img/cyber_seguranca.jpg';
import styles from './Home.module.css';

const WHATSAPP = '5532984240038';
function whatsappLink(service) {
  const text = encodeURIComponent(`Olá, Anderson! Vi o site da AllTech e gostaria de um orçamento para ${service}.`);
  return `https://wa.me/${WHATSAPP}?text=${text}`;
}

const services = [
  { image: imagemSites, title: 'Sites profissionais', description: 'Um site rápido, bonito e feito para transformar visitas em pedidos de orçamento.', service: 'criação de um site profissional' },
  { image: imagemSistemas, title: 'Sistemas e web apps', description: 'Controle clientes, pedidos e processos em um sistema sob medida para sua empresa.', service: 'desenvolvimento de um sistema ou web app' },
  { image: imagemIA, title: 'Automação e IA', description: 'Automatize tarefas repetitivas, atendimento e processos que hoje roubam seu tempo.', service: 'automação de processos com IA' },
  { image: imagem, title: 'Apps e soluções para MEI', description: 'Tecnologia na medida certa para pequenos negócios venderem e se organizarem melhor.', service: 'uma solução digital para minha empresa' },
  { image: imagemMarketing, title: 'Marketing digital', description: 'Presença online profissional para sua empresa ser encontrada e lembrada.', service: 'marketing digital' },
  { image: imagemSeguranca, title: 'Segurança e dados', description: 'Proteção, backup e boas práticas para reduzir riscos na sua operação.', service: 'segurança e proteção de dados' },
  { image: imagemConsultoria, title: 'Consultoria em TI', description: 'Orientação prática para escolher, organizar e evoluir a tecnologia da empresa.', service: 'consultoria em TI' },
  { image: imagemRedes, title: 'Hardware e redes', description: 'Suporte e manutenção para computadores e redes funcionarem sem dor de cabeça.', service: 'manutenção de hardware e redes' },
];

const steps = [
  { title: '1. Conversa rápida', description: 'Você conta o problema e o que sua empresa precisa alcançar.' },
  { title: '2. Proposta clara', description: 'Escopo, prazo e investimento explicados sem juridiquês.' },
  { title: '3. Desenvolvimento', description: 'Você acompanha a evolução e valida cada etapa importante.' },
  { title: '4. Entrega e suporte', description: 'Publicação, orientação de uso e suporte para continuar crescendo.' },
];

function Home() {
  return (
    <main className={styles.home_container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>AllTech Solutions</span>
          <h1>Sua empresa merece um site que <span>gera clientes</span>, não só visitas.</h1>
          <p>Criamos sites, sistemas, web apps, aplicativos e automações sob medida para pequenas empresas venderem mais e trabalharem com menos retrabalho.</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href={whatsappLink('uma solução digital para minha empresa')} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Pedir orçamento no WhatsApp</a>
            <a className={styles.secondaryButton} href="#servicos">Ver serviços <FaArrowRight /></a>
          </div>
          <ul className={styles.trustList}>
            <li><FaCheckCircle /> Atendimento direto com o desenvolvedor</li>
            <li><FaCheckCircle /> Solução sob medida, sem pacote engessado</li>
            <li><FaCheckCircle /> Foco em resultado para sua empresa</li>
          </ul>
        </div>
        <div className={styles.heroImage}>
          <img src={imagemSistemas} alt="Sistema digital sendo usado em uma empresa" />
          <div className={styles.heroCard}><strong>Do site ao sistema</strong><span>Tecnologia completa para sua empresa crescer.</span></div>
        </div>
      </section>

      <section id="servicos" className={styles.section}>
        <div className={styles.sectionHeader}>
          <span>Serviços</span>
          <h2>O que a AllTech pode construir para você</h2>
          <p>Escolha um serviço e chame no WhatsApp. A conversa já começa com a mensagem pronta.</p>
        </div>
        <ul className={styles.servicesGrid}>
          {services.map((item) => (
            <li className={styles.serviceCard} key={item.title}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href={whatsappLink(item.service)} target="_blank" rel="noopener noreferrer">Pedir orçamento <FaArrowRight /></a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}><span>Como funciona</span><h2>Simples do primeiro contato à entrega</h2></div>
        <ol className={styles.stepsGrid}>
          {steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>)}
        </ol>
      </section>

      <section className={styles.finalCta}>
        <div>
          <h2>Pronto para tirar sua ideia do papel?</h2>
          <p>Conte o que sua empresa precisa e receba uma orientação clara sobre o melhor caminho, sem compromisso.</p>
        </div>
        <a className={styles.primaryButton} href={whatsappLink('uma solução digital para minha empresa')} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Falar com a AllTech</a>
      </section>
    </main>
  );
}
export default Home;
