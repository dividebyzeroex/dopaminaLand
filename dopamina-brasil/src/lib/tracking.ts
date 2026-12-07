'use client';

import { isAutomatedUserAgent } from './automated-traffic';

// Navegador controlado por automação (Playwright, Puppeteer) não é uma pessoa.
function isAutomatedBrowser() {
  if (typeof navigator === 'undefined') return false;
  return navigator.webdriver === true || isAutomatedUserAgent(navigator.userAgent);
}

// Function to generate a random UUID v4
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/** true quando o site foi aberto pelo ícone do app instalado (tela inicial), em qualquer sistema. */
export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

export function getSessionId() {
  if (typeof window === 'undefined') return null;
  let sessionId = localStorage.getItem('dopamina_session_id');
  if (!sessionId) {
    sessionId = generateUUID();
    localStorage.setItem('dopamina_session_id', sessionId);
  }
  return sessionId;
}

export async function initSession(forceUpdate: boolean = false) {
  if (typeof window === 'undefined') return;
  if (isAutomatedBrowser()) return;
  const sessionId = getSessionId();
  const initialized = sessionStorage.getItem('dopamina_session_initialized');
  
  // Only track session once per browser session (unless forced)
  if (initialized && !forceUpdate) return;

  const urlParams = new URLSearchParams(window.location.search);
  const utm_source = urlParams.get('utm_source') || '';
  const utm_medium = urlParams.get('utm_medium') || '';
  const utm_campaign = urlParams.get('utm_campaign') || '';
  const referrer = document.referrer || '';

  // Extrair metadados nativos de Hardware e Conexão (se suportados pelo browser)
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { effectiveType?: string; saveData?: boolean }; mozConnection?: { effectiveType?: string; saveData?: boolean }; webkitConnection?: { effectiveType?: string; saveData?: boolean } };
  const connection = nav.connection || nav.mozConnection || nav.webkitConnection;
  
  const deviceInfo = {
    userAgent: navigator.userAgent,
    language: navigator.language,
    screen: `${window.screen.width}x${window.screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    deviceMemory: nav.deviceMemory || null, // RAM estimate in GB
    hardwareConcurrency: nav.hardwareConcurrency || null, // CPU cores
    connectionType: connection ? connection.effectiveType : null, // 4g, 3g, etc
    dataSaver: connection ? connection.saveData : false, // true if user is on restricted data
    prefersDarkMode: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches,
    utm_source,
    utm_medium,
    utm_campaign,
    referrer
  };

  try {
    const response = await fetch('/api/track-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        session_id: sessionId, 
        device_info: deviceInfo
      }),
      keepalive: true
    });
    if (response.ok) sessionStorage.setItem('dopamina_session_initialized', 'true');
  } catch (error) {
    console.error('Failed to init tracking session', error);
  }
}

export async function trackEvent(
  eventType: 'view_item' | 'add_to_cart' | 'dwell_time_exceeded' | 'fake_checkout' | 'scroll_depth' | 'page_leave' | 'rage_click' | 'share_product' | 'search' | 'cart_abandoned' | 'checkout_basket' | 'dead_click' | 'cursor_frustration' | 'js_error' | 'element_visible' | 'heatmap_click' | 'heatmap_move' | 'web_vitals' | 'tracking_update' | 'digital_dna_scan' | 'narrator_interaction' | 'neuro_xray_toggle' | 'resistance_training_start' | 'resistance_training_fail' | 'resistance_training_complete' | 'wrapped_generated' | 'wrapped_shared' | 'bookmarklet_installed' | 'dark_pattern_audit' | 'super_search'
    // Funil de pesquisa de preços (lido pelo dopamina-insights)
    | 'page_view' | 'search_results' | 'search_blocked' | 'product_view' | 'offer_click' | 'outbound_click'
    // App instalado (PWA): instalação confirmada pelo navegador (Android/computador; o iPhone não avisa)
    | 'app_installed',
  productName?: string,
  priceDisplayed?: number,
  metadata?: Record<string, unknown>
) {
  if (typeof window === 'undefined') return;
  if (isAutomatedBrowser()) return;
  const sessionId = getSessionId();
  if (!sessionId) return;

  try {
    await fetch('/api/track-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session_id: sessionId,
        event_type: eventType,
        product_id: productName,
        price_displayed: priceDisplayed,
        // O caminho atual acompanha todo evento para o painel saber onde ele aconteceu.
        metadata: { path: window.location.pathname, ...(metadata || {}) }
      }),
      keepalive: true
    });
  } catch (error) {
    console.error(`Failed to track event ${eventType}`, error);
  }
}
