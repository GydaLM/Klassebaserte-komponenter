class WarningBox extends HTMLElement {
  constructor() {
    super();
    this.textContent = 'This is a warning!';
  }
}
customElements.define('warning-box', WarningBox);

class ShadowWarning extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.textContent = 'This is a warning with shadow DOM';
  }
}
customElements.define('shadow-warning', ShadowWarning);

// class ClosedCard extends HTMLElement {
//   #shadow: ShadowRoot; // privat felt i TypeScript

//   constructor() {
//     super();
//     this.#shadow = this.attachShadow({ mode: 'closed' });
//     this.#shadow.innerHTML = '<p>Lukket shadow DOM</p>';
//   }
// }
// customElements.define('closed-card', ClosedCard);

// class ShadowCard extends HTMLElement {
//   constructor() {
//     super();
//     const shadow = this.attachShadow({ mode: 'open' });
//     shadow.innerHTML = /*HTML*/`
//       <style>
//         h2 { color: steelblue; }
//         p  { font-size: 0.9rem; }
//       </style>
//       <h2>Shadow-tittel</h2>
//       <p>Tekst i shadow DOM.</p>
//     `;
//   }
// }
// customElements.define('shadow-card', ShadowCard);

// const cardInShadow = document.querySelector("shadow-card");
// const pInShadow = cardInShadow.shadowRoot.querySelector("p");
// pInShadow.style.color = "magenta";

// class PlainCard extends HTMLElement {
//   constructor() {
//     super();
//     this.innerHTML = /*HTML*/`
//       <style>plain-card h2 {color : red;} </style>
//       <h2>Tittel</h2>
//       <p>Jeg legger til litt tekst her for å prøve meg frem</p>
//     `;
//   }
// }
// customElements.define('plain-card', PlainCard);

// class HelloBox extends HTMLElement {
//   constructor() {
//     super();
//     console.log('constructor kjørt', this)
//     this.textContent = 'Hei fra HelloBox!';
//   }
// }

// customElements.define('hello-box', HelloBox);

// class SimpleClicker extends HTMLElement {

//   count = 0

//   constructor() {
//     super()
//     this.render()
//   }

//   increment() {
//     this.count++
//     this.render()
//   }

//   render() {
//     this.innerHTML = `
//       <button>Count: ${this.count}</button>
//     `

//     this.querySelector("button")!
//       .addEventListener("click", this.increment.bind(this))
//   }
// }

// customElements.define('simple-clicker', SimpleClicker)