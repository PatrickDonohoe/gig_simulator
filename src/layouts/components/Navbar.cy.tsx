import { MemoryRouter } from 'react-router';

import Navbar from '@/layouts/components/Navbar';
import { paths } from '@/routes/paths';

describe('<Navbar> accessibility', () => {
  const links = [
    { name: 'Create Setlist', href: paths.createSetlist },
    { name: 'Review Setlists', href: paths.reviewSetlists },
    { name: 'Song Library', href: paths.library },
    { name: 'Analytics', href: paths.analytics },
  ];

  const mountNavbar = (route: string = paths.createSetlist) => {
    cy.mount(
      <MemoryRouter initialEntries={[route]}>
        {/* Known starting point for Tab, independent of runner focus. */}
        <button type="button" id="tab-start">
          start
        </button>
        <Navbar />
      </MemoryRouter>,
    );
  };

  /**
   * A simplified accessible-name calculation: aria-label, otherwise the text a
   * screen reader would read. Skips display:none / visibility:hidden /
   * aria-hidden content (sr-only text still counts) and reads svg <title>s.
   */
  const accessibleName = (el: Element): string => {
    const label = el.getAttribute('aria-label');
    if (label) return label.trim();

    const win = el.ownerDocument.defaultView!;
    const parts: string[] = [];
    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        parts.push(node.textContent ?? '');
        return;
      }
      if (!(node instanceof win.Element)) return;
      if (node.getAttribute('aria-hidden') === 'true') return;
      const { display, visibility } = win.getComputedStyle(node);
      if (display === 'none' || visibility === 'hidden') return;
      if (node.tagName.toLowerCase() === 'svg') {
        parts.push(
          node.getAttribute('aria-label') ??
            node.querySelector('title')?.textContent ??
            '',
        );
        return;
      }
      node.childNodes.forEach(walk);
    };
    el.childNodes.forEach(walk);
    return parts.join(' ').replace(/\s+/g, ' ').trim();
  };

  const viewports = [
    { label: 'mobile', width: 375, height: 812 },
    { label: 'tablet, between sm and md', width: 700, height: 900 },
    { label: 'desktop', width: 1440, height: 900 },
  ];

  it('labels the navigation landmark', () => {
    mountNavbar();

    // Pages also render a "Saved setlists" nav, so this one needs a name too.
    cy.get('nav#navbar').should('have.attr', 'aria-label').and('not.be.empty');
  });

  viewports.forEach(({ label, width, height }) => {
    describe(`at ${label} size (${width}px)`, () => {
      beforeEach(() => cy.viewport(width, height));

      it('gives every link an accessible name matching its destination', () => {
        mountNavbar();

        links.forEach(({ name, href }) => {
          cy.get(`nav#navbar a[href="${href}"]`).should(($a) => {
            expect(accessibleName($a[0]), `name of link to ${href}`).to.equal(
              name,
            );
          });
        });
      });

      it('gives every link a touch target of at least 44px', () => {
        mountNavbar();

        cy.get('nav#navbar a').each(($a) => {
          const { width: w, height: h } = $a[0].getBoundingClientRect();
          const what = $a.attr('href');
          expect(w, `${what} width`).to.be.at.least(44);
          expect(h, `${what} height`).to.be.at.least(44);
        });
      });
    });
  });

  it('hides the decorative icons from screen readers', () => {
    mountNavbar();

    cy.get('nav#navbar a svg').each(($svg) => {
      const hidden = $svg.closest('[aria-hidden="true"]').length > 0;
      expect(hidden, `icon in ${$svg.closest('a').attr('href')}`).to.equal(
        true,
      );
    });
  });

  describe('current page', () => {
    links.forEach(({ name, href }) => {
      it(`marks only "${name}" as the current page on ${href}`, () => {
        mountNavbar(href);

        cy.get(`nav#navbar a[href="${href}"]`).should(
          'have.attr',
          'aria-current',
          'page',
        );
        cy.get(`nav#navbar a:not([href="${href}"])`).each(($a) => {
          expect($a.attr('aria-current')).to.equal(undefined);
        });
      });
    });

    it('keeps the section marked on a nested route', () => {
      mountNavbar(`${paths.library}/list`);

      cy.get(`nav#navbar a[href="${paths.library}"]`).should(
        'have.attr',
        'aria-current',
        'page',
      );
    });
  });

  describe('keyboard', () => {
    it('tabs through the links in visual order', () => {
      mountNavbar();
      cy.get('#tab-start').focus();

      links.forEach(({ href }) => {
        cy.press(Cypress.Keyboard.Keys.TAB);
        cy.focused().should('have.attr', 'href', href);
      });
    });

    it('shows a focus indicator on the focused link', () => {
      mountNavbar();
      cy.get('#tab-start').focus();

      cy.press(Cypress.Keyboard.Keys.TAB);
      // Cypress's jQuery can't parse :focus-visible, so ask the browser.
      cy.focused()
        .should(($el) => {
          expect(
            $el[0].matches(':focus-visible'),
            'matches :focus-visible',
          ).to.equal(true);
        })
        .and('not.have.css', 'outline-style', 'none');
    });
  });
});
