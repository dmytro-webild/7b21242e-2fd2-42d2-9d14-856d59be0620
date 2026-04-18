"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, Clock, Facebook, Instagram, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Accueil",
          id: "hero",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "À propos",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Chawarma Palace"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Chawarma Palace"
      description="Le goût authentique du chawarma à Taroudant. Fraîcheur et tradition dans chaque bouchée."
      tag="Note : 4,2/5 (51 avis)"
      buttons={[
        {
          text: "Commander maintenant",
          href: "#contact",
        },
        {
          text: "Voir le menu",
          href: "#menu",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-corn-dogs-sauce_23-2149455105.jpg?_wi=1",
          imageAlt: "Chawarma savoureux",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fried-chicken-breast-with-vegetables-table_140725-9654.jpg?_wi=1",
          imageAlt: "Menu 1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fried-doner-lavash-with-french-fries_140725-4671.jpg?_wi=1",
          imageAlt: "Menu 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-chicken-roll-fried-chicken-fillet-with-tomato-cucumber-lettuce-pita_141793-4846.jpg",
          imageAlt: "Menu 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/healthy-salad-delicious-meat_23-2147717002.jpg",
          imageAlt: "Menu 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-burritos-with-fried-chicken_23-2148254397.jpg",
          imageAlt: "Menu 5",
        },
      ]}
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Chicka Chawarma Poulet",
          price: "25 MAD",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-chicken-doner-wrapped-lavash-lettuce-wooden-table_140725-11887.jpg",
        },
        {
          id: "p2",
          name: "Plat Chawarma",
          price: "45 MAD",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-chicken-with-frech-fries-vegetables_140725-9658.jpg",
        },
        {
          id: "p3",
          name: "Plat 3ish Chawarma",
          price: "35 MAD",
          imageSrc: "http://img.b2bpic.net/free-photo/buritto-with-meat-table_140725-4493.jpg",
        },
        {
          id: "p4",
          name: "Menu Duo Poulet",
          price: "50 MAD",
          imageSrc: "http://img.b2bpic.net/free-photo/roasted-chicken-legs-chicken-wings-red-plate-with-tomatoes-lemon-slice-blue-table_23-2148029706.jpg",
        },
        {
          id: "p5",
          name: "Sandwich Poulet",
          price: "20 MAD",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-arrangement-with-delicious-mexican-food_23-2148329074.jpg",
        },
        {
          id: "p6",
          name: "Bowl Chawarma",
          price: "40 MAD",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-chicken-breast-meat-salad_74190-6129.jpg",
        },
      ]}
      title="Notre Menu"
      description="Découvrez nos spécialités préparées avec des produits frais."
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="À Propos de nous"
      metrics={[
        {
          icon: Award,
          label: "Qualité",
          value: "Produits Frais",
        },
        {
          icon: Clock,
          label: "Service",
          value: "Rapide",
        },
        {
          icon: Utensils,
          label: "Cuisine",
          value: "Authentique",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Repas sur place",
          description: "Dans un cadre chaleureux et convivial.",
          buttonIcon: "Store",
          imageSrc: "http://img.b2bpic.net/free-photo/chat-messages-right-side-white-background_187299-40138.jpg",
          imageAlt: "tripadvisor icon brand",
        },
        {
          title: "Drive rapide",
          description: "Commandez et récupérez votre repas.",
          buttonIcon: "Car",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-corn-dogs-sauce_23-2149455105.jpg?_wi=2",
          imageAlt: "tripadvisor icon brand",
        },
        {
          title: "Livraison sans contact",
          description: "Livraison sécurisée jusqu'à chez vous.",
          buttonIcon: "Bike",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-chicken-breast-with-vegetables-table_140725-9654.jpg?_wi=2",
          imageAlt: "tripadvisor icon brand",
        },
        {
          title: "Commande en ligne",
          description: "Simple et rapide via notre site.",
          buttonIcon: "Smartphone",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-doner-lavash-with-french-fries_140725-4671.jpg?_wi=2",
          imageAlt: "tripadvisor icon brand",
        },
      ]}
      title="Nos Services"
      description="Profitez de notre cuisine où que vous soyez."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Amine L.",
          role: "Client Fidèle",
          testimonial: "Excellent, très bon goût, je recommande vivement.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-women-holding-paper-wrapped-sandwich_23-2151311158.jpg",
        },
        {
          id: "t2",
          name: "Fatima Z.",
          role: "Habituée",
          testimonial: "Service rapide et personnel très accueillant.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-friends-chatting-table_23-2149213369.jpg",
        },
        {
          id: "t3",
          name: "Youssef K.",
          role: "Nouveau Client",
          testimonial: "Le meilleur chawarma de Taroudant, rien à dire !",
          imageSrc: "http://img.b2bpic.net/free-photo/17-lifestyle-people-ordering-sushi-home_52683-100631.jpg",
        },
        {
          id: "t4",
          name: "Khadija M.",
          role: "Cliente",
          testimonial: "Cuisine propre et savoureuse, service au top.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-having-lunch-cafe-eating-salad_1303-26569.jpg",
        },
        {
          id: "t5",
          name: "Omar B.",
          role: "Client",
          testimonial: "Rien de tel qu'un bon repas ici, service rapide.",
          imageSrc: "http://img.b2bpic.net/free-photo/three-stylish-young-people-having-fun-lunch-cafe-talking-each-other-laughing-jokes_273609-9011.jpg",
        },
      ]}
      title="Ce que nos clients disent"
      description="Des retours qui nous motivent au quotidien."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "TripAdvisor",
        "Google Maps",
        "Facebook",
        "Instagram",
        "Yelp",
        "Livraison Express",
        "WhatsApp",
      ]}
      title="Ils nous font confiance"
      description="Retrouvez-nous également sur ces plateformes."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Quels sont vos horaires ?",
          content: "Nous sommes ouverts tous les jours jusqu'à 23h.",
        },
        {
          id: "f2",
          title: "Proposez-vous la livraison ?",
          content: "Oui, nous proposons la livraison sans contact à Taroudant.",
        },
        {
          id: "f3",
          title: "Puis-je manger sur place ?",
          content: "Absolument, notre restaurant vous accueille dans une ambiance chaleureuse.",
        },
      ]}
      title="Questions Fréquentes"
      description="Toutes les infos sur Chawarma Palace."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Contactez-nous"
      description="Boulevard Mokhtar Soussi, Taroudant, BLALIAA 83000. Appelez-nous au 07 10 02 68 00."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Nom complet",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Numéro de téléphone",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Votre message ou commande",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-delicious-thanksgiving-meal_23-2148629541.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Chawarma Palace"
      copyrightText="© 2024 Chawarma Palace, Taroudant"
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
