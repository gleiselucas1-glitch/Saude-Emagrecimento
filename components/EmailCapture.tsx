
import React from 'react';
import { MailIcon } from './Icons';

export const EmailCapture: React.FC = () => {
  return (
    <section className="mt-8 p-6 rounded-3xl bg-secondary border border-primary/20 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
        <MailIcon className="w-8 h-8 text-primary" />
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
        Receba Dicas Exclusivas!
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-sm mx-auto">
        Inscreva-se para receber nosso guia gratuito com 5 passos para uma alimentação mais saudável e outras dicas direto no seu email.
      </p>

      <a
        href="https://pay.cakto.com.br/7gmhsii_669129"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-primary text-primary-foreground font-semibold py-2.5 px-6 rounded-full text-sm shadow-md hover:opacity-90 transition-opacity inline-block"
      >
        Inscrever
      </a>
    </section>
  );
};
