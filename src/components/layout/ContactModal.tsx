import { useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';

import { useTranslation } from '../../i18n';

import { TbXboxX } from 'react-icons/tb';
import { BiCheck } from 'react-icons/bi';
import { BsInstagram, BsYoutube } from 'react-icons/bs';
import { RiMvAiLine } from 'react-icons/ri';
import { LiaLinkedin } from 'react-icons/lia';
import { GiThunderBlade } from 'react-icons/gi';
import emailjs from '@emailjs/browser';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  const { t } = useTranslation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  // Remplace par ta vraie adresse (ou définis VITE_CONTACT_EMAIL dans .env)
  const contactEmail =
    import.meta.env.VITE_CONTACT_EMAIL || 'your-email@gmail.com';

  if (!isOpen) return null;

  const handleClose = () => {
    setStatus(null);
    onClose();
  };

  const services = [
    t('contact_service_1'),
    t('contact_service_2'),
    t('contact_service_3'),
    t('contact_service_4'),
  ];

  const socials = [
    {
      icon: BsInstagram,
      url: 'https://instagram.com/',
      label: 'Instagram',
    },
    {
      icon: RiMvAiLine,
      url: `mailto:${contactEmail}`,
      label: 'Email',
    },
    {
      icon: LiaLinkedin,
      url: 'https://linkedin.com/',
      label: 'LinkedIn',
    },
    {
      icon: GiThunderBlade,
      url: 'https://github.com/',
      label: 'GitHub',
    },
    {
      icon: BsYoutube,
      url: 'https://youtube.com/',
      label: 'YouTube',
    },
  ];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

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
          message: message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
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
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4 py-6 overflow-y-auto bg-gradient-to-br from-black/40 via-[#171020]/45 to-purple-950/30 backdrop-blur-md"
    >
      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="relative w-full max-w-[950px] my-auto bg-[#0b0912]/95 border border-white/10 rounded-[24px] shadow-[0_20px_100px_rgba(0,0,0,0.5)] p-5 sm:p-7 md:p-9 animate-in fade-in zoom-in-95 duration-300"
      >
        {/* Décoration lumineuse */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-600/20 blur-[80px] pointer-events-none" />

        {/* Close */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close contact form"
          className="absolute top-5 right-5 text-gray-400 hover:text-white hover:rotate-90 transition-all duration-300"
        >
          <TbXboxX size={21} />
        </button>

        {/* Title */}
        <h2
          id="contact-title"
          className="text-white text-xl md:text-2xl font-bold text-center mb-7"
        >
          {t('contact_title')}
        </h2>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Formulaire */}
          <div className="border border-white/10 bg-white/[0.025] rounded-xl p-4 md:p-5">
            <h3 className="text-white text-sm font-semibold mb-5">
              {t('contact_form_title')}
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {/* Name */}
              <div>
                <label className="block text-gray-300 text-xs mb-1.5">
                  {t('contact_name')}
                </label>

                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('contact_name_placeholder')}
                  className="w-full h-10 px-3 rounded-lg bg-[#100d19] border border-white/10 text-white text-xs outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all placeholder:text-gray-600"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-300 text-xs mb-1.5">
                  {t('contact_email')}
                </label>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('contact_email_placeholder')}
                  className="w-full h-10 px-3 rounded-lg bg-[#100d19] border border-white/10 text-white text-xs outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all placeholder:text-gray-600"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-300 text-xs mb-1.5">
                  {t('contact_message')}
                </label>

                <textarea
                  required
                  minLength={10}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t('contact_message_placeholder')}
                  className="w-full px-3 py-3 rounded-lg bg-[#100d19] border border-white/10 text-white text-xs outline-none resize-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all placeholder:text-gray-600"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full py-3 rounded-full text-white text-xs font-medium bg-gradient-to-r from-purple-600 to-violet-500 hover:from-purple-500 hover:to-violet-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? t('contact_sending') : t('contact_send')}
              </button>

              {status === 'success' && (
                <p className="text-green-400 text-xs text-center">
                  {t('contact_success')}
                </p>
              )}

              {status === 'error' && (
                <p className="text-red-400 text-xs text-center">
                  {t('contact_error')}
                </p>
              )}
            </form>
          </div>

          {/* Right side */}
          <div className="flex flex-col gap-3">
            {/* Description */}
            <div className="flex-1 border border-white/10 bg-white/[0.025] rounded-xl p-4 md:p-5">
              <p className="text-gray-400 text-xs leading-[1.8] mb-5">
                {t('contact_description')}
              </p>

              <ul className="flex flex-col gap-2.5">
                {services.map((service, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-gray-300 text-xs"
                  >
                    <BiCheck size={13} className="text-purple-400 shrink-0" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div className="border border-white/10 bg-white/[0.025] rounded-xl p-4 md:p-5">
              <h3 className="text-white text-xs font-medium mb-4">
                {t('contact_socials')}
              </h3>

              <div className="flex items-center gap-4">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="text-gray-400 hover:text-purple-400 hover:-translate-y-1 transition-all duration-300"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-[10px] mt-6">
          {t('contact_footer')}
        </p>
      </div>
    </div>,
    document.body
  );
};

export default ContactModal;