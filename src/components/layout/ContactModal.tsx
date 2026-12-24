import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import emailjs from '@emailjs/browser';

import { TbXboxX } from 'react-icons/tb';
import { BiCheck } from 'react-icons/bi';
// import { BsInstagram, BsYoutube } from 'react-icons/bs';
import { RiMvAiLine } from 'react-icons/ri';
import { LiaLinkedin } from 'react-icons/lia';
import { useTranslation } from '../../i18n';
import { useHistoryBack } from '../../config/useHistoryBack';
import { IoLogoGithub } from 'react-icons/io';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Constantes hors du composant : créées une seule fois
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL as string | undefined;

const SERVICE_KEYS = [
  'contact_service_1',
  'contact_service_2',
  'contact_service_3',
  'contact_service_4',
] as const;

// Remplace ces liens par tes vrais profils. Le lien e-mail n'apparaît que si
// VITE_CONTACT_EMAIL est défini dans ton .env.
const SOCIALS = [
  // { icon: BsInstagram, url: 'https://instagram.com/', label: 'Instagram' },
  { icon: RiMvAiLine, url: CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : '', label: 'Email' },
  { icon: LiaLinkedin, url: 'https://www.linkedin.com/in/avotraina-fanantenana-rakotoarimanga-b54121411/', label: 'LinkedIn' },
  { icon: IoLogoGithub , url: 'https://github.com/Sis-touche', label: 'GitHub' },
  // { icon: BsYoutube, url: 'https://youtube.com/', label: 'YouTube' },
].filter((social) => social.url);

const INPUT_CLASS =
  'w-full rounded-lg border border-white/10 bg-[#100d19] text-[16px] text-white outline-none transition-colors placeholder:text-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 md:text-xs';

const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const uid = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  // Bouton retour du téléphone : ferme la modale au lieu de quitter le site
  const handleBack = useCallback(() => {
    setStatus(null);
    onClose();
  }, [onClose]);
  const close = useHistoryBack(isOpen, handleBack);

  // Blocage du défilement de la page + Échap + focus dans la fenêtre
  useEffect(() => {
    if (!isOpen) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Le focus va sur la fenêtre (pas sur un champ) : sur téléphone, cela évite
    // d'ouvrir le clavier dès l'apparition de la modale
    dialogRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    // Champ piège : un humain ne le voit pas et ne le remplit jamais
    if (honeypot) {
      setStatus('success');
      return;
    }

    setIsSending(true);
    setStatus(null);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          subject: 'Portfolio Contact',
          message,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error');
    } finally {
      setIsSending(false);
    }
  };

  return createPortal(
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      // Flou de l'arrière-plan réservé aux écrans md et plus : sur mobile,
      // un fond plus sombre coûte beaucoup moins cher à dessiner
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto overscroll-contain bg-black/75 px-4 py-6 md:bg-black/50 md:backdrop-blur-sm"
    >
      {/* Modal */}
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
        tabIndex={-1}
        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative my-auto w-full max-w-[950px] rounded-[24px] border border-white/10 bg-[#0b0912] p-5 shadow-[0_20px_100px_rgba(0,0,0,0.5)] outline-none sm:p-7 md:p-9"
      >
        {/* Décoration lumineuse : dégradé radial, à la place d'un blur de 80 px */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 bg-[radial-gradient(circle,rgba(147,51,234,0.25),transparent_70%)]"
        />

        {/* Close */}
        <button
          type="button"
          onClick={close}
          aria-label="Close contact form"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center text-gray-400 transition-[transform,color] duration-300 hover:rotate-90 hover:text-white motion-reduce:transition-none motion-reduce:hover:rotate-0"
        >
          <TbXboxX size={21} />
        </button>

        {/* Title */}
        <h2
          id={`${uid}-title`}
          className="mb-7 text-center text-xl font-bold text-white md:text-2xl"
        >
          {t('contact_title')}
        </h2>

        {/* Content */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Formulaire */}
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 md:p-5">
            <h3 className="mb-5 text-sm font-semibold text-white">
              {t('contact_form_title')}
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {/* Name */}
              <div>
                <label htmlFor={`${uid}-name`} className="mb-1.5 block text-xs text-gray-300">
                  {t('contact_name')}
                </label>
                <input
                  id={`${uid}-name`}
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('contact_name_placeholder')}
                  className={`${INPUT_CLASS} h-10 px-3`}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor={`${uid}-email`} className="mb-1.5 block text-xs text-gray-300">
                  {t('contact_email')}
                </label>
                <input
                  id={`${uid}-email`}
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('contact_email_placeholder')}
                  className={`${INPUT_CLASS} h-10 px-3`}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor={`${uid}-message`} className="mb-1.5 block text-xs text-gray-300">
                  {t('contact_message')}
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t('contact_message_placeholder')}
                  className={`${INPUT_CLASS} resize-none px-3 py-3`}
                />
              </div>

              {/* Champ piège anti-robots (invisible) */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />

              {/* Submit */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full rounded-full bg-gradient-to-r from-purple-600 to-violet-500 py-3 text-xs font-medium text-white transition-opacity hover:from-purple-500 hover:to-violet-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSending ? t('contact_sending') : t('contact_send')}
              </button>

              {/* Messages lus par les lecteurs d'écran */}
              <div role="status" aria-live="polite">
                {status === 'success' && (
                  <p className="text-center text-xs text-green-400">{t('contact_success')}</p>
                )}
                {status === 'error' && (
                  <p className="text-center text-xs text-red-400">{t('contact_error')}</p>
                )}
              </div>
            </form>
          </div>

          {/* Right side */}
          <div className="flex flex-col gap-3">
            {/* Description */}
            <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.025] p-4 md:p-5">
              <p className="mb-5 text-xs leading-[1.8] text-gray-400">
                {t('contact_description')}
              </p>

              <ul className="flex flex-col gap-2.5">
                {SERVICE_KEYS.map((key) => (
                  <li key={key} className="flex items-center gap-2 text-xs text-gray-300">
                    <BiCheck size={13} className="shrink-0 text-purple-400" />
                    {t(key)}
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 md:p-5">
              <h3 className="mb-4 text-xs font-medium text-white">{t('contact_socials')}</h3>

              <div className="flex items-center gap-4">
                {SOCIALS.map(({ icon: Icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-gray-400 transition-[transform,color] duration-300 hover:-translate-y-1 hover:text-purple-400 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-[10px] text-gray-600">{t('contact_footer')}</p>
      </motion.div>
    </motion.div>,
    document.body,
  );
};

export default ContactModal;