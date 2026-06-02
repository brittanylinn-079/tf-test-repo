import { Component } from '@theme/component';

/**
 * @typedef {Object} CartCrossSellCarouselRefs
 * @property {HTMLElement} scrollContainer - The scrollable carousel container
 * @property {HTMLButtonElement} prevButton - Previous arrow button
 * @property {HTMLButtonElement} nextButton - Next arrow button
 * @property {HTMLElement} dotsContainer - Dots pagination wrapper
 * @property {HTMLElement[]} dots - Individual dot elements
 */

/** @extends {Component<CartCrossSellCarouselRefs>} */
class CartCrossSellCarousel extends Component {
  /** @type {number} */
  #cardWidth = 290;

  /** @type {number|null} */
  #scrollTimeout = null;

  connectedCallback() {
    super.connectedCallback();

    if (!this.refs.scrollContainer) return;

    this.#cardWidth = 274 + 16;
    this.#updateArrows();
    this.#updateDots();
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    if (this.#scrollTimeout) {
      clearTimeout(this.#scrollTimeout);
      this.#scrollTimeout = null;
    }
  }

  handlePrevClick() {
    if (!this.refs.scrollContainer) return;
    this.refs.scrollContainer.scrollBy({ left: -this.#cardWidth, behavior: 'smooth' });
  }

  handleNextClick() {
    if (!this.refs.scrollContainer) return;
    this.refs.scrollContainer.scrollBy({ left: this.#cardWidth, behavior: 'smooth' });
  }

  handleScroll() {
    if (this.#scrollTimeout) {
      clearTimeout(this.#scrollTimeout);
    }

    this.#scrollTimeout = setTimeout(() => {
      this.#updateArrows();
      this.#updateDots();
    }, 100);
  }

  #updateArrows() {
    const container = this.refs.scrollContainer;
    if (!container) return;

    const atStart = container.scrollLeft <= 1;
    const atEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 1;

    if (this.refs.prevButton) {
      this.refs.prevButton.disabled = atStart;
    }

    if (this.refs.nextButton) {
      this.refs.nextButton.disabled = atEnd;
    }
  }

  #updateDots() {
    if (!this.refs.dots || !this.refs.scrollContainer) return;

    const scrollLeft = this.refs.scrollContainer.scrollLeft;
    const activeIndex = Math.round(scrollLeft / this.#cardWidth);

    for (const [index, dot] of this.refs.dots.entries()) {
      dot.classList.toggle('cart-cross-sell__dot--active', index === activeIndex);
    }
  }
}

customElements.define('cart-cross-sell-carousel', CartCrossSellCarousel);
