import FiltersProvider from '@/context/filters/FiltersProvider';
import HeaderFilters from '@/components/filters/HeaderFilters';

describe('<HeaderFilters>', () => {
  const mountFilters = () =>
    cy.mount(
      <FiltersProvider>
        <HeaderFilters />
      </FiltersProvider>,
    );

  const chevron = () => cy.get('button[aria-label="Toggle Filters"]');

  describe('below the sm breakpoint (mobile)', () => {
    beforeEach(() => cy.viewport('iphone-x'));

    it('collapses and re-expands the filters', () => {
      mountFilters();
      chevron().should('have.attr', 'aria-expanded', 'true');
      cy.getByData('filters').should('be.visible');

      chevron().click();
      chevron().should('have.attr', 'aria-expanded', 'false');
      cy.getByData('filters').should('not.be.visible');

      chevron().click();
      chevron().should('have.attr', 'aria-expanded', 'true');
      cy.getByData('filters').should('be.visible');
    });
  });

  describe('at and above the sm breakpoint', () => {
    it('hides the chevron and shows the filters', () => {
      cy.viewport('macbook-15');
      mountFilters();

      chevron().should('not.be.visible');
      cy.getByData('filters').should('be.visible');
    });

    it('shows the filters after collapsing on mobile and resizing to sm', () => {
      cy.viewport('iphone-x');
      mountFilters();
      chevron().click();
      cy.getByData('filters').should('not.be.visible');

      cy.viewport(640, 800);
      cy.getByData('filters').should('be.visible');

      // Back on mobile, the collapsed state is still respected.
      cy.viewport('iphone-x');
      cy.getByData('filters').should('not.be.visible');
    });
  });
});
