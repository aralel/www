// Detect language
const isGerman = document.documentElement.lang === 'de';
const releaseVersionMeta = document.querySelector('meta[name="release-version"]');
const releaseVersion = releaseVersionMeta ? releaseVersionMeta.content : 'dev';

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('nav ul');

if (mobileMenuToggle && navMenu) {
    const closeNavMenu = () => {
        mobileMenuToggle.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('active');
    };

    mobileMenuToggle.setAttribute('aria-expanded', 'false');

    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = mobileMenuToggle.classList.toggle('active');
        mobileMenuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        navMenu.classList.toggle('active', isOpen);
    });

    document.querySelectorAll('nav ul li a').forEach((link) => {
        link.addEventListener('click', () => {
            closeNavMenu();
        });
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('nav') && navMenu.classList.contains('active')) {
            closeNavMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 820 && navMenu.classList.contains('active')) {
            closeNavMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            closeNavMenu();
            mobileMenuToggle.focus();
        }
    });
}

// First-visit language choice on phones (_includes/language_prompt.html). The choice is
// kept in localStorage so the sheet shows once; the DE/EN switches record it as well.
// cookie-consent.js waits for 'aralel:language-chosen' while the sheet is open.
const LANGUAGE_CHOICE_KEY = 'aralel_language';
const languagePrompt = document.getElementById('language-prompt');

function readStoredLanguage() {
    try {
        return localStorage.getItem(LANGUAGE_CHOICE_KEY);
    } catch (error) {
        return null;
    }
}

function storeLanguage(languageCode) {
    try {
        localStorage.setItem(LANGUAGE_CHOICE_KEY, languageCode);
    } catch (error) {
        // Storage blocked (private mode): the sheet may simply ask again next time.
    }
}

document.querySelectorAll('[data-language-choice]').forEach((languageLink) => {
    languageLink.addEventListener('click', () => storeLanguage(languageLink.dataset.languageChoice));
});

if (languagePrompt && typeof languagePrompt.showModal === 'function' && !readStoredLanguage()
    && window.matchMedia('(max-width: 820px)').matches) {
    const pageLocale = languagePrompt.dataset.pageLocale;
    const browserLanguages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    const suggestedLocale = browserLanguages
        .map((languageTag) => languageTag.slice(0, 2).toLowerCase())
        .find((languageCode) => languageCode === 'de' || languageCode === 'en') || pageLocale;
    const suggestedOption = languagePrompt.querySelector(`.language-option[value="${suggestedLocale}"]`);
    if (suggestedOption) {
        suggestedOption.classList.add('is-suggested');
        suggestedOption.parentElement.prepend(suggestedOption);
        suggestedOption.autofocus = true;
    }

    languagePrompt.addEventListener('close', () => {
        window.aralelLanguagePromptOpen = false;
        // Esc, the back gesture or a tap outside keep the language of the page.
        const chosenLocale = languagePrompt.returnValue || pageLocale;
        storeLanguage(chosenLocale);
        window.dispatchEvent(new CustomEvent('aralel:language-chosen', { detail: chosenLocale }));
        if (chosenLocale !== pageLocale) {
            const chosenOption = languagePrompt.querySelector(`.language-option[value="${chosenLocale}"]`);
            window.location.href = chosenOption.dataset.href;
        }
    });

    window.aralelLanguagePromptOpen = true;
    languagePrompt.showModal();
}

// Smooth scrolling for in-page navigation links only
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (event) {
        const targetSelector = this.getAttribute('href');
        if (targetSelector.length < 2) {
            return;
        }

        const target = document.querySelector(targetSelector);
        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Put the visitor's own store first: App Store on iPhone/iPad, Google Play on Android.
// (iPadOS reports itself as a Mac; touch support tells them apart.)
const userAgent = navigator.userAgent;
const isAppleMobileDevice = /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && navigator.maxTouchPoints > 1);
const isAndroidDevice = /Android/.test(userAgent);
const preferredStoreSelector = isAppleMobileDevice ? '.store-link--apple, .store-link--testflight' : (isAndroidDevice ? '.store-link--google' : null);
if (preferredStoreSelector) {
    document.querySelectorAll('.store-links').forEach((storeLinks) => {
        const preferredStoreLink = storeLinks.querySelector(preferredStoreSelector);
        if (preferredStoreLink && storeLinks.firstElementChild !== preferredStoreLink) {
            storeLinks.prepend(preferredStoreLink);
        }
    });
}

// Catalog platform filter (_layouts/catalog_list.html). ?platform=<key> preselects a filter,
// so filtered views can be linked.
const catalogFilter = document.querySelector('[data-catalog-filter]');
if (catalogFilter) {
    const filterChips = catalogFilter.querySelectorAll('[data-platform]');
    const catalogCards = document.querySelectorAll('.catalog-section-page .catalog-card');

    const applyPlatformFilter = (selectedPlatform) => {
        filterChips.forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.platform === selectedPlatform)));
        catalogCards.forEach((card) => {
            const cardPlatforms = card.dataset.platforms.split(' ');
            card.hidden = Boolean(selectedPlatform) && !cardPlatforms.includes(selectedPlatform);
        });
        const pageUrl = new URL(window.location.href);
        if (selectedPlatform) {
            pageUrl.searchParams.set('platform', selectedPlatform);
        } else {
            pageUrl.searchParams.delete('platform');
        }
        history.replaceState(null, '', pageUrl);
    };

    filterChips.forEach((chip) => chip.addEventListener('click', () => applyPlatformFilter(chip.dataset.platform)));
    catalogFilter.hidden = false;

    const requestedPlatform = new URL(window.location.href).searchParams.get('platform');
    if (requestedPlatform && [...filterChips].some((chip) => chip.dataset.platform === requestedPlatform)) {
        applyPlatformFilter(requestedPlatform);
    }
}

// Store-badge clicks as analytics events. window.plausible only exists after analytics
// consent with analytics_script_src configured (cookie-consent.js), so this is a no-op otherwise.
document.addEventListener('click', (event) => {
    const storeLink = event.target.closest('.store-link');
    if (!storeLink || typeof window.plausible !== 'function') {
        return;
    }
    const storeName = [...storeLink.classList].find((className) => className.startsWith('store-link--'))?.replace('store-link--', '') || 'store';
    const productName = storeLink.closest('.catalog-card')?.querySelector('.catalog-name-link')?.textContent.trim()
        || document.querySelector('.detail-copy h1')?.textContent.trim() || '';
    const placement = storeLink.closest('.catalog-card') ? 'catalog-card' : 'product-page';
    window.plausible('Store click', { props: { store: storeName, product: productName, placement } });
});

// Contact forms (_includes/contact_form.html)
// With our relay configured (contact_relay_url) the enquiry is POSTed there as JSON; with a
// form endpoint it is POSTed as form data; otherwise, and whenever the relay fails, the
// visitor's mail app opens with a pre-filled message to the company address.
const MINIMUM_FILL_MILLISECONDS = 2500; // faster than this is almost certainly a bot
const RELAY_REQUEST_TIMEOUT_MILLISECONDS = 15000;
const RELAY_MAXIMUM_TEXT_LENGTH = 4000;

function setFormStatus(statusElement, state, message) {
    if (!statusElement) {
        return;
    }
    statusElement.dataset.state = state;
    statusElement.textContent = message;
}

function buildEnquirySubject(contactForm, formData) {
    const baseSubject = formData.get('subject') || contactForm.dataset.defaultSubject;
    const topic = formData.get('topic');
    return topic ? `${baseSubject} – ${topic}` : baseSubject;
}

function openMailAppWithEnquiry(contactForm, formData, statusElement) {
    const subject = buildEnquirySubject(contactForm, formData);
    const body = `${formData.get('message')}\n\n— ${formData.get('name')} <${formData.get('email')}>`;
    window.location.href = `mailto:${contactForm.dataset.mailto}`
        + `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormStatus(statusElement, 'info', contactForm.dataset.statusMailto);
}

// Sends the enquiry to relay.codehospital.com (our own service). `text` is the readable
// notification; the single fields go along so the relay can store or forward them.
async function sendEnquiryToRelay(contactForm, formData) {
    const enquirySubject = buildEnquirySubject(contactForm, formData);
    const enquiryTopic = formData.get('topic') || '';
    const enquiryPageUrl = window.location.origin + window.location.pathname;
    const notificationLines = [
        `New enquiry via ${window.location.hostname}: ${enquirySubject}`,
        `Name: ${formData.get('name')}`,
        `Email: ${formData.get('email')}`,
        enquiryTopic ? `Topic: ${enquiryTopic}` : null,
        `Page: ${enquiryPageUrl}`,
        '',
        formData.get('message'),
    ].filter((line) => line !== null);

    const abortController = new AbortController();
    const timeoutHandle = setTimeout(() => abortController.abort(), RELAY_REQUEST_TIMEOUT_MILLISECONDS);
    try {
        const response = await fetch(contactForm.dataset.relayUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                text: notificationLines.join('\n').slice(0, RELAY_MAXIMUM_TEXT_LENGTH),
                name: formData.get('name'),
                email: formData.get('email'),
                subject: enquirySubject,
                topic: enquiryTopic,
                message: formData.get('message'),
                page: enquiryPageUrl,
                locale: contactForm.dataset.locale || document.documentElement.lang,
                form: contactForm.id,
                source: 'aralel.com-contact-form',
            }),
            signal: abortController.signal,
            credentials: 'omit',
            referrerPolicy: 'strict-origin-when-cross-origin',
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
    } finally {
        clearTimeout(timeoutHandle);
    }
}

function setupContactForm(contactForm) {
    const statusElement = contactForm.querySelector('[data-form-status]');
    const submitButton = contactForm.querySelector('[type="submit"]');
    const formRenderedAt = Date.now();

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) {
            return;
        }

        const formData = new FormData(contactForm);
        const looksLikeBot = formData.get('_gotcha') || Date.now() - formRenderedAt < MINIMUM_FILL_MILLISECONDS;
        const relayUrl = contactForm.dataset.relayUrl;
        const endpoint = contactForm.dataset.endpoint;

        if (relayUrl) {
            if (looksLikeBot) {
                // Pretend it worked so bots get no signal to adapt.
                setFormStatus(statusElement, 'success', contactForm.dataset.statusSuccess);
                contactForm.reset();
                return;
            }
            if (submitButton) {
                submitButton.disabled = true;
            }
            setFormStatus(statusElement, 'info', contactForm.dataset.statusSending);
            try {
                await sendEnquiryToRelay(contactForm, formData);
                setFormStatus(statusElement, 'success', contactForm.dataset.statusSuccess);
                contactForm.reset();
            } catch (relayError) {
                // Relay down, offline or CORS refused: hand the same enquiry to the mail app
                // so it still reaches us. The form keeps its content in case that fails too.
                openMailAppWithEnquiry(contactForm, formData, statusElement);
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                }
            }
            return;
        }

        if (!endpoint) {
            openMailAppWithEnquiry(contactForm, formData, statusElement);
            return;
        }

        if (looksLikeBot) {
            // Pretend it worked so bots get no signal to adapt.
            setFormStatus(statusElement, 'success', contactForm.dataset.statusSuccess);
            contactForm.reset();
            return;
        }

        formData.delete('_gotcha');
        if (submitButton) {
            submitButton.disabled = true;
        }
        setFormStatus(statusElement, 'info', contactForm.dataset.statusSending);

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData,
                headers: { Accept: 'application/json' }
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            setFormStatus(statusElement, 'success', contactForm.dataset.statusSuccess);
            contactForm.reset();
        } catch (error) {
            setFormStatus(statusElement, 'error', contactForm.dataset.statusError);
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
            }
        }
    });
}

document.querySelectorAll('form[data-contact-form]').forEach(setupContactForm);

// Services page scoping wizard (_layouts/services.html). Four steps of choices become a
// summary that is written into the contact form's message field. Nothing leaves the
// browser until the visitor sends that form. Without JavaScript the section stays hidden.
const scopeWizard = document.querySelector('[data-scope-wizard]');
if (scopeWizard) {
    const wizardForm = scopeWizard.querySelector('[data-wizard-form]');
    const wizardSteps = [...scopeWizard.querySelectorAll('[data-wizard-step]')];
    const wizardResult = scopeWizard.querySelector('[data-wizard-result]');
    const progressElement = scopeWizard.querySelector('[data-wizard-progress]');
    const progressBar = scopeWizard.querySelector('[data-wizard-bar]');
    const backButton = scopeWizard.querySelector('[data-wizard-back]');
    const nextButton = scopeWizard.querySelector('[data-wizard-next]');
    const summaryElement = scopeWizard.querySelector('[data-wizard-summary]');
    const resultTextElement = scopeWizard.querySelector('[data-wizard-result-text]');
    const enquiryMessageField = document.getElementById('services-contact-form-message');
    const enquiryTopicField = document.getElementById('services-contact-form-topic');
    let currentStepIndex = 0;
    let lastGeneratedMessage = '';
    resultTextElement.dataset.fullText = resultTextElement.textContent;

    const collectScopeAnswers = () => wizardSteps
        .map((step) => ({
            label: step.dataset.label,
            values: [...step.querySelectorAll('input:checked')].map((input) => input.value),
        }))
        .filter((answer) => answer.values.length > 0);

    const showStep = (stepIndex, moveFocus) => {
        currentStepIndex = stepIndex;
        wizardSteps.forEach((step, index) => { step.hidden = index !== stepIndex; });
        const isLastStep = stepIndex === wizardSteps.length - 1;
        progressElement.textContent = scopeWizard.dataset.progressLabel
            .replace('%current%', stepIndex + 1)
            .replace('%total%', wizardSteps.length);
        progressBar.style.width = `${((stepIndex + 1) / wizardSteps.length) * 100}%`;
        backButton.hidden = stepIndex === 0;
        nextButton.textContent = isLastStep ? nextButton.dataset.finishLabel : nextButton.dataset.nextLabel;
        if (moveFocus) {
            wizardSteps[stepIndex].querySelector('legend').focus();
        }
    };

    const showResult = () => {
        const scopeAnswers = collectScopeAnswers();
        summaryElement.replaceChildren();
        scopeAnswers.forEach((answer) => {
            const term = document.createElement('dt');
            term.textContent = answer.label;
            const definition = document.createElement('dd');
            definition.textContent = answer.values.join(', ');
            summaryElement.append(term, definition);
        });
        resultTextElement.textContent = scopeAnswers.length === 0
            ? scopeWizard.dataset.resultEmpty
            : resultTextElement.dataset.fullText;
        wizardForm.hidden = true;
        wizardResult.hidden = false;
        wizardResult.querySelector('h3').focus();
        if (typeof window.plausible === 'function') {
            window.plausible('Scope wizard', { props: { step: 'finished' } });
        }
    };

    const writeScopeIntoEnquiry = () => {
        const scopeAnswers = collectScopeAnswers();
        if (enquiryMessageField && scopeAnswers.length > 0) {
            const scopeLines = scopeAnswers.map((answer) => `- ${answer.label}: ${answer.values.join(', ')}`);
            const generatedMessage = `${scopeWizard.dataset.messageIntro}\n${scopeLines.join('\n')}\n\n${scopeWizard.dataset.messageOutro}\n`;
            const previousText = lastGeneratedMessage
                ? enquiryMessageField.value.replace(lastGeneratedMessage, '')
                : enquiryMessageField.value;
            enquiryMessageField.value = generatedMessage + previousText.trim();
            enquiryMessageField.rows = Math.max(5, generatedMessage.split('\n').length + 2);
            lastGeneratedMessage = generatedMessage;
        }
        const chosenServiceTitles = scopeAnswers.find((answer) => answer.label === wizardSteps[0].dataset.label)?.values ?? [];
        if (enquiryTopicField && chosenServiceTitles.length === 1) {
            enquiryTopicField.value = chosenServiceTitles[0];
        }
    };

    nextButton.addEventListener('click', () => {
        if (currentStepIndex < wizardSteps.length - 1) {
            showStep(currentStepIndex + 1, true);
        } else {
            showResult();
        }
    });
    backButton.addEventListener('click', () => showStep(currentStepIndex - 1, true));
    scopeWizard.querySelector('[data-wizard-restart]').addEventListener('click', () => {
        wizardForm.reset();
        wizardResult.hidden = true;
        wizardForm.hidden = false;
        showStep(0, true);
    });
    scopeWizard.querySelector('[data-wizard-continue]').addEventListener('click', () => {
        writeScopeIntoEnquiry();
        if (enquiryMessageField) {
            enquiryMessageField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            enquiryMessageField.focus({ preventScroll: true });
        }
    });

    showStep(0, false);
    scopeWizard.hidden = false;
    document.querySelectorAll('[data-scope-link]').forEach((scopeLink) => { scopeLink.hidden = false; });
}

// Add to Home Screen functionality
let deferredPrompt;
let installButton;
let installBanner;

function createInstallBanner() {
    const installTitle = isGerman ? 'Aralel App installieren' : 'Install Aralel App';
    const installDescription = isGerman
        ? 'Fügen Sie unsere App für schnellen Zugriff zu Ihrem Startbildschirm hinzu.'
        : 'Add our app to your home screen for quick access';
    const installAction = isGerman ? 'Installieren' : 'Install';

    installBanner = document.createElement('div');
    installBanner.className = 'install-banner';
    installBanner.innerHTML = `
        <div class="install-content">
            <img src="/icon-192.png" alt="Aralel App Icon" class="install-icon">
            <div class="install-text">
                <h3>${installTitle}</h3>
                <p>${installDescription}</p>
            </div>
        </div>
        <div class="install-actions">
            <button id="install-button" type="button">${installAction}</button>
            <button id="close-install-banner" type="button" aria-label="${isGerman ? 'Schließen' : 'Close'}">✕</button>
        </div>
    `;

    document.body.appendChild(installBanner);

    installButton = document.getElementById('install-button');
    const closeButton = document.getElementById('close-install-banner');

    installButton.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
            deferredPrompt = null;
            installBanner.classList.remove('show-banner');
        }
    });

    closeButton.addEventListener('click', () => {
        installBanner.classList.remove('show-banner');
        localStorage.setItem('installBannerDismissed', 'true');
    });
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Offline support is an enhancement: a failed registration just means no offline cache.
        navigator.serviceWorker.register(`/service-worker.js?v=${encodeURIComponent(releaseVersion)}`)
            .catch(() => {});
    });
}

// The install prompt waits until the language sheet and the cookie banner are answered,
// so a first visit never shows two overlays at once.
function showInstallBannerWhenFree() {
    if (!installBanner || localStorage.getItem('installBannerDismissed') === 'true') {
        return;
    }
    const consentAnswered = !window.CookieConsent || window.CookieConsent.hasConsent();
    if (window.aralelLanguagePromptOpen || !consentAnswered) {
        const retryLater = () => setTimeout(showInstallBannerWhenFree, 4000);
        window.addEventListener('cookieConsentUpdated', retryLater, { once: true });
        window.addEventListener('aralel:language-chosen', retryLater, { once: true });
        return;
    }
    installBanner.classList.add('show-banner');
}

window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;

    if (!installBanner) {
        createInstallBanner();
    }

    setTimeout(showInstallBannerWhenFree, 2000);
});

window.addEventListener('appinstalled', () => {
    localStorage.removeItem('installBannerDismissed');
    if (installBanner) {
        installBanner.classList.remove('show-banner');
    }
});


// Add parallax effect for the homepage hero only
const hero = document.querySelector('#hero');
const heroContent = hero ? hero.querySelector('.hero-content') : null;

if (hero && heroContent) {
    const parallaxMedia = window.matchMedia('(min-width: 821px) and (prefers-reduced-motion: no-preference)');

    let parallaxFrameRequested = false;

    const updateHeroParallax = () => {
        parallaxFrameRequested = false;
        if (!parallaxMedia.matches) {
            heroContent.style.transform = '';
            return;
        }

        heroContent.style.transform = `translateY(${window.scrollY * 0.18}px)`;
    };

    // At most one transform write per frame, however many scroll events arrive.
    const requestHeroParallaxUpdate = () => {
        if (!parallaxFrameRequested) {
            parallaxFrameRequested = true;
            requestAnimationFrame(updateHeroParallax);
        }
    };

    updateHeroParallax();
    window.addEventListener('scroll', requestHeroParallaxUpdate, { passive: true });
    if (typeof parallaxMedia.addEventListener === 'function') {
        parallaxMedia.addEventListener('change', updateHeroParallax);
    }
}

// Card reveal is now handled by animations.js via CSS classes.
// This block is intentionally left empty to avoid conflicts.

// Invalidate PWA cache link
const invalidateLink = document.getElementById('invalidate-cache');
if (invalidateLink) {
    invalidateLink.addEventListener('click', async (event) => {
        event.preventDefault();
        try {
            if ('serviceWorker' in navigator) {
                const registrations = await navigator.serviceWorker.getRegistrations();
                await Promise.all(registrations.map((registration) => registration.unregister()));
            }
            if ('caches' in window) {
                const keys = await caches.keys();
                await Promise.all(keys.map((key) => caches.delete(key)));
            }
        } finally {
            location.reload();
        }
    });
}

