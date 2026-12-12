'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { CheckCircle, Mail, Sparkles, Send } from 'lucide-react';
import { GlowButton } from '@/components/ui/glow-button';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');

    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-4xl mx-auto">
        <div className="bg-card/50 backdrop-blur-lg border border-primary/20 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
          {/* Success Confetti Effect (CSS/SVG based or simple motion) */}
          <AnimatePresence>
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-0 bg-primary/10 flex items-center justify-center pointer-events-none"
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <Sparkles className="w-96 h-96 text-primary animate-pulse" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6 text-primary">
                {status === 'success' ? (
                  <CheckCircle className="w-8 h-8" />
                ) : (
                  <Mail className="w-8 h-8" />
                )}
              </div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              {status === 'success' ? '¡Bienvenido a bordo!' : 'Domina el Futuro Digital'}
            </h2>

            <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto leading-relaxed">
              {status === 'success'
                ? 'Te has suscrito correctamente. Pronto recibirás las mejores estrategias de monetización directamente en tu bandeja de entrada.'
                : 'Únete a más de 5,000 emprendedores y recibe semanalmente estrategias de monetización, hacks de IA y tendencias tech.'
              }
            </p>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center"
                >
                  <div className="px-6 py-3 bg-green-500/10 text-green-500 rounded-full font-medium border border-green-500/20 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Suscripción Confirmada
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
                >
                  <div className="relative flex-grow">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="tu@email.com"
                      className="pl-10 h-12 bg-background/50 border-primary/20 focus-visible:ring-primary"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === 'loading'}
                      required
                    />
                  </div>
                  <GlowButton
                    type="submit"
                    size="lg"
                    className="h-12 w-full sm:w-auto min-w-[140px]"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                        Enviando...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Suscribirme <Send className="w-4 h-4" />
                      </span>
                    )}
                  </GlowButton>
                </motion.form>
              )}
            </AnimatePresence>

            {!status || status === 'idle' && (
              <p className="text-xs text-muted-foreground mt-4">
                Sin spam. Date de baja cuando quieras.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
