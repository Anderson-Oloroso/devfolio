import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { TRANSLATIONS } from '../i18n/translations';
import { PROFILE_DATA } from '../data/profile';
import { PROJECTS_DATA } from '../data/projects';
import { EXPERIENCE_DATA, EDUCATION_DATA } from '../data/career';
import { HOBBIES_DATA } from '../data/hobbies';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return flattenKeys(value as Record<string, unknown>, path);
    }
    return [path];
  });
}

function getValueByPath(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object') {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

describe('DevFolio Veracity, Asset Integrity & Bilingual Parity Suite', () => {
  it('enforces 100% recursive translation key parity between Spanish and English with zero empty strings', () => {
    const esKeys = flattenKeys(TRANSLATIONS.es as unknown as Record<string, unknown>).sort();
    const enKeys = flattenKeys(TRANSLATIONS.en as unknown as Record<string, unknown>).sort();

    expect(esKeys).toEqual(enKeys);

    for (const key of esKeys) {
      const esVal = getValueByPath(TRANSLATIONS.es as unknown as Record<string, unknown>, key);
      const enVal = getValueByPath(TRANSLATIONS.en as unknown as Record<string, unknown>, key);
      expect(typeof esVal).toBe('string');
      expect(typeof enVal).toBe('string');
      expect((esVal as string).trim().length).toBeGreaterThan(0);
      expect((enVal as string).trim().length).toBeGreaterThan(0);
    }
  });

  it('verifies every migrated personal asset, CV PDF, and bespoke SVG brand file exists on disk', () => {
    const root = process.cwd();
    const requiredFiles = [
      'public/favicon.svg',
      'public/brand/logo-mark.svg',
      'public/brand/logo-lockup.svg',
      'public/assets/profile/hnk.jpeg',
      'public/assets/cv/CV_Personalizado_Henrik_Anderson_Oloroso.pdf',
      ...HOBBIES_DATA.map((h) => `public/${h.imageUrl.replace(/^\.\//, '')}`),
    ];

    for (const relPath of requiredFiles) {
      expect(existsSync(resolve(root, relPath)), `Missing asset: ${relPath}`).toBe(true);
    }
  });

  it('verifies strict biographical and GitHub repository truth against CV and Anderson-Oloroso sources', () => {
    expect(PROFILE_DATA.fullName).toBe('Henrik Anderson Oloroso García');
    expect(PROFILE_DATA.handle).toBe('Anderson-Oloroso');
    expect(PROFILE_DATA.contact.email).toBe('o.and871@gmail.com');
    expect(PROFILE_DATA.languages.englishLevel).toBe('C1');
    expect(PROFILE_DATA.githubBaseline.totalPublicRepos).toBe(58);
    expect(PROFILE_DATA.githubBaseline.ownPublicRepos).toBe(44);

    expect(EXPERIENCE_DATA).toHaveLength(2);
    expect(EDUCATION_DATA).toHaveLength(2);
    expect(HOBBIES_DATA).toHaveLength(8);
    expect(PROJECTS_DATA).toHaveLength(14);

    for (const project of PROJECTS_DATA) {
      expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/Anderson-Oloroso\/[A-Za-z0-9._-]+$/);
      expect(project.title.es.trim().length).toBeGreaterThan(4);
      expect(project.title.en.trim().length).toBeGreaterThan(4);
      expect(project.technologies.length).toBeGreaterThan(0);
    }
  });

  it('renders semantic single h1, SVG brand identity, and translates 100% of sections between ES and EN in real time', async () => {
    window.localStorage.setItem('devfolio_lang', 'es');
    render(<App />);

    const headingsH1 = screen.getAllByRole('heading', { level: 1 });
    expect(headingsH1).toHaveLength(1);
    expect(headingsH1[0]).toHaveTextContent('Henrik Anderson Oloroso García');

    // Spanish initial state checks
    expect(document.documentElement.lang).toBe('es');
    expect(
      screen.getByText('Proyectos Relevantes y Sincronización con GitHub'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Disciplina, Estrategia y Vida Fuera del Código'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('hero-full-about')).toHaveTextContent(
      PROFILE_DATA.about.es,
    );
    expect(screen.getByTestId('scroll-workstation-rig')).toBeInTheDocument();
    expect(
      screen.getByText('ESTACIÓN 3D NEO · MOTOR AL SCROLL'),
    ).toBeInTheDocument();

    // Switch to English in real time
    const enBtn = screen.getByTestId('lang-btn-en');
    fireEvent.click(enBtn);

    expect(document.documentElement.lang).toBe('en');
    expect(
      screen.getByText('Flagship Projects & Live GitHub Synchronization'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Discipline, Strategy & Life Outside Code'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Let’s Engineer Reliable, Verifiable Software'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('hero-full-about')).toHaveTextContent(
      PROFILE_DATA.about.en,
    );
    expect(
      screen.getByText('3D NEO COMMAND RIG · SCROLL ENGINE'),
    ).toBeInTheDocument();

    // Switch back to Spanish in real time
    const esBtn = screen.getByTestId('lang-btn-es');
    fireEvent.click(esBtn);
    expect(document.documentElement.lang).toBe('es');
    expect(
      screen.getByText('Construyamos Software Sólido y Verificable'),
    ).toBeInTheDocument();

    // Toggle Dark <-> Light theme
    const themeBtn = screen.getByTestId('theme-toggle');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains('light')).toBe(true);

    // Verify interactive Architecture Inspector Modal opens and translates
    const inspectButtons = screen.getAllByText('Inspeccionar Arquitectura');
    expect(inspectButtons.length).toBeGreaterThanOrEqual(14);
    fireEvent.click(inspectButtons[0]);
    expect(screen.getByText('Arquitectura Interna del Sistema')).toBeInTheDocument();

    // Switch language while modal is open and verify instant translation inside dialog
    fireEvent.click(enBtn);
    expect(screen.getByText('Internal System Architecture')).toBeInTheDocument();

    // Enforce zero presence of removed CV endorsements or MINDEF entry
    const fullText = document.body.textContent ?? '';
    expect(fullText).not.toMatch(/Ministerio de la Defensa/i);
    expect(fullText).not.toMatch(/Rodrigo Ram[ií]rez/i);
    expect(fullText).not.toMatch(/Francisco Antonio Boc/i);
    expect(fullText).not.toMatch(/Brandon Estiben Ix[eé]n/i);

    // Verify v1.2 unified project Explode All / Assemble All toggle in EN & ES
    const explodeAllBtn = screen.getByText('Explode All (14)');
    fireEvent.click(explodeAllBtn);
    expect(screen.getByText('Assemble All (14)')).toBeInTheDocument();
    // Verify v1.7 Direct Contact Form replaces static "contactar a" email blocks and enforces validation
    expect(screen.queryByText('Direct Personal Email')).not.toBeInTheDocument();
    expect(screen.queryByText('Correo Personal Directo')).not.toBeInTheDocument();

    const contactForm = screen.getByTestId('direct-contact-form');
    expect(contactForm).toBeInTheDocument();

    const emailInput = screen.getByLabelText(/^Your email address/i);
    const subjectInput = screen.getByLabelText(/^Subject/i);
    const messageInput = screen.getByLabelText(/^Message \*/i);
    const submitBtn = screen.getByTestId('contact-submit-button');

    const fetchSpy = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true, code: 'sent' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchSpy);

    // 1. Test empty fields trigger validation without network dispatch
    fireEvent.click(submitBtn);
    expect(screen.getByTestId('contact-form-error')).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();

    // 2. Test invalid email submission blocks fetch on client
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.change(subjectInput, { target: { value: 'Architecture Inquiry' } });
    fireEvent.change(messageInput, {
      target: { value: 'Valid message length describing our backend architecture need.' },
    });
    fireEvent.click(submitBtn);
    expect(screen.getByTestId('contact-form-error')).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();

    // 2. Test valid form submission sends POST to /api/contact and renders confirmation
    fireEvent.change(emailInput, { target: { value: 'recruiter@enterprise.dev' } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId('contact-form-success')).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({ method: 'POST' }),
    );
    vi.unstubAllGlobals();
  }, 15000);
});
