
@tailwind base;
@tailwind components;
@tailwind utilities;

/* =========================================================
   STACKPRISMA — DESIGN SYSTEM
========================================================= */

:root {
  --black: #080808;
  --white: #F8F7F5;
  --lime: #D5FF27;
  --grey: #777777;
  --light-grey: #E9E8E5;
  --border: #E5E4E1;
  --dark-border: #292929;

  --font-sans: Arial, Helvetica, sans-serif;
  --font-serif: Georgia, "Times New Roman", serif;

  --container: 1240px;
  --header-height: 82px;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: var(--header-height);
}

body {
  margin: 0;
  background: var(--white);
  color: var(--black);
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

body,
button,
input,
textarea,
select {
  font-family: var(--font-sans);
}

button,
input,
textarea,
select {
  font-size: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  cursor: pointer;
}

img {
  display: block;
  max-width: 100%;
}

::selection {
  background: var(--lime);
  color: var(--black);
}

.container {
  width: min(var(--container), calc(100% - 100px));
  margin-inline: auto;
}

.font-editorial {
  font-family: var(--font-serif);
}

.section-label {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--grey);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.7px;
  line-height: 1.4;
}

.section-label span:first-child {
  color: var(--black);
}

.section-label span:last-child {
  white-space: nowrap;
}

.section-aside {
  color: var(--grey);
  font-size: 9px;
  letter-spacing: 1.5px;
  text-align: right;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  width: fit-content;
  font-size: 12px;
  font-weight: 700;
  transition: gap 0.25s ease;
}

.text-link:hover {
  gap: 17px;
}

/* =========================================================
   BUTTONS
========================================================= */

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 51px;
  padding: 0 23px;
  border: 1px solid transparent;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2px;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s ease;
}

.button:hover {
  transform: translateY(-2px);
}

.button-lime {
  background: var(--lime);
  color: var(--black);
}

.button-lime:hover {
  background: #e2ff65;
}

.button-dark {
  background: var(--black);
  color: var(--white);
}

.button-dark:hover {
  background: #303030;
}

/* =========================================================
   HEADER
========================================================= */

.site-header {
  position: relative;
  z-index: 50;
  width: 100%;
  height: var(--header-height);
  background: var(--white);
  border-bottom: 1px solid var(--border);
}

.site-header .container,
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.site-logo,
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -1.2px;
}

.site-logo-mark {
  display: grid;
  width: 31px;
  height: 31px;
  place-items: center;
  background: var(--black);
  color: var(--lime);
  font-family: var(--font-serif);
  font-size: 19px;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 35px;
  height: 100%;
}

.desktop-nav a,
.desktop-nav button {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: #555;
  font-size: 11px;
  font-weight: 600;
  transition: color 0.2s ease;
}

.desktop-nav a:hover,
.desktop-nav button:hover,
.desktop-nav a.active {
  color: var(--black);
}

.desktop-nav a::after {
  position: absolute;
  right: 0;
  bottom: 22px;
  left: 0;
  height: 1px;
  background: var(--black);
  content: "";
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease;
}

.desktop-nav a:hover::after,
.desktop-nav a.active::after {
  transform: scaleX(1);
}

.header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 42px;
  padding: 0 17px;
  background: var(--black);
  color: var(--white);
  font-size: 10px;
  font-weight: 700;
  transition: background 0.2s ease;
}

.header-cta:hover {
  background: #333;
}

.mobile-menu-button {
  display: none;
  border: 0;
  background: transparent;
  color: var(--black);
}

.mobile-nav {
  display: none;
}

/* =========================================================
   FOOTER
========================================================= */

.site-footer {
  padding: 75px 0 25px;
  background: var(--black);
  color: var(--white);
}

.footer-main {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 55px;
  padding-bottom: 65px;
}

.footer-brand {
  max-width: 300px;
}

.footer-brand .site-logo,
.footer-brand .logo {
  color: var(--white);
}

.footer-brand p {
  max-width: 260px;
  margin-top: 20px;
  color: #999;
  font-size: 12px;
  line-height: 1.9;
}

.footer-column h3 {
  margin: 0 0 20px;
  color: #888;
  font-size: 9px;
  letter-spacing: 1.7px;
}

.footer-column a {
  display: block;
  width: fit-content;
  margin-bottom: 12px;
  color: #ddd;
  font-size: 11px;
  transition: color 0.2s ease;
}

.footer-column a:hover {
  color: var(--lime);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 22px;
  border-top: 1px solid var(--dark-border);
  color: #777;
  font-size: 9px;
  letter-spacing: 0.8px;
}

.footer-bottom a:hover {
  color: var(--lime);
}

/* =========================================================
   HOMEPAGE — HERO
========================================================= */

.home-hero {
  position: relative;
  overflow: hidden;
  min-height: 690px;
  background: var(--black);
  color: var(--white);
}

.hero-grid-pattern {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
  background-size: 75px 75px;
  mask-image: linear-gradient(to bottom, black, transparent 90%);
}

.hero-content {
  position: relative;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  align-items: center;
  gap: 65px;
  min-height: 620px;
  padding-top: 70px;
  padding-bottom: 90px;
}

.hero-copy {
  position: relative;
  z-index: 2;
  padding-bottom: 25px;
}

.hero-eyebrow {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 32px;
  color: #aaa;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.7px;
}

.hero-eyebrow-dot,
.cta-eyebrow span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--lime);
}

.hero-copy h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(76px, 8.2vw, 112px);
  font-weight: 400;
  letter-spacing: -7px;
  line-height: 0.91;
}

.hero-copy h1 span {
  color: var(--lime);
}

.hero-description {
  max-width: 390px;
  margin: 32px 0 30px;
  color: #aaa;
  font-size: 14px;
  line-height: 1.9;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 25px;
}

.hero-secondary-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ddd;
  font-size: 10px;
  font-weight: 600;
  transition: gap 0.25s ease;
}

.hero-secondary-link:hover {
  gap: 15px;
}

.hero-visual {
  position: relative;
  width: 100%;
  max-width: 550px;
  justify-self: end;
  padding: 25px;
  border: 1px solid #303030;
  background: rgba(255,255,255,0.025);
}

.hero-visual-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 19px;
  color: #777;
  font-size: 8px;
  letter-spacing: 1.4px;
}

.hero-dashboard {
  padding: 27px;
  background: #f1f0ed;
  color: var(--black);
}

.hero-dashboard-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
}

.dashboard-overline {
  color: #777;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.hero-dashboard-header h2 {
  margin: 8px 0 0;
  font-family: var(--font-serif);
  font-size: 27px;
  font-weight: 400;
  letter-spacing: -0.8px;
}

.dashboard-symbol {
  display: grid;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  place-items: center;
  background: var(--lime);
}

.dashboard-progress {
  margin-top: 31px;
}

.dashboard-progress-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 9px;
  color: #666;
  font-size: 8px;
  letter-spacing: 0.8px;
}

.dashboard-progress-top strong {
  color: var(--black);
}

.dashboard-progress-track {
  height: 5px;
  background: #d8d7d3;
}

.dashboard-progress-track span {
  display: block;
  width: 78%;
  height: 100%;
  background: var(--black);
}

.dashboard-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 24px;
}

.dashboard-card {
  display: flex;
  flex-direction: column;
  min-height: 175px;
  padding: 17px;
}

.dashboard-card > span {
  font-size: 8px;
  letter-spacing: 1px;
}

.dashboard-card > svg {
  margin-top: 15px;
}

.dashboard-card strong {
  margin-top: 12px;
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 400;
  line-height: 1.2;
}

.dashboard-card small {
  margin-top: auto;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 1px;
}

.dashboard-card-dark {
  background: var(--black);
  color: var(--white);
}

.dashboard-card-dark > span,
.dashboard-card-dark small {
  color: #999;
}

.dashboard-card-light {
  background: #deddd8;
  color: var(--black);
}

.dashboard-bottom {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 22px;
  padding-top: 15px;
  border-top: 1px solid #d4d3cf;
  color: #777;
  font-size: 7px;
  letter-spacing: 0.8px;
}

.dashboard-bottom span:last-child {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--black);
}

.hero-floating-note {
  position: absolute;
  right: -22px;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 19px;
  background: var(--lime);
  color: var(--black);
  box-shadow: 0 12px 35px rgba(0,0,0,0.2);
}

.floating-note-icon {
  display: grid;
  width: 27px;
  height: 27px;
  place-items: center;
  border-radius: 50%;
  background: var(--black);
  color: var(--lime);
}

.hero-floating-note strong,
.hero-floating-note small {
  display: block;
}

.hero-floating-note strong {
  font-size: 10px;
}

.hero-floating-note small {
  margin-top: 2px;
  font-size: 9px;
}

.hero-bottom {
  position: absolute;
  right: 0;
  bottom: 26px;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #777;
  font-size: 8px;
  letter-spacing: 1.4px;
}

.hero-bottom a {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #bbb;
  transition: color 0.2s ease;
}

.hero-bottom a:hover {
  color: var(--lime);
}

/* =========================================================
   HOMEPAGE — INTRODUCTION
========================================================= */

.home-intro {
  padding: 125px 0 130px;
  background: var(--white);
}

.intro-grid {
  display: grid;
  grid-template-columns: 0.7fr 1.3fr;
  gap: 60px;
}

.intro-content h2,
.products-heading-row h2,
.insights-heading-row h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(43px, 5vw, 65px);
  font-weight: 400;
  letter-spacing: -2.7px;
  line-height: 1.05;
}

.intro-content h2 span,
.products-heading-row h2 span,
.insights-heading-row h2 span {
  color: #999;
}

.intro-bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 45px;
  margin-top: 40px;
}

.intro-bottom p {
  max-width: 480px;
  margin: 0;
  color: #666;
  font-size: 13px;
  line-height: 2;
}

/* =========================================================
   HOMEPAGE — PRODUCTS
========================================================= */

.home-products {
  padding: 110px 0 105px;
  background: #efeeeb;
}

.section-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #d9d8d4;
}

.products-heading-row,
.insights-heading-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  margin: 48px 0 55px;
}

.products-heading-row p,
.insights-heading-row p {
  max-width: 320px;
  margin: 0 0 6px;
  color: #666;
  font-size: 12px;
  line-height: 1.9;
}

.home-product-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.home-product-card {
  min-width: 0;
  background: var(--white);
  transition: transform 0.3s ease;
}

.home-product-card:hover {
  transform: translateY(-5px);
}

.home-product-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 19px 21px;
  color: #777;
  font-size: 9px;
  letter-spacing: 1.2px;
}

.home-product-card-top svg {
  color: var(--black);
}

.product-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  height: 260px;
  margin: 0 12px;
  background: #e9e8e4;
}

.product-preview-notion {
  background: #e7e6e1;
}

.preview-window {
  width: 88%;
  overflow: hidden;
  background: #fafaf8;
  box-shadow: 0 12px 35px rgba(0,0,0,0.09);
}

.preview-window-bar {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 10px;
  border-bottom: 1px solid #eee;
}

.preview-window-bar > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #c8c7c2;
}

.preview-window-bar small {
  margin-left: auto;
  color: #999;
  font-size: 6px;
  letter-spacing: 0.8px;
}

.notion-layout {
  display: grid;
  grid-template-columns: 62px 1fr;
  min-height: 193px;
}

.notion-sidebar {
  padding: 12px 9px;
  border-right: 1px solid #eee;
}

.notion-brand {
  margin-bottom: 18px;
  font-family: var(--font-serif);
  font-size: 16px;
}

.notion-side-line {
  height: 5px;
  margin-bottom: 10px;
  background: #e7e6e1;
}

.notion-side-line.active {
  background: var(--lime);
}

.notion-side-line.short {
  width: 65%;
}

.notion-content {
  padding: 17px 17px 13px;
}

.notion-eyebrow {
  color: #888;
  font-size: 6px;
  letter-spacing: 1px;
}

.notion-heading {
  margin-top: 7px;
  font-family: var(--font-serif);
  font-size: 20px;
}

.notion-subheading {
  color: #888;
  font-size: 7px;
}

.notion-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 14px 0;
}

.notion-stats > div {
  padding: 9px;
  background: #f0efeb;
}

.notion-stats small,
.notion-stats strong {
  display: block;
}

.notion-stats small {
  color: #888;
  font-size: 6px;
  letter-spacing: 0.8px;
}

.notion-stats strong {
  margin-top: 3px;
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 400;
}

.notion-task-heading {
  margin-bottom: 7px;
  font-size: 8px;
  font-weight: 700;
}

.notion-task {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-top: 1px solid #eee;
  font-size: 6px;
}

.notion-task i {
  width: 7px;
  height: 7px;
  border: 1px solid #aaa;
}

.notion-task span {
  flex: 1;
}

.notion-task b {
  color: #888;
  font-weight: 400;
}

.product-preview-business {
  background: #e3e2dc;
}

.business-sheet {
  width: 87%;
  padding: 20px;
  background: #fbfaf7;
  box-shadow: 0 12px 35px rgba(0,0,0,0.08);
}

.sheet-top,
.sheet-chart-label,
.sheet-footer {
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 6px;
  letter-spacing: 1px;
}

.sheet-title {
  margin-top: 17px;
  font-family: var(--font-serif);
  font-size: 23px;
}

.sheet-subtitle {
  margin-top: 2px;
  color: #888;
  font-size: 8px;
}

.sheet-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 17px;
}

.sheet-metrics > div {
  padding: 11px;
  background: #efeee9;
}

.sheet-metrics small,
.sheet-metrics strong,
.sheet-metrics em {
  display: block;
}

.sheet-metrics small {
  color: #777;
  font-size: 6px;
  letter-spacing: 0.7px;
}

.sheet-metrics strong {
  margin-top: 5px;
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 400;
}

.sheet-metrics em {
  color: #777;
  font-size: 7px;
  font-style: normal;
}

.sheet-chart {
  margin-top: 17px;
}

.sheet-chart-label {
  margin-bottom: 10px;
}

.sheet-bars {
  display: flex;
  align-items: flex-end;
  gap: 5px;
  height: 54px;
  border-bottom: 1px solid #ddd;
}

.sheet-bars span {
  flex: 1;
  background: #bdbdb4;
}

.sheet-bars span.highlight {
  background: var(--black);
}

.sheet-footer {
  margin-top: 10px;
  font-size: 6px;
}

.product-preview-website {
  background: #e6e4df;
}

.website-browser {
  width: 89%;
  overflow: hidden;
  background: #fbfaf7;
  box-shadow: 0 12px 35px rgba(0,0,0,0.1);
}

.website-browser-bar {
  display: flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  border-bottom: 1px solid #e9e8e3;
}

.browser-dots {
  display: flex;
  gap: 4px;
}

.browser-dots i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #c6c5c0;
}

.browser-address {
  margin: auto;
  color: #999;
  font-size: 6px;
}

.website-page {
  min-height: 205px;
  padding: 14px 18px;
  background: #f5f3ed;
}

.website-nav {
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 6px;
  letter-spacing: 0.6px;
}

.website-nav strong {
  margin-right: auto;
  font-size: 9px;
  letter-spacing: 1px;
}

.website-hero {
  padding: 23px 5px 18px;
}

.website-small-label {
  font-size: 6px;
  letter-spacing: 1px;
}

.website-large-heading {
  margin-top: 7px;
  font-family: var(--font-serif);
  font-size: 42px;
  line-height: 0.95;
  letter-spacing: -2px;
}

.website-large-heading span {
  color: #a7b950;
}

.website-description {
  margin-top: 8px;
  color: #666;
  font-size: 7px;
  line-height: 1.5;
}

.website-link {
  display: flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  margin-top: 12px;
  padding-bottom: 4px;
  border-bottom: 1px solid #777;
  font-size: 6px;
  letter-spacing: 0.6px;
}

.website-bottom {
  display: flex;
  justify-content: space-between;
  padding-top: 9px;
  border-top: 1px solid #deddd7;
  color: #888;
  font-size: 6px;
  letter-spacing: 0.8px;
}

.home-product-info {
  padding: 25px 23px 27px;
}

.product-category {
  color: #888;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1.3px;
}

.home-product-info h3 {
  margin: 12px 0 9px;
  font-family: var(--font-serif);
  font-size: 25px;
  font-weight: 400;
  letter-spacing: -0.7px;
}

.home-product-info > p {
  min-height: 66px;
  margin: 0;
  color: #777;
  font-size: 11px;
  line-height: 1.8;
}

.product-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 18px;
}

.product-tags span {
  padding: 6px 9px;
  border: 1px solid var(--border);
  color: #666;
  font-size: 8px;
}

.product-card-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 23px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  font-size: 10px;
  font-weight: 700;
  transition: color 0.2s ease;
}

.product-card-link:hover {
  color: #777;
}

.products-bottom,
.insights-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 35px;
  padding-top: 22px;
  border-top: 1px solid #d9d8d4;
}

.products-bottom > span,
.insights-bottom > span {
  color: #888;
  font-size: 8px;
  letter-spacing: 1.2px;
}

/* =========================================================
   HOMEPAGE — PURPOSE
========================================================= */

.home-purpose {
  padding: 125px 0;
  background: var(--white);
}

.purpose-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 105px;
}

.purpose-visual {
  position: relative;
  min-height: 490px;
  padding: 25px;
  background: #e9e8e3;
}

.purpose-visual-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 440px;
  overflow: hidden;
  padding: 35px;
  background: var(--black);
  color: var(--white);
}

.purpose-mark {
  position: relative;
  z-index: 1;
  color: var(--lime);
  font-family: var(--font-serif);
  font-size: 75px;
  line-height: 1;
}

.purpose-visual-text {
  display: flex;
  flex-direction: column;
  font-family: var(--font-serif);
  font-size: clamp(30px, 4vw, 48px);
  letter-spacing: -1.8px;
  line-height: 1.12;
}

.purpose-visual-text span:nth-child(2) {
  color: var(--lime);
}

.purpose-visual-footer {
  display: flex;
  justify-content: space-between;
  padding-top: 15px;
  border-top: 1px solid #333;
  color: #888;
  font-size: 8px;
  letter-spacing: 1.3px;
}

.purpose-side-note {
  position: absolute;
  right: -32px;
  bottom: 70px;
  color: #777;
  font-size: 8px;
  letter-spacing: 1.2px;
  writing-mode: vertical-rl;
}

.purpose-copy h2 {
  margin: 28px 0 23px;
  font-family: var(--font-serif);
  font-size: clamp(43px, 5vw, 62px);
  font-weight: 400;
  letter-spacing: -2.5px;
  line-height: 1.05;
}

.purpose-copy h2 span {
  color: #999;
}

.purpose-copy > p {
  max-width: 460px;
  margin: 0;
  color: #666;
  font-size: 12px;
  line-height: 2;
}

.purpose-points {
  margin: 34px 0;
  border-top: 1px solid var(--border);
}

.purpose-points > div {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 17px 0;
  border-bottom: 1px solid var(--border);
}

.purpose-points > div > span {
  color: #999;
  font-size: 9px;
}

.purpose-points strong,
.purpose-points small {
  display: block;
}

.purpose-points strong {
  font-size: 11px;
}

.purpose-points small {
  margin-top: 4px;
  color: #888;
  font-size: 10px;
}

/* =========================================================
   HOMEPAGE — INSIGHTS
========================================================= */

.home-insights {
  padding: 110px 0 115px;
  background: #efeeeb;
}

.home-articles-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 23px;
}

.home-article-card {
  min-width: 0;
}

.article-visual {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 235px;
  overflow: hidden;
  padding: 23px;
  background: #deddd7;
  transition: background 0.25s ease;
}

.home-article-card:nth-child(2) .article-visual {
  background: #d9ded0;
}

.home-article-card:nth-child(3) .article-visual {
  background: #d9d7d1;
}

.article-visual-number {
  color: #777;
  font-size: 9px;
  letter-spacing: 1.5px;
}

.article-visual-word {
  font-family: var(--font-serif);
  font-size: clamp(31px, 3vw, 43px);
  letter-spacing: -1.5px;
}

.article-visual-word span {
  color: #9bbd27;
}

.article-visual-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid rgba(0,0,0,0.15);
  font-size: 8px;
  letter-spacing: 1px;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  margin-top: 22px;
  color: #888;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1px;
}

.home-article-card h3 {
  max-width: 340px;
  margin: 13px 0 10px;
  font-family: var(--font-serif);
  font-size: 24px;
  font-weight: 400;
  letter-spacing: -0.5px;
  line-height: 1.2;
}

.home-article-card > p {
  max-width: 340px;
  min-height: 62px;
  margin: 0;
  color: #777;
  font-size: 11px;
  line-height: 1.8;
}

.article-read-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 17px;
  font-size: 10px;
  font-weight: 700;
  transition: gap 0.25s ease;
}

.article-read-link:hover {
  gap: 15px;
}

/* =========================================================
   HOMEPAGE — FINAL CTA
========================================================= */

.home-cta {
  position: relative;
  overflow: hidden;
  padding: 115px 0 120px;
  background: var(--black);
  color: var(--white);
}

.cta-inner {
  position: relative;
  z-index: 1;
}

.cta-eyebrow {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #999;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.home-cta h2 {
  margin: 35px 0 20px;
  font-family: var(--font-serif);
  font-size: clamp(65px, 8vw, 100px);
  font-weight: 400;
  letter-spacing: -5px;
  line-height: 0.98;
}

.home-cta h2 span {
  color: var(--lime);
}

.home-cta p {
  max-width: 400px;
  margin: 0;
  color: #999;
  font-size: 12px;
  line-height: 1.9;
}

.cta-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 30px;
  margin-top: 32px;
}

.cta-contact-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #ccc;
  font-size: 10px;
  font-weight: 600;
}

.cta-contact-link:hover {
  color: var(--lime);
}

.cta-decoration {
  position: absolute;
  right: 4%;
  bottom: -100px;
  color: rgba(255,255,255,0.035);
  font-family: var(--font-serif);
  font-size: 350px;
  line-height: 1;
  pointer-events: none;
}

/* =========================================================
   INNER PAGE SHARED STYLES
========================================================= */

.page-hero {
  padding: 100px 0 90px;
  background: var(--black);
  color: var(--white);
}

.page-hero h1 {
  max-width: 850px;
  margin: 20px 0;
  font-family: var(--font-serif);
  font-size: clamp(50px, 7vw, 85px);
  font-weight: 400;
  letter-spacing: -3px;
  line-height: 1.05;
}

.page-hero p {
  max-width: 550px;
  color: #aaa;
  font-size: 13px;
  line-height: 1.9;
}

.page-content {
  padding: 85px 0 110px;
}

.page-intro {
  max-width: 700px;
  margin-bottom: 55px;
}

.page-intro h2 {
  font-family: var(--font-serif);
  font-size: 45px;
  font-weight: 400;
  letter-spacing: -1.5px;
  line-height: 1.1;
}

.page-intro p {
  color: #777;
  font-size: 13px;
  line-height: 1.9;
}

/* =========================================================
   PRODUCTS PAGE
========================================================= */

.products-page {
  background: var(--white);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;
}

.product-card {
  border: 1px solid var(--border);
  background: #fff;
}

.product-card-image {
  display: grid;
  min-height: 240px;
  place-items: center;
  background: #eeede8;
}

.product-card-content {
  padding: 23px;
}

.product-card-content h2,
.product-card-content h3 {
  margin: 10px 0;
  font-family: var(--font-serif);
  font-size: 25px;
  font-weight: 400;
}

.product-card-content p {
  color: #777;
  font-size: 11px;
  line-height: 1.8;
}

.product-card-content a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
  font-size: 10px;
  font-weight: 700;
}

/* =========================================================
   INSIGHTS PAGE
========================================================= */

.insights-page {
  background: var(--white);
}

.insights-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 35px 25px;
}

.insight-card {
  min-width: 0;
}

.insight-card-image {
  min-height: 270px;
  background: #e7e6e1;
}

.insight-card-content {
  padding-top: 20px;
}

.insight-card-content h2 {
  max-width: 480px;
  margin: 12px 0;
  font-family: var(--font-serif);
  font-size: 29px;
  font-weight: 400;
  line-height: 1.2;
}

.insight-card-content p {
  max-width: 450px;
  color: #777;
  font-size: 12px;
  line-height: 1.9;
}

.insight-card-content a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
  font-size: 10px;
  font-weight: 700;
}

/* =========================================================
   ARTICLE DETAIL PAGE
========================================================= */

.article-page {
  background: var(--white);
}

.article-header {
  max-width: 850px;
  margin: 0 auto;
  padding: 90px 0 55px;
}

.article-header h1 {
  margin: 22px 0;
  font-family: var(--font-serif);
  font-size: clamp(42px, 6vw, 72px);
  font-weight: 400;
  letter-spacing: -2.5px;
  line-height: 1.08;
}

.article-header p {
  color: #777;
  font-size: 14px;
  line-height: 1.9;
}

.article-meta-line {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  color: #888;
  font-size: 9px;
  letter-spacing: 1px;
}

.article-hero-image {
  min-height: 350px;
  background: #e7e6e1;
}

.article-body {
  max-width: 720px;
  margin: 70px auto 110px;
  color: #444;
  font-size: 15px;
  line-height: 2;
}

.article-body h2,
.article-body h3 {
  margin-top: 45px;
  color: var(--black);
  font-family: var(--font-serif);
  font-weight: 400;
  line-height: 1.2;
}

.article-body h2 {
  font-size: 35px;
}

.article-body h3 {
  font-size: 27px;
}

.article-body p {
  margin: 0 0 25px;
}

.article-body a {
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* =========================================================
   ABOUT PAGE
========================================================= */

.about-page {
  background: var(--white);
}

.about-content {
  max-width: 850px;
  margin: 0 auto;
}

.about-content h2 {
  margin: 55px 0 20px;
  font-family: var(--font-serif);
  font-size: 40px;
  font-weight: 400;
  letter-spacing: -1px;
}

.about-content p {
  color: #666;
  font-size: 13px;
  line-height: 2;
}

.about-values {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 55px;
}

.about-value {
  padding: 25px;
  border: 1px solid var(--border);
}

.about-value h3 {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 400;
}

.about-value p {
  color: #777;
  font-size: 11px;
  line-height: 1.8;
}

/* =========================================================
   CONTACT PAGE
========================================================= */

.contact-page {
  background: var(--white);
}

.contact-grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 90px;
}

.contact-copy h2 {
  font-family: var(--font-serif);
  font-size: 45px;
  font-weight: 400;
  letter-spacing: -1.5px;
  line-height: 1.1;
}

.contact-copy p {
  color: #777;
  font-size: 12px;
  line-height: 1.9;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 14px 15px;
  border: 1px solid var(--border);
  border-radius: 0;
  outline: none;
  background: #fff;
  color: var(--black);
  font-size: 12px;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  border-color: var(--black);
}

.form-group textarea {
  min-height: 140px;
  resize: vertical;
}

.contact-form button {
  width: fit-content;
}

/* =========================================================
   LEGAL PAGES
========================================================= */

.legal-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 90px 25px 120px;
}

.legal-page h1 {
  margin-bottom: 35px;
  font-family: var(--font-serif);
  font-size: 55px;
  font-weight: 400;
  letter-spacing: -2px;
}

.legal-page h2 {
  margin-top: 35px;
  font-family: var(--font-serif);
  font-size: 25px;
  font-weight: 400;
}

.legal-page p,
.legal-page li {
  color: #666;
  font-size: 13px;
  line-height: 2;
}

/* =========================================================
   NOT FOUND
========================================================= */

.not-found-page {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: 65vh;
  padding: 90px max(50px, calc((100% - var(--container)) / 2));
}

.not-found-page h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 100px;
  font-weight: 400;
  letter-spacing: -5px;
}

.not-found-page h2 {
  margin: 10px 0;
  font-family: var(--font-serif);
  font-size: 35px;
  font-weight: 400;
}

.not-found-page p {
  max-width: 450px;
  color: #777;
  font-size: 13px;
  line-height: 1.9;
}

/* =========================================================
   RESPONSIVE — TABLET
========================================================= */

@media (max-width: 1050px) {
  .container {
    width: calc(100% - 64px);
  }

  .hero-content {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 35px;
  }

  .hero-copy h1 {
    font-size: clamp(70px, 8vw, 90px);
  }

  .hero-visual {
    padding: 17px;
  }

  .hero-dashboard {
    padding: 20px;
  }

  .purpose-grid {
    gap: 55px;
  }

  .purpose-visual {
    min-height: 430px;
  }

  .purpose-visual-inner {
    min-height: 380px;
  }

  .home-product-grid {
    gap: 15px;
  }

  .product-preview {
    height: 220px;
  }

  .home-product-info {
    padding: 22px 17px;
  }

  .footer-main {
    gap: 30px;
  }
}

/* =========================================================
   RESPONSIVE — MOBILE NAVIGATION
========================================================= */

@media (max-width: 760px) {
  :root {
    --header-height: 70px;
  }

  .container {
    width: calc(100% - 40px);
  }

  .desktop-nav,
  .header-cta {
    display: none;
  }

  .mobile-menu-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
  }

  .mobile-nav {
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 12px 20px 22px;
    border-bottom: 1px solid var(--border);
    background: var(--white);
  }

  .mobile-nav a {
    padding: 14px 0;
    border-bottom: 1px solid var(--border);
    font-size: 12px;
  }

  .mobile-nav a:last-child {
    border-bottom: 0;
  }

  .home-hero {
    min-height: auto;
  }

  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 55px;
    min-height: auto;
    padding-top: 80px;
    padding-bottom: 100px;
  }

  .hero-copy {
    padding-bottom: 0;
  }

  .hero-eyebrow {
    margin-bottom: 26px;
    font-size: 8px;
  }

  .hero-copy h1 {
    font-size: clamp(72px, 15vw, 105px);
    letter-spacing: -5px;
  }

  .hero-description {
    max-width: 380px;
    margin: 25px 0;
    font-size: 13px;
  }

  .hero-actions {
    gap: 20px;
  }

  .hero-visual {
    max-width: 520px;
    align-self: center;
    margin-bottom: 15px;
  }

  .hero-floating-note {
    right: -10px;
  }

  .hero-bottom {
    bottom: 23px;
    font-size: 7px;
  }

  .home-intro,
  .home-products,
  .home-purpose,
  .home-insights {
    padding: 80px 0;
  }

  .intro-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .intro-content h2,
  .products-heading-row h2,
  .insights-heading-row h2 {
    font-size: clamp(43px, 9vw, 58px);
  }

  .intro-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 22px;
    margin-top: 25px;
  }

  .section-topline {
    align-items: flex-start;
  }

  .section-aside {
    max-width: 125px;
    font-size: 8px;
  }

  .products-heading-row,
  .insights-heading-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
    margin: 35px 0;
  }

  .products-heading-row p,
  .insights-heading-row p {
    max-width: 450px;
  }

  .home-product-grid {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .product-preview {
    height: 275px;
  }

  .preview-window {
    max-width: 380px;
  }

  .business-sheet {
    max-width: 380px;
  }

  .website-browser {
    max-width: 380px;
  }

  .home-product-info {
    padding: 24px;
  }

  .home-product-info > p {
    min-height: auto;
  }

  .products-bottom,
  .insights-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }

  .purpose-grid {
    grid-template-columns: 1fr;
    gap: 55px;
  }

  .purpose-visual {
    min-height: 420px;
    margin-right: 15px;
  }

  .purpose-visual-inner {
    min-height: 370px;
  }

  .purpose-copy h2 {
    font-size: clamp(45px, 10vw, 60px);
  }

  .home-articles-grid {
    grid-template-columns: 1fr;
    gap: 45px;
  }

  .article-visual {
    min-height: 250px;
  }

  .home-article-card h3 {
    font-size: 26px;
  }

  .home-article-card > p {
    min-height: auto;
  }

  .home-cta {
    padding: 85px 0;
  }

  .home-cta h2 {
    font-size: clamp(62px, 13vw, 85px);
    letter-spacing: -3px;
  }

  .cta-decoration {
    right: -20px;
    bottom: -50px;
    font-size: 220px;
  }

  .footer-main {
    grid-template-columns: 1fr 1fr;
    gap: 40px 25px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .products-grid,
  .insights-grid {
    grid-template-columns: 1fr;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .about-values {
    grid-template-columns: 1fr;
  }

  .article-header {
    padding: 65px 20px 40px;
  }

  .article-body {
    margin: 45px 20px 80px;
  }
}

/* =========================================================
   RESPONSIVE — SMALL MOBILE
========================================================= */

@media (max-width: 420px) {
  .container {
    width: calc(100% - 32px);
  }

  .hero-content {
    padding-top: 65px;
  }

  .hero-copy h1 {
    font-size: 70px;
    letter-spacing: -4px;
  }

  .hero-actions {
    align-items: flex-start;
    flex-direction: column;
  }

  .hero-visual {
    padding: 11px;
  }

  .hero-dashboard {
    padding: 15px;
  }

  .hero-dashboard-header h2 {
    font-size: 22px;
  }

  .dashboard-card {
    min-height: 155px;
    padding: 12px;
  }

  .dashboard-card strong {
    font-size: 16px;
  }

  .dashboard-bottom {
    font-size: 6px;
  }

  .hero-floating-note {
    right: -5px;
    padding: 11px;
  }

  .section-label {
    gap: 8px;
    font-size: 8px;
    letter-spacing: 1px;
  }

  .section-aside {
    max-width: 105px;
    font-size: 7px;
  }

  .product-preview {
    height: 235px;
  }

  .purpose-visual {
    min-height: 360px;
    padding: 15px;
  }

  .purpose-visual-inner {
    min-height: 330px;
    padding: 25px;
  }

  .purpose-mark {
    font-size: 60px;
  }

  .purpose-visual-text {
    font-size: 31px;
  }

  .purpose-side-note {
    right: -24px;
    font-size: 7px;
  }

  .home-cta h2 {
    font-size: 59px;
  }

  .cta-actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
  }

  .footer-main {
    gap: 35px 15px;
  }

  .footer-column h3 {
    font-size: 8px;
  }

  .footer-column a {
    font-size: 10px;
  }
}

/* =========================================================
   ACCESSIBILITY & MOTION
========================================================= */

a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline: 2px solid #9bbd27;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
