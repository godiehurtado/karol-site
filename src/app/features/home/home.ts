import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionTitle } from '../../shared/section-title';
import { ServiceCard } from '../../shared/service-card';
import { RevealDirective } from '../../shared/reveal.directive';
import { SeoService } from '../../core/seo.service';
import { NgOptimizedImage } from '@angular/common';

@Component({
  standalone: true,
  imports: [RouterLink, SectionTitle, ServiceCard, RevealDirective, NgOptimizedImage],
  template: `
    <!-- =============== HERO =============== -->
    <section class="hero section" style="padding-top:110px" reveal="up">
      <video
        class="bg-video"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        poster="/media/hero-poster.jpg"
      >
        <source src="/media/hero-1080.webm" type="video/webm" />
        <source src="/media/hero-1080.mp4" type="video/mp4" />
      </video>

      <div class="hero-overlay"></div>

      <div class="container hero-grid">
        <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:40px;align-items:center">
          <!-- Texto -->
          <div reveal="left" [revealDelay]="80">
            <h1 style="font-size:48px;line-height:1.1">
              Marketing empresarial con foco en resultados.
            </h1>
            <p style="font-size:18px;color:var(--muted);margin:0 0 22px">
              Estrategia, contenido y canales alineados al crecimiento B2B.
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <a class="btn" routerLink="/contacto">Agendar consultoría</a>
              <a class="btn outline" routerLink="/casos">Ver casos</a>
            </div>
          </div>

          <!-- Panel de perfil integrado -->
          <div class="hero-media" reveal="right" [revealDelay]="160">
            <div class="profile-panel">
              <div class="panel-content">
                <h3>Karol Téllez</h3>
                <p class="subtitle">Especialista en Marketing Empresarial</p>
                <ul class="badges">
                  <li>🧭 Estrategia B2B</li>
                  <li>📝 Contenido</li>
                  <li>📈 Growth & Paid</li>
                </ul>
              </div>

              <!-- retrato integrado -->
              <img
                ngSrc="/media/karol-portrait-1200x1800.jpg"
                width="600"
                height="900"
                alt="Karol Téllez"
                class="portrait"
                priority
              />
            </div>

            <!-- micro-confianza -->
            <div class="trust">
              <span class="chip">Consultorías 1:1</span>
              <span class="chip">Planes trimestrales</span>
              <span class="chip">Workshops</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =============== FRANJA DE CONFIANZA =============== -->
    <section class="strip" reveal="up">
      <div class="container">
        <ul class="stats">
          <li><strong>+15</strong><span>Años de experiencia</span></li>
          <li><strong>+10</strong><span>Proyectos</span></li>
          <li><strong>B2B</strong><span>Estrategia & Growth</span></li>
          <li><strong>COLOMBIA/USA</strong><span>Mercados</span></li>
        </ul>
      </div>
    </section>

    <!-- =============== SERVICIOS =============== -->
    <section class="section" reveal="up">
      <div class="container">
        <app-section-title
          title="Servicios"
          subtitle="Paquetes adaptados a objetivos de negocio"
        ></app-section-title>

        <div class="grid">
          <div reveal="left" [revealDelay]="0">
            <app-service-card
              icon="strategy"
              title="Brand & Strategy"
              desc="Propuesta de valor, ICP, narrativa y plan trimestral."
            ></app-service-card>
          </div>
          <div reveal="left" [revealDelay]="80">
            <app-service-card
              icon="website"
              title="Website & Conversion"
              desc="Sitios con foco en conversión: SEO técnico, UX y analítica."
            ></app-service-card>
          </div>
          <div reveal="left" [revealDelay]="160">
            <app-service-card
              icon="content"
              title="Content & Social"
              desc="Calendario editorial, ghostwriting, LinkedIn & blog."
            ></app-service-card>
          </div>
          <div reveal="left" [revealDelay]="240">
            <app-service-card
              icon="ads"
              title="Paid Media"
              desc="Campañas de performance con reporting claro y ROI."
            ></app-service-card>
          </div>
        </div>
      </div>
    </section>

    <!-- =============== CASOS (teaser) =============== -->
    <section class="section cases-section" reveal="up">
      <div class="container">
        <h2>Casos de éxito</h2>
        <div class="cases-grid">
          @for (c of cases; track c.slug; let i = $index) {
          <article class="case-card">
            <h3>{{ c.title }}</h3>
            <p class="muted">{{ c.subtitle }}</p>
            <ul class="bullets">
              @for (b of c.points; track $index) {
              <li>{{ b }}</li>
              } @empty {
              <li class="muted">Sin puntos</li>
              }
            </ul>
            <div class="result">{{ c.result }}</div>
            <a class="btn subtle" [routerLink]="['/casos', c.slug]">Ver caso</a>
          </article>
          } @empty {
          <p class="muted">Pronto publicaremos casos.</p>
          }
        </div>
      </div>
    </section>

    <!-- =============== PROCESO =============== -->
    <section class="section" reveal="up">
      <div class="container">
        <h2>Cómo trabajo</h2>
        <ol class="steps">
          <li>
            <h4>Descubrimiento</h4>
            <p>Diagnóstico de negocio, ICP y funnel.</p>
          </li>
          <li>
            <h4>Plan</h4>
            <p>Objetivos, canales, calendario y métricas.</p>
          </li>
          <li>
            <h4>Ejecución</h4>
            <p>Contenido, campañas y optimizaciones semanales.</p>
          </li>
          <li>
            <h4>Resultados</h4>
            <p>Reporte claro y decisiones por datos.</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- =============== CTA FINAL =============== -->
    <section class="section" style="background:var(--accent)" reveal="zoom">
      <div class="container" style="text-align:center">
        <h3 style="margin:0 0 8px">Solicita una auditoría gratuita</h3>
        <p style="margin:0 0 18px;color:var(--muted)">
          Te entrego 3 recomendaciones prácticas en 48h.
        </p>
        <a class="btn" routerLink="/contacto">Quiero mi auditoría</a>
      </div>
    </section>
  `,
})
export class Home {
  cases = [
    {
      slug: 'saas-b2b',
      title: 'SaaS B2B',
      subtitle: 'Generación de demanda',
      points: [
        'Auditoría de funnel y propuesta de valor',
        'Secuencia de contenido + campañas LinkedIn/Meta',
      ],
      result: '↑ +32% MQLs en 90 días',
    },
    {
      slug: 'ecommerce',
      title: 'E-commerce',
      subtitle: 'Conversión y retención',
      points: ['UX rápida + email flows', 'Paid Media con foco en ROAS'],
      result: '↑ +2.1 pts en tasa de conversión',
    },
    {
      slug: 'servicios-ti',
      title: 'Servicios TI',
      subtitle: 'Ventas consultivas',
      points: ['ABM ligero por cuentas objetivo', 'Playbook de reuniones y follow-ups'],
      result: '↑ +28% reuniones calificadas',
    },
  ];

  constructor(seo: SeoService) {
    seo.set({
      title: 'Karol Téllez – Marketing Empresarial',
      description: 'Estrategia, contenido y canales enfocados en resultados B2B.',
    });
  }
}
