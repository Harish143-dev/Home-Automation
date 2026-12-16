type FormType = 'contact' | 'brochure' | 'consultation' | 'newsletter' | 'career' | 'calculator';

export function trackConversion(form: FormType) {
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  analytics.gtag?.('event', form === 'career' || form === 'newsletter' ? 'sign_up' : 'generate_lead', {
    form_type: form,
  });
}
