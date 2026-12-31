import React, { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calculator,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  Droplets,
  FileCheck2,
  HardHat,
  Home,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';

type Lang = 'en' | 'es';
type PropertyType = 'residential' | 'commercial';
type ServiceCategory = 'all' | 'residential' | 'commercial' | 'repair';
type MaterialId = 'three-tab' | 'architectural' | 'luxury' | 'app-flat' | 'westcoat';
type ComplexityId = 'standard' | 'steep';

const EASE_CRAFT = [0.22, 1, 0.36, 1] as const;
const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.9,
};

const PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80',
  residential: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
  commercial: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
  crew: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80',
  framing: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
};

const SERVICE_CITIES = [
  'Hockley',
  'Houston',
  'Katy',
  'Spring',
  'Cypress',
  'The Woodlands',
  'Tomball',
  'Sugar Land',
  'Kemah',
  'Galveston',
  'College Station',
];

const COPY = {
  en: {
    brandSub: 'Hockley, TX · 100-Mile Greater Houston Radius',
    hablamos: 'Hablamos Español',
    emergencyBar: '24-Hour Emergency Leak Repair across Greater Houston',
    nav: {
      services: 'Services',
      estimator: 'Estimator',
      financing: 'Hearth Financing',
      areas: 'Service Area',
      faq: 'FAQ',
      contact: 'Free Inspection',
    },
    hero: {
      badge: 'Family-Owned · Residential, Commercial & Industrial',
      title: 'Dependable Roofing Built for Greater Houston Weather.',
      subtitle:
        'Based in Hockley, TX and serving homes, commercial buildings, and industrial facilities within a 100-mile radius—from architectural shingle replacements and APP torch-applied flat roofs to 24-hour emergency leak repairs with full photo reports.',
      ctaPrimary: 'Instant Roof Estimate',
      ctaCall: 'Call (832) 939-7217',
      highlights: [
        { label: 'Headquarters', value: 'Hockley, TX' },
        { label: 'Coverage', value: '100-Mile Radius' },
        { label: 'Emergency', value: '24-Hour Leak Response' },
        { label: 'Financing', value: 'Hearth Monthly Options' },
      ],
      photoCaption: 'Residential, commercial & industrial systems across Greater Houston',
    },
    services: {
      eyebrow: 'What We Do',
      title: 'Complete Roofing & Waterproofing Systems',
      subtitle:
        'Every project starts with an honest inspection, clear photo documentation, and a written scope tailored to your roof structure.',
      filters: {
        all: 'All Services',
        residential: 'Residential',
        commercial: 'Commercial & Industrial',
        repair: 'Repair & Claims',
      },
      items: [
        {
          id: 'reroofing',
          category: 'residential' as const,
          title: 'Re-Roofing & Replacement',
          desc: 'Complete tear-off and installation of 3-tab, architectural, and luxury/synthetic shingle systems built to withstand Gulf Coast heat, wind, and heavy rain.',
          specs: ['3-Tab Shingles', 'Architectural Shingles', 'Luxury / Synthetic Shingles'],
          photo: PHOTOS.residential,
          alt: 'Residential home with pitched shingled roof',
        },
        {
          id: 'commercial-flat',
          category: 'commercial' as const,
          title: 'Commercial Flat Roofs',
          desc: 'Industrial and commercial low-slope roofing utilizing APP torch-applied modified bitumen membranes and engineered tapered insulation for positive drainage.',
          specs: ['APP Torch-Applied Bitumen', 'Tapered Insulation', 'Industrial & Commercial'],
          photo: PHOTOS.commercial,
          alt: 'Commercial building architecture in Greater Houston',
        },
        {
          id: 'emergency-leak',
          category: 'repair' as const,
          title: '24-Hour Emergency Leak Repair & Maintenance',
          desc: 'Rapid response for active leaks and storm damage. Every repair and preventive maintenance visit includes a clear photo report showing before-and-after conditions.',
          specs: ['24-Hour Response', 'Photo Documentation', 'Preventive Maintenance'],
          photo: PHOTOS.crew,
          alt: 'Roofing contractor inspecting and working on a roof',
        },
        {
          id: 'insurance-claims',
          category: 'repair' as const,
          title: 'Insurance Claims Assistance',
          desc: 'Step-by-step documentation and photo reports to help homeowners and property managers navigate storm damage assessments with their insurance carrier.',
          specs: ['Storm Damage Inspection', 'Detailed Photo Reports', 'Scope Documentation'],
          photo: null,
          alt: '',
        },
        {
          id: 'westcoat',
          category: 'commercial' as const,
          title: 'Westcoat Waterproofing',
          desc: 'Specialized Westcoat architectural coating and waterproofing systems for decks, balconies, walkways, and moisture-sensitive exterior surfaces.',
          specs: ['Westcoat Systems', 'Decks & Walkways', 'Moisture Protection'],
          photo: null,
          alt: '',
        },
        {
          id: 'new-construction',
          category: 'commercial' as const,
          title: 'New Construction Bidding',
          desc: 'Accurate plan takeoffs and competitive roofing bids for residential builders, commercial general contractors, and industrial ground-up projects.',
          specs: ['Plan Takeoffs', 'Residential & Commercial', 'Industrial Projects'],
          photo: PHOTOS.framing,
          alt: 'New construction structural framing',
        },
      ],
    },
    estimator: {
      eyebrow: 'Interactive Planning Tool',
      title: 'Instant Roof Estimate Calculator',
      subtitle:
        'Select your property type, approximate roof area, and roofing system to see a realistic planning range plus estimated Hearth monthly payments.',
      propertyLabel: 'Property Type',
      residential: 'Residential',
      commercial: 'Commercial / Industrial',
      sizeLabel: 'Approximate Roof Area',
      materialLabel: 'Roofing / Waterproofing System',
      complexityLabel: 'Roof Pitch & Access',
      standardPitch: 'Standard Pitch / Single-Story',
      steepPitch: 'Steep Pitch / Multi-Story / Complex',
      resultTitle: 'Estimated Project Range',
      hearthLabel: 'Est. Hearth Monthly Payment',
      hearthNote: 'Planning estimate based on 120-month illustrative term. Check real Hearth rates with zero impact to your credit score.',
      disclaimer:
        'Ballpark planning range only. Final written pricing is provided after an on-site inspection and exact measurements.',
      ctaBook: 'Lock In Exact Written Quote',
      materials: {
        'three-tab': { label: '3-Tab Shingles', sub: 'Economical residential system', low: 3.8, high: 5.0 },
        architectural: { label: 'Architectural Shingles', sub: 'Dimensional wind-rated shingles', low: 4.8, high: 6.4 },
        luxury: { label: 'Luxury / Synthetic Shingles', sub: 'Premium architectural profile', low: 7.5, high: 10.5 },
        'app-flat': { label: 'APP Torch-Applied Flat Roof', sub: 'Modified bitumen + tapered insulation', low: 7.0, high: 10.0 },
        westcoat: { label: 'Westcoat Waterproofing', sub: 'Protective deck & surface coating', low: 6.2, high: 9.0 },
      },
    },
    financing: {
      eyebrow: 'Flexible Monthly Payments',
      title: 'Finance Your Roof with Hearth',
      subtitle:
        'Protect your home or commercial property now and spread the investment over predictable monthly payments through Hearth.',
      points: [
        'Check personalized monthly payment options without impacting your credit score',
        'Available for residential re-roofing, emergency repairs, and waterproofing projects',
        'Fixed monthly payments with no prepayment penalties across lending partners',
      ],
      cta: 'Ask About Hearth Financing',
      cardTag: 'Soft Credit Pull Pre-Qualification',
      cardTitle: 'Check Rates Without Impacting Your Credit Score',
      cardBody:
        'During your free inspection or phone consultation, we send you a direct Hearth link so you can compare monthly options in minutes.',
    },
    areas: {
      eyebrow: '100-Mile Service Radius',
      title: 'Headquartered in Hockley, Serving All of Greater Houston',
      subtitle:
        'Our family-owned crew travels within 100 miles of Hockley, TX for residential replacements, commercial flat roofs, and 24-hour emergency leak calls.',
      hqBadge: 'HQ · Hockley, TX',
      radiusNote: 'Need service outside these cities? If you are within 100 miles of Hockley, TX, give us a call.',
    },
    faq: {
      eyebrow: 'Common Questions',
      title: 'Straight Answers Before We Climb the Roof',
      items: [
        {
          q: 'Do you provide photo reports for repairs and inspections?',
          a: 'Yes. Every 24-hour emergency leak repair, maintenance visit, and roof inspection includes clear before-and-after photo documentation so you can see exactly what we found and fixed.',
        },
        {
          q: 'What types of residential and commercial roofs do you install?',
          a: 'For residential homes we install 3-tab, architectural, and luxury/synthetic shingles. For commercial and industrial buildings we specialize in APP torch-applied modified bitumen flat roofs with tapered insulation, as well as Westcoat waterproofing systems.',
        },
        {
          q: 'Can you help with storm damage insurance claims?',
          a: 'Yes. We inspect storm-affected roofs, document hail or wind damage with detailed photo reports, and assist homeowners and property managers through the insurance claim process.',
        },
        {
          q: 'Will checking Hearth financing rates hurt my credit score?',
          a: 'No. Checking your monthly payment options through Hearth uses a soft inquiry and does not impact your credit score.',
        },
        {
          q: 'Do you handle new construction bids and speak Spanish?',
          a: 'Yes on both counts. We provide new construction roofing bids for residential, commercial, and industrial builds, and our team is bilingual—Hablamos Español.',
        },
      ],
    },
    contact: {
      eyebrow: 'Free On-Site Inspection',
      title: 'Request Your Written Roof Estimate',
      subtitle:
        'Call us directly for 24-hour emergency leaks or submit your project details below. We respond promptly in English or Spanish.',
      phoneLabel: '24-Hour Phone',
      emailLabel: 'Email Sergio Directly',
      locationLabel: 'Service Base',
      locationValue: 'Hockley, TX (100-Mile Greater Houston Radius)',
      form: {
        name: 'Full Name',
        namePh: 'Your name',
        phone: 'Phone Number',
        phonePh: '(832) 555-0199',
        email: 'Email Address',
        emailPh: 'you@example.com',
        city: 'City / Area',
        service: 'Service Needed',
        notes: 'Project Details',
        notesPh: 'Tell us about your roof, active leak, commercial building, or new construction plans...',
        submit: 'Request Free Inspection',
        successTitle: 'Request Received',
        successBody:
          'Thank you! Your inquiry is ready for Sergio & the Houston Roofing LLC team. For immediate 24-hour emergency leak dispatch, please call (832) 939-7217 directly.',
        reset: 'Send Another Request',
      },
    },
    footer: {
      tagline:
        'Family-owned residential, commercial, and industrial roofing contractor based in Hockley, TX serving Greater Houston within a 100-mile radius.',
      rights: 'Houston Roofing LLC. All rights reserved.',
    },
  },
  es: {
    brandSub: 'Hockley, TX · Radio de 100 Millas en Greater Houston',
    hablamos: 'Hablamos Español',
    emergencyBar: 'Reparación de Goteras de Emergencia 24 Horas en Greater Houston',
    nav: {
      services: 'Servicios',
      estimator: 'Cotizador',
      financing: 'Financiamiento Hearth',
      areas: 'Área de Servicio',
      faq: 'Preguntas',
      contact: 'Inspección Gratis',
    },
    hero: {
      badge: 'Empresa Familiar · Residencial, Comercial e Industrial',
      title: 'Techos Confiables Construidos para el Clima de Houston.',
      subtitle:
        'Con sede en Hockley, TX, atendemos casas, edificios comerciales e instalaciones industriales en un radio de 100 millas: reemplazo de tejas, techos planos APP aplicados con soplete y reparación de goteras 24 horas con reportes fotográficos.',
      ctaPrimary: 'Cotizador Instantáneo',
      ctaCall: 'Llamar (832) 939-7217',
      highlights: [
        { label: 'Sede', value: 'Hockley, TX' },
        { label: 'Cobertura', value: 'Radio de 100 Millas' },
        { label: 'Emergencias', value: 'Goteras 24 Horas' },
        { label: 'Financiamiento', value: 'Pagos Mensuales Hearth' },
      ],
      photoCaption: 'Sistemas residenciales, comerciales e industriales en Greater Houston',
    },
    services: {
      eyebrow: 'Nuestros Servicios',
      title: 'Sistemas Completos de Techado e Impermeabilización',
      subtitle:
        'Cada proyecto comienza con una inspección honesta, reporte fotográfico claro y un presupuesto por escrito adaptado a su techo.',
      filters: {
        all: 'Todos',
        residential: 'Residencial',
        commercial: 'Comercial e Industrial',
        repair: 'Reparación y Seguros',
      },
      items: [
        {
          id: 'reroofing',
          category: 'residential' as const,
          title: 'Reemplazo de Techos (Re-Roofing)',
          desc: 'Retiro completo e instalación de tejas 3-tab, arquitectónicas y de lujo/sintéticas diseñadas para resistir el calor, viento y lluvia del Golfo.',
          specs: ['Tejas 3-Tab', 'Tejas Arquitectónicas', 'Tejas de Lujo / Sintéticas'],
          photo: PHOTOS.residential,
          alt: 'Casa residencial con techo inclinado de tejas',
        },
        {
          id: 'commercial-flat',
          category: 'commercial' as const,
          title: 'Techos Planos Comerciales',
          desc: 'Sistemas comerciales e industriales de baja pendiente con membrana de betún modificado APP aplicado con soplete y aislamiento cónico (tapered insulation) para drenaje adecuado.',
          specs: ['Betún Modificado APP', 'Aislamiento Cónico', 'Comercial e Industrial'],
          photo: PHOTOS.commercial,
          alt: 'Edificio comercial en Greater Houston',
        },
        {
          id: 'emergency-leak',
          category: 'repair' as const,
          title: 'Reparación de Goteras 24 Horas y Mantenimiento',
          desc: 'Respuesta rápida ante goteras activas y daños por tormenta. Cada reparación y visita de mantenimiento incluye un reporte fotográfico de antes y después.',
          specs: ['Respuesta 24 Horas', 'Reportes Fotográficos', 'Mantenimiento Preventivo'],
          photo: PHOTOS.crew,
          alt: 'Contratista de techos realizando inspección y reparación',
        },
        {
          id: 'insurance-claims',
          category: 'repair' as const,
          title: 'Asistencia con Reclamos de Seguro',
          desc: 'Documentación paso a paso y reportes fotográficos detallados para ayudar a propietarios a gestionar evaluaciones de daños por tormenta con su aseguradora.',
          specs: ['Inspección por Tormenta', 'Reportes Fotográficos', 'Documentación Clara'],
          photo: null,
          alt: '',
        },
        {
          id: 'westcoat',
          category: 'commercial' as const,
          title: 'Impermeabilización Westcoat',
          desc: 'Sistemas especializados de recubrimiento e impermeabilización Westcoat para terrazas, balcones, pasillos y superficies exteriores expuestas a humedad.',
          specs: ['Sistemas Westcoat', 'Terrazas y Pasillos', 'Protección contra Humedad'],
          photo: null,
          alt: '',
        },
        {
          id: 'new-construction',
          category: 'commercial' as const,
          title: 'Licitaciones para Construcción Nueva',
          desc: 'Cuantificación precisa de planos y presupuestos competitivos de techado para constructores residenciales, contratistas comerciales y proyectos industriales nuevos.',
          specs: ['Lectura de Planos', 'Residencial y Comercial', 'Obra Nueva Industrial'],
          photo: PHOTOS.framing,
          alt: 'Estructura de construcción nueva',
        },
      ],
    },
    estimator: {
      eyebrow: 'Herramienta Interactiva',
      title: 'Cotizador Instantáneo de Techo',
      subtitle:
        'Seleccione el tipo de propiedad, área aproximada y sistema de techado para ver un rango estimado y pagos mensuales aproximados con Hearth.',
      propertyLabel: 'Tipo de Propiedad',
      residential: 'Residencial',
      commercial: 'Comercial / Industrial',
      sizeLabel: 'Área Aproximada del Techo',
      materialLabel: 'Sistema de Techo / Impermeabilización',
      complexityLabel: 'Inclinación y Acceso',
      standardPitch: 'Inclinación Estándar / 1 Nivel',
      steepPitch: 'Alta Inclinación / 2+ Niveles / Complejo',
      resultTitle: 'Rango Estimado del Proyecto',
      hearthLabel: 'Pago Mensual Est. con Hearth',
      hearthNote: 'Estimado ilustrativo a 120 meses. Consulte tasas reales con Hearth sin afectar su puntaje de crédito.',
      disclaimer:
        'Rango referencial de planificación. El precio final por escrito se entrega después de una inspección en sitio y mediciones exactas.',
      ctaBook: 'Solicitar Presupuesto Exacto',
      materials: {
        'three-tab': { label: 'Tejas 3-Tab', sub: 'Sistema residencial económico', low: 3.8, high: 5.0 },
        architectural: { label: 'Tejas Arquitectónicas', sub: 'Tejas dimensionales resistentes al viento', low: 4.8, high: 6.4 },
        luxury: { label: 'Tejas de Lujo / Sintéticas', sub: 'Perfil arquitectónico premium', low: 7.5, high: 10.5 },
        'app-flat': { label: 'Techo Plano APP (Soplete)', sub: 'Betún modificado + aislamiento cónico', low: 7.0, high: 10.0 },
        westcoat: { label: 'Impermeabilización Westcoat', sub: 'Recubrimiento protector de superficies', low: 6.2, high: 9.0 },
      },
    },
    financing: {
      eyebrow: 'Pagos Mensuales Flexibles',
      title: 'Financie Su Techo con Hearth',
      subtitle:
        'Proteja su casa o edificio comercial hoy y divida la inversión en pagos mensuales accesibles a través de Hearth.',
      points: [
        'Consulte opciones personalizadas de pago mensual sin afectar su puntaje de crédito',
        'Disponible para reemplazos residenciales, reparaciones de emergencia e impermeabilización',
        'Pagos mensuales fijos sin penalización por pago anticipado con prestamistas asociados',
      ],
      cta: 'Consultar Financiamiento Hearth',
      cardTag: 'Precalificación Sin Impacto al Crédito',
      cardTitle: 'Revise Tasas Sin Afectar Su Puntaje de Crédito',
      cardBody:
        'Durante su inspección gratuita o llamada telefónica, le enviamos un enlace directo de Hearth para comparar opciones mensuales en minutos.',
    },
    areas: {
      eyebrow: 'Radio de Servicio de 100 Millas',
      title: 'Desde Hockley hacia Todo Greater Houston',
      subtitle:
        'Nuestro equipo familiar atiende proyectos dentro de un radio de 100 millas desde Hockley, TX para techos residenciales, comerciales y emergencias las 24 horas.',
      hqBadge: 'Sede · Hockley, TX',
      radiusNote: '¿Necesita servicio fuera de estas ciudades? Si está a menos de 100 millas de Hockley, TX, llámenos.',
    },
    faq: {
      eyebrow: 'Preguntas Frecuentes',
      title: 'Respuestas Claras Antes de Subir al Techo',
      items: [
        {
          q: '¿Entregan reportes fotográficos en reparaciones e inspecciones?',
          a: 'Sí. Cada reparación de goteras de emergencia 24 horas, visita de mantenimiento e inspección incluye reportes fotográficos claros de antes y después.',
        },
        {
          q: '¿Qué tipos de techos residenciales y comerciales instalan?',
          a: 'En residencial instalamos tejas 3-tab, arquitectónicas y de lujo/sintéticas. En comercial e industrial instalamos techos planos de betún modificado APP aplicado con soplete con aislamiento cónico, además de impermeabilización Westcoat.',
        },
        {
          q: '¿Ayudan con reclamos de seguro por tormenta?',
          a: 'Sí. Inspeccionamos techos afectados por granizo o viento, documentamos el daño con reportes fotográficos detallados y asistimos durante el proceso de reclamo con el seguro.',
        },
        {
          q: '¿Revisar opciones de financiamiento Hearth afecta mi crédito?',
          a: 'No. Consultar sus tasas mensuales a través de Hearth no afecta su puntaje de crédito.',
        },
        {
          q: '¿Realizan cotizaciones para construcción nueva y hablan español?',
          a: 'Sí a ambas. Preparamos presupuestos de techado para obra nueva residencial, comercial e industrial, y todo nuestro equipo es bilingüe.',
        },
      ],
    },
    contact: {
      eyebrow: 'Inspección Gratuita en Sitio',
      title: 'Solicite Su Presupuesto por Escrito',
      subtitle:
        'Llámenos directamente para emergencias de goteras 24 horas o envíe los detalles de su proyecto. Respondemos en inglés o español.',
      phoneLabel: 'Teléfono 24 Horas',
      emailLabel: 'Correo Directo con Sergio',
      locationLabel: 'Base de Operaciones',
      locationValue: 'Hockley, TX (Radio de 100 Millas en Greater Houston)',
      form: {
        name: 'Nombre Completo',
        namePh: 'Su nombre',
        phone: 'Teléfono',
        phonePh: '(832) 555-0199',
        email: 'Correo Electrónico',
        emailPh: 'usted@ejemplo.com',
        city: 'Ciudad / Zona',
        service: 'Servicio Requerido',
        notes: 'Detalles del Proyecto',
        notesPh: 'Cuéntenos sobre su techo, gotera activa, edificio comercial o planos de construcción nueva...',
        submit: 'Solicitar Inspección Gratis',
        successTitle: 'Solicitud Recibida',
        successBody:
          '¡Gracias! Su solicitud está lista para Sergio y el equipo de Houston Roofing LLC. Para atención inmediata de goteras 24 horas, llame directamente al (832) 939-7217.',
        reset: 'Enviar Otra Solicitud',
      },
    },
    footer: {
      tagline:
        'Empresa familiar de techado residencial, comercial e industrial en Hockley, TX sirviendo a Greater Houston en un radio de 100 millas.',
      rights: 'Houston Roofing LLC. Todos los derechos reservados.',
    },
  },
};

export default function HoustonRoofingApp() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Services filter state
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  // Calculator state
  const [propertyType, setPropertyType] = useState<PropertyType>('residential');
  const [roofSqFt, setRoofSqFt] = useState<number>(2400);
  const [material, setMaterial] = useState<MaterialId>('architectural');
  const [complexity, setComplexity] = useState<ComplexityId>('standard');

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Contact form state
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Hockley',
    service: 'Re-Roofing & Replacement',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const t = COPY[lang];

  const handlePropertySwitch = (next: PropertyType) => {
    setPropertyType(next);
    if (next === 'commercial' && !['app-flat', 'westcoat'].includes(material)) {
      setMaterial('app-flat');
      if (roofSqFt < 3500) setRoofSqFt(4200);
    } else if (next === 'residential' && material === 'app-flat') {
      setMaterial('architectural');
      if (roofSqFt > 4000) setRoofSqFt(2400);
    }
  };

  const estimate = useMemo(() => {
    const rate = t.estimator.materials[material];
    const mult = complexity === 'steep' ? 1.18 : 1.0;
    const low = Math.round((roofSqFt * rate.low * mult) / 100) * 100;
    const high = Math.round((roofSqFt * rate.high * mult) / 100) * 100;
    const mid = (low + high) / 2;
    // Illustrative Hearth monthly estimate (120 mo @ ~8.9% APR factor ~0.0126)
    const monthly = Math.round(mid * 0.0126);
    return { low, high, monthly };
  }, [roofSqFt, material, complexity, t.estimator.materials]);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return t.services.items;
    return t.services.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, t.services.items]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const scrollToContactWithEstimate = () => {
    const matLabel = t.estimator.materials[material].label;
    setFormState((prev) => ({
      ...prev,
      service: matLabel,
      notes: `${propertyType === 'residential' ? 'Residential' : 'Commercial'} — ~${roofSqFt.toLocaleString()} sq ft (${matLabel}, ${complexity}). Est. range $${estimate.low.toLocaleString()}–$${estimate.high.toLocaleString()}.`,
    }));
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F6] text-[#141618] selection:bg-[#C4532D] selection:text-white">
        {/* Top Utility Bar */}
        <div className="bg-[#141618] text-[#FAF9F6] border-b border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 font-medium">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#C4532D]" />
              <span>{t.emergencyBar}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden text-white/70 sm:inline">{t.hablamos}</span>
              <a
                href="tel:+18329397217"
                className="font-mono font-semibold text-white transition-colors hover:text-[#E89B7E]"
              >
                (832) 939-7217
              </a>
            </div>
          </div>
        </div>

        {/* Sticky Navigation */}
        <header className="sticky top-0 z-40 border-b border-[#141618]/10 bg-[#FAF9F6]/95 md:backdrop-blur-md">
          <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Brand Mark */}
            <a href="#" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#141618] text-[#FAF9F6]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 11.5 12 4l9 7.5" />
                  <path d="M5.5 10v9.5h13V10" />
                  <path d="M9.5 19.5v-5h5v5" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="font-['Plus_Jakarta_Sans'] text-base font-extrabold tracking-tight text-[#141618]">
                  Houston Roofing LLC
                </div>
                <div className="text-[11px] font-medium text-[#525860]">{t.brandSub}</div>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-6 text-sm font-medium text-[#525860] lg:flex">
              <a href="#services" className="transition-colors hover:text-[#141618]">
                {t.nav.services}
              </a>
              <a href="#estimator" className="transition-colors hover:text-[#141618]">
                {t.nav.estimator}
              </a>
              <a href="#financing" className="transition-colors hover:text-[#141618]">
                {t.nav.financing}
              </a>
              <a href="#areas" className="transition-colors hover:text-[#141618]">
                {t.nav.areas}
              </a>
              <a href="#faq" className="transition-colors hover:text-[#141618]">
                {t.nav.faq}
              </a>
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5">
              {/* Bilingual EN/ES Tactile Toggle */}
              <div
                role="group"
                aria-label="Language switcher"
                className="relative inline-flex items-center rounded-full border border-[#141618]/12 bg-[#F2EFE9] p-0.5 text-xs font-semibold"
              >
                {(['en', 'es'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 uppercase transition-colors ${
                        active ? 'text-[#FAF9F6]' : 'text-[#525860] hover:text-[#141618]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lang-pill"
                          transition={SPRING_TACTILE}
                          className="absolute inset-0 -z-10 rounded-full bg-[#141618]"
                        />
                      )}
                      {code}
                    </button>
                  );
                })}
              </div>

              <motion.a
                href="#contact"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_TACTILE}
                className="hidden items-center gap-1.5 rounded-xl bg-[#C4532D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E3E1E] sm:inline-flex"
              >
                {t.nav.contact}
                <ArrowRight className="h-4 w-4" />
              </motion.a>

              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#141618]/12 bg-white text-[#141618] lg:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_CRAFT }}
                className="border-t border-[#141618]/10 bg-[#FAF9F6] px-4 py-4 lg:hidden"
              >
                <div className="flex flex-col gap-3 text-sm font-medium text-[#141618]">
                  <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.services}
                  </a>
                  <a href="#estimator" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.estimator}
                  </a>
                  <a href="#financing" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.financing}
                  </a>
                  <a href="#areas" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.areas}
                  </a>
                  <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.faq}
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#C4532D] px-4 py-3 font-semibold text-white"
                  >
                    {t.nav.contact}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-[#141618]/8 pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_CRAFT }}
              className="lg:col-span-6"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C4532D]/25 bg-[#F6E7E1] px-3.5 py-1.5 text-xs font-semibold text-[#9E3E1E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="font-['Plus_Jakarta_Sans'] text-4xl font-extrabold tracking-tight text-[#141618] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525860] sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <motion.a
                  href="#estimator"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C4532D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9E3E1E]"
                >
                  <Calculator className="h-4 w-4" />
                  {t.hero.ctaPrimary}
                </motion.a>

                <motion.a
                  href="tel:+18329397217"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={SPRING_TACTILE}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#141618]/18 bg-white px-6 py-3.5 text-sm font-semibold text-[#141618] transition-colors hover:border-[#141618]/35 hover:bg-[#F2EFE9]"
                >
                  <Phone className="h-4 w-4 text-[#C4532D]" />
                  {t.hero.ctaCall}
                </motion.a>
              </div>

              {/* Verified Business Facts Strip */}
              <div className="mt-10 grid grid-cols-2 gap-3 border-t border-[#141618]/10 pt-6 sm:grid-cols-4">
                {t.hero.highlights.map((item) => (
                  <div key={item.label}>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#525860]">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#141618]">{item.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Documentary Architecture Hero Photo */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_CRAFT }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[#141618]/10 bg-[#141618] shadow-xl">
                <img
                  src={PHOTOS.hero}
                  alt="Residential home with pitched shingled roof in Greater Houston"
                  className="aspect-[4/3] w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141618]/90 via-[#141618]/45 to-transparent p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-white">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#E89B7E]">
                        {t.hablamos}
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-white/95">{t.hero.photoCaption}</p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                      <Camera className="h-3.5 w-3.5 text-[#E89B7E]" />
                      <span>Photo Reports Included</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.58, ease: EASE_CRAFT }}
              className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div className="max-w-2xl">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#C4532D]">
                  {t.services.eyebrow}
                </div>
                <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight text-[#141618] sm:text-4xl">
                  {t.services.title}
                </h2>
                <p className="mt-3 text-base text-[#525860]">{t.services.subtitle}</p>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#141618]/10 bg-[#F2EFE9] p-1.5">
                {(['all', 'residential', 'commercial', 'repair'] as const).map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active ? 'text-white' : 'text-[#525860] hover:text-[#141618]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="service-filter-pill"
                          transition={SPRING_TACTILE}
                          className="absolute inset-0 rounded-xl bg-[#141618]"
                        />
                      )}
                      <span className="relative z-10">{t.services.filters[cat]}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service) => (
                  <motion.article
                    layout
                    key={service.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28, ease: EASE_CRAFT }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#141618]/10 bg-white transition-colors hover:border-[#C4532D]/40"
                  >
                    {service.photo ? (
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#141618]">
                        <img
                          src={service.photo}
                          alt={service.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center justify-between border-b border-[#141618]/8 bg-[#F2EFE9] px-6 py-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#141618] text-[#FAF9F6]">
                          {service.id === 'insurance-claims' ? (
                            <FileCheck2 className="h-5 w-5" />
                          ) : (
                            <Droplets className="h-5 w-5" />
                          )}
                        </div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525860]">
                          Houston Roofing LLC
                        </span>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-['Plus_Jakarta_Sans'] text-xl font-bold tracking-tight text-[#141618]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525860]">
                        {service.desc}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-2 border-t border-[#141618]/8 pt-4">
                        {service.specs.map((spec) => (
                          <li
                            key={spec}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#141618] ring-1 ring-[#141618]/8"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#C4532D]" />
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* INSTANT ROOF ESTIMATE CALCULATOR (NumberFlow) */}
        <section id="estimator" className="border-y border-[#141618]/10 bg-[#141618] py-16 text-[#FAF9F6] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.58, ease: EASE_CRAFT }}
              className="max-w-2xl"
            >
              <div className="text-xs font-semibold uppercase tracking-widest text-[#E89B7E]">
                {t.estimator.eyebrow}
              </div>
              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t.estimator.title}
              </h2>
              <p className="mt-3 text-base text-white/70">{t.estimator.subtitle}</p>
            </motion.div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              {/* Controls */}
              <div className="space-y-6 rounded-3xl border border-white/10 bg-[#1E2124] p-6 sm:p-8 lg:col-span-7">
                {/* Property Type */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-white/70">
                    {t.estimator.propertyLabel}
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    {(['residential', 'commercial'] as const).map((type) => {
                      const active = propertyType === type;
                      return (
                        <motion.button
                          key={type}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          transition={SPRING_TACTILE}
                          onClick={() => handlePropertySwitch(type)}
                          className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                            active
                              ? 'border-[#C4532D] bg-[#C4532D] text-white'
                              : 'border-white/12 bg-[#141618] text-white/80 hover:border-white/25'
                          }`}
                        >
                          {type === 'residential' ? (
                            <Home className="h-4 w-4" />
                          ) : (
                            <Building2 className="h-4 w-4" />
                          )}
                          {type === 'residential' ? t.estimator.residential : t.estimator.commercial}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Roof Size Slider */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="roof-size-slider"
                      className="text-xs font-semibold uppercase tracking-wider text-white/70"
                    >
                      {t.estimator.sizeLabel}
                    </label>
                    <div className="font-mono text-lg font-semibold text-white">
                      <NumberFlow value={roofSqFt} />{' '}
                      <span className="text-xs font-normal text-white/60">sq ft</span>
                    </div>
                  </div>
                  <input
                    id="roof-size-slider"
                    type="range"
                    min={1200}
                    max={8000}
                    step={100}
                    value={roofSqFt}
                    onChange={(e) => setRoofSqFt(Number(e.target.value))}
                    className="roof-slider mt-3"
                  />
                  <div className="mt-1.5 flex justify-between font-mono text-[11px] text-white/50">
                    <span>1,200 sq ft</span>
                    <span>4,500 sq ft</span>
                    <span>8,000 sq ft</span>
                  </div>
                </div>

                {/* Material System */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-white/70">
                    {t.estimator.materialLabel}
                  </label>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {(Object.keys(t.estimator.materials) as MaterialId[]).map((key) => {
                      const opt = t.estimator.materials[key];
                      const active = material === key;
                      return (
                        <motion.button
                          key={key}
                          type="button"
                          whileTap={{ scale: 0.985 }}
                          transition={SPRING_TACTILE}
                          onClick={() => setMaterial(key)}
                          className={`cursor-pointer rounded-xl border p-3.5 text-left transition-colors ${
                            active
                              ? 'border-[#C4532D] bg-[#C4532D]/15 text-white'
                              : 'border-white/10 bg-[#141618] text-white/80 hover:border-white/25'
                          }`}
                        >
                          <div className="text-sm font-semibold">{opt.label}</div>
                          <div className="mt-0.5 text-xs text-white/60">{opt.sub}</div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Complexity */}
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-white/70">
                    {t.estimator.complexityLabel}
                  </label>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {(['standard', 'steep'] as const).map((comp) => {
                      const active = complexity === comp;
                      return (
                        <motion.button
                          key={comp}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          transition={SPRING_TACTILE}
                          onClick={() => setComplexity(comp)}
                          className={`cursor-pointer rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors sm:text-sm ${
                            active
                              ? 'border-[#C4532D] bg-[#C4532D]/15 text-white'
                              : 'border-white/10 bg-[#141618] text-white/75 hover:border-white/25'
                          }`}
                        >
                          {comp === 'standard' ? t.estimator.standardPitch : t.estimator.steepPitch}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live Rolling Output Card */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#FAF9F6] p-6 text-[#141618] sm:p-8 lg:col-span-5">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F6E7E1] px-3 py-1 text-xs font-semibold text-[#9E3E1E]">
                    <Calculator className="h-3.5 w-3.5" />
                    <span>{t.estimator.materials[material].label}</span>
                  </div>

                  <div className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#525860]">
                    {t.estimator.resultTitle}
                  </div>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2 font-mono text-3xl font-bold tracking-tight text-[#141618] sm:text-4xl">
                    <NumberFlow
                      value={estimate.low}
                      format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                    />
                    <span className="text-[#525860]">–</span>
                    <NumberFlow
                      value={estimate.high}
                      format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                    />
                  </div>

                  {/* Hearth Monthly Estimate Box */}
                  <div className="mt-6 rounded-2xl border border-[#141618]/10 bg-[#F2EFE9] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                        {t.estimator.hearthLabel}
                      </span>
                      <CreditCard className="h-4 w-4 text-[#C4532D]" />
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-1 font-mono text-3xl font-bold text-[#C4532D]">
                      <NumberFlow
                        value={estimate.monthly}
                        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      />
                      <span className="font-sans text-sm font-semibold text-[#525860]">/mo</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#525860]">
                      {t.estimator.hearthNote}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_TACTILE}
                    onClick={scrollToContactWithEstimate}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C4532D] px-6 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9E3E1E]"
                  >
                    {t.estimator.ctaBook}
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>

                  <p className="text-[11px] leading-relaxed text-[#525860]">
                    {t.estimator.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HEARTH FINANCING SECTION */}
        <section id="financing" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 rounded-3xl border border-[#141618]/10 bg-[#F2EFE9] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-7">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#C4532D]">
                  {t.financing.eyebrow}
                </div>
                <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight text-[#141618] sm:text-4xl">
                  {t.financing.title}
                </h2>
                <p className="mt-3 text-base text-[#525860]">{t.financing.subtitle}</p>

                <ul className="mt-6 space-y-3">
                  {t.financing.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#141618]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C4532D]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <motion.a
                    href="#contact"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_TACTILE}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#141618] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2B2F34]"
                  >
                    {t.financing.cta}
                    <ArrowRight className="h-4 w-4" />
                  </motion.a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#141618]/10 bg-white p-6 shadow-sm sm:p-8">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F6E7E1] px-3 py-1 text-xs font-semibold text-[#9E3E1E]">
                    <CreditCard className="h-3.5 w-3.5" />
                    <span>{t.financing.cardTag}</span>
                  </div>
                  <h3 className="mt-4 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#141618]">
                    {t.financing.cardTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525860]">
                    {t.financing.cardBody}
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-[#141618]/8 pt-5 text-xs font-medium text-[#525860]">
                    <HardHat className="h-4 w-4 text-[#C4532D]" />
                    <span>Houston Roofing LLC · Hearth Partner Financing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE AREA SECTION */}
        <section id="areas" className="border-t border-[#141618]/8 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.58, ease: EASE_CRAFT }}
              className="max-w-2xl"
            >
              <div className="text-xs font-semibold uppercase tracking-widest text-[#C4532D]">
                {t.areas.eyebrow}
              </div>
              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight text-[#141618] sm:text-4xl">
                {t.areas.title}
              </h2>
              <p className="mt-3 text-base text-[#525860]">{t.areas.subtitle}</p>
            </motion.div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {SERVICE_CITIES.map((city) => {
                const isHq = city === 'Hockley';
                return (
                  <motion.span
                    key={city}
                    whileHover={{ y: -2 }}
                    transition={SPRING_TACTILE}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold ${
                      isHq
                        ? 'border-[#C4532D] bg-[#C4532D] text-white'
                        : 'border-[#141618]/12 bg-white text-[#141618]'
                    }`}
                  >
                    <MapPin className={`h-4 w-4 ${isHq ? 'text-white' : 'text-[#C4532D]'}`} />
                    {isHq ? t.areas.hqBadge : `${city}, TX`}
                  </motion.span>
                );
              })}
            </div>

            <p className="mt-5 text-sm text-[#525860]">{t.areas.radiusNote}</p>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="border-t border-[#141618]/8 bg-[#F2EFE9]/60 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#C4532D]">
                {t.faq.eyebrow}
              </div>
              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight text-[#141618] sm:text-4xl">
                {t.faq.title}
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {t.faq.items.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#141618]/10 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#141618]">
                        {item.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.24, ease: EASE_CRAFT }}
                        className="shrink-0 text-[#C4532D]"
                      >
                        <ChevronDown className="h-5 w-5" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: EASE_CRAFT }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#141618]/6 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#525860]">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="border-t border-[#141618]/8 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#C4532D]">
                {t.contact.eyebrow}
              </div>
              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight text-[#141618] sm:text-4xl">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-base text-[#525860]">{t.contact.subtitle}</p>

              <div className="mt-8 space-y-4">
                <a
                  href="tel:+18329397217"
                  className="flex items-center gap-4 rounded-2xl border border-[#141618]/10 bg-white p-4 transition-colors hover:border-[#C4532D]/50"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F6E7E1] text-[#C4532D]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                      {t.contact.phoneLabel}
                    </div>
                    <div className="font-mono text-base font-bold text-[#141618]">(832) 939-7217</div>
                  </div>
                </a>

                <a
                  href="mailto:sergio@houstonroofingllc.com"
                  className="flex items-center gap-4 rounded-2xl border border-[#141618]/10 bg-white p-4 transition-colors hover:border-[#C4532D]/50"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F6E7E1] text-[#C4532D]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                      {t.contact.emailLabel}
                    </div>
                    <div className="text-sm font-bold text-[#141618] sm:text-base">
                      sergio@houstonroofingllc.com
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-[#141618]/10 bg-white p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2EFE9] text-[#141618]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                      {t.contact.locationLabel}
                    </div>
                    <div className="text-sm font-semibold text-[#141618]">
                      {t.contact.locationValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#C4532D]/20 bg-[#F6E7E1]/60 p-4 text-xs font-medium text-[#9E3E1E]">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    {t.emergencyBar} · {t.hablamos}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#141618]/10 bg-white p-6 shadow-sm sm:p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28, ease: EASE_CRAFT }}
                      className="py-10 text-center"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6E7E1] text-[#C4532D]">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <h3 className="mt-4 font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#141618]">
                        {t.contact.form.successTitle}
                      </h3>
                      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#525860]">
                        {t.contact.form.successBody}
                      </p>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING_TACTILE}
                        onClick={() => setSubmitted(false)}
                        className="mt-6 cursor-pointer rounded-xl border border-[#141618]/15 px-5 py-2.5 text-sm font-semibold text-[#141618] hover:bg-[#F2EFE9]"
                      >
                        {t.contact.form.reset}
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleFormSubmit}
                      className="space-y-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                            {t.contact.form.name} *
                          </label>
                          <input
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            placeholder={t.contact.form.namePh}
                            className="mt-1.5 w-full rounded-xl border border-[#141618]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#141618] outline-none transition-colors focus:border-[#C4532D]"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                            {t.contact.form.phone} *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            placeholder={t.contact.form.phonePh}
                            className="mt-1.5 w-full rounded-xl border border-[#141618]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#141618] outline-none transition-colors focus:border-[#C4532D]"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                            {t.contact.form.email}
                          </label>
                          <input
                            type="email"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            placeholder={t.contact.form.emailPh}
                            className="mt-1.5 w-full rounded-xl border border-[#141618]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#141618] outline-none transition-colors focus:border-[#C4532D]"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                            {t.contact.form.city}
                          </label>
                          <select
                            value={formState.city}
                            onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                            className="mt-1.5 w-full rounded-xl border border-[#141618]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#141618] outline-none transition-colors focus:border-[#C4532D]"
                          >
                            {SERVICE_CITIES.map((c) => (
                              <option key={c} value={c}>
                                {c}, TX
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                          {t.contact.form.service}
                        </label>
                        <input
                          type="text"
                          value={formState.service}
                          onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#141618]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#141618] outline-none transition-colors focus:border-[#C4532D]"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-[#525860]">
                          {t.contact.form.notes}
                        </label>
                        <textarea
                          rows={4}
                          value={formState.notes}
                          onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                          placeholder={t.contact.form.notesPh}
                          className="mt-1.5 w-full rounded-xl border border-[#141618]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#141618] outline-none transition-colors focus:border-[#C4532D]"
                        />
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING_TACTILE}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C4532D] px-6 py-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9E3E1E]"
                      >
                        {t.contact.form.submit}
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 bg-[#141618] py-12 text-[#FAF9F6]">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div className="max-w-md">
              <div className="font-['Plus_Jakarta_Sans'] text-lg font-extrabold tracking-tight">
                Houston Roofing LLC
              </div>
              <p className="mt-2 text-sm text-white/65">{t.footer.tagline}</p>
            </div>

            <div className="flex flex-col gap-2 text-sm text-white/80 md:items-end">
              <div className="flex items-center gap-2 font-mono font-semibold text-white">
                <Clock className="h-4 w-4 text-[#E89B7E]" />
                <a href="tel:+18329397217" className="hover:text-[#E89B7E]">
                  (832) 939-7217
                </a>
              </div>
              <a href="mailto:sergio@houstonroofingllc.com" className="hover:text-white">
                sergio@houstonroofingllc.com
              </a>
              <div className="text-xs text-white/50">
                © {new Date().getFullYear()} {t.footer.rights}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
