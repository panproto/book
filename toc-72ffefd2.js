// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="index.html">panproto</a></span></li><li class="chapter-item expanded "><li class="part-title">Tutorials</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tutorials/index.html"><strong aria-hidden="true">1.</strong> Overview</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tutorials/your-first-diff.html"><strong aria-hidden="true">2.</strong> Your first diff</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tutorials/your-first-schema.html"><strong aria-hidden="true">3.</strong> Your first schema</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tutorials/your-first-migration.html"><strong aria-hidden="true">4.</strong> Your first migration</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tutorials/schema-vcs-basics.html"><strong aria-hidden="true">5.</strong> Schema version control basics</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tutorials/cross-protocol-translation.html"><strong aria-hidden="true">6.</strong> Cross-protocol translation</a></span></li><li class="chapter-item expanded "><li class="part-title">How-to</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/index.html"><strong aria-hidden="true">7.</strong> Overview</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/install/index.html"><strong aria-hidden="true">8.</strong> Install</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/install/cli.html"><strong aria-hidden="true">8.1.</strong> CLI</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/install/rust.html"><strong aria-hidden="true">8.2.</strong> Rust</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/install/typescript.html"><strong aria-hidden="true">8.3.</strong> TypeScript</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/install/python.html"><strong aria-hidden="true">8.4.</strong> Python</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/install/haskell.html"><strong aria-hidden="true">8.5.</strong> Haskell</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/install/swift.html"><strong aria-hidden="true">8.6.</strong> Swift</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/install/verify-artifacts.html"><strong aria-hidden="true">8.7.</strong> Verify a release artifact</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/upgrade-0.79.html"><strong aria-hidden="true">9.</strong> Upgrade from 0.78 to 0.79</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/upgrade-0.78.html"><strong aria-hidden="true">10.</strong> Upgrade from 0.77 to 0.78</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/define-schema/index.html"><strong aria-hidden="true">11.</strong> Define a schema</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/define-schema/cli.html"><strong aria-hidden="true">11.1.</strong> From the CLI</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/define-schema/typescript.html"><strong aria-hidden="true">11.2.</strong> From TypeScript</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/define-schema/python.html"><strong aria-hidden="true">11.3.</strong> From Python</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/define-schema/rust.html"><strong aria-hidden="true">11.4.</strong> From Rust</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/define-schema/haskell.html"><strong aria-hidden="true">11.5.</strong> From Haskell</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/define-schema/swift.html"><strong aria-hidden="true">11.6.</strong> From Swift</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/build-migration.html"><strong aria-hidden="true">12.</strong> Build a migration</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/spans.html"><strong aria-hidden="true">13.</strong> Find a span between two schemas</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/field-transforms.html"><strong aria-hidden="true">14.</strong> Apply field transforms</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/use-lenses.html"><strong aria-hidden="true">15.</strong> Use lenses</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/protolenses.html"><strong aria-hidden="true">16.</strong> Use protolenses</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/dependent-optics.html"><strong aria-hidden="true">17.</strong> Use dependent optics</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/lens-dsl.html"><strong aria-hidden="true">18.</strong> Write lenses in the lens DSL</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/query-instances.html"><strong aria-hidden="true">19.</strong> Query instances</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/convert-data.html"><strong aria-hidden="true">20.</strong> Convert data between formats</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/format-preserving.html"><strong aria-hidden="true">21.</strong> Round-trip with format preservation</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/parse-full-ast.html"><strong aria-hidden="true">22.</strong> Parse full ASTs</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/decorate-schemas.html"><strong aria-hidden="true">23.</strong> Decorate an abstract schema</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/build-protocol.html"><strong aria-hidden="true">24.</strong> Build a custom protocol</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/schema-vcs/index.html"><strong aria-hidden="true">25.</strong> Schema version control</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/schema-vcs/init-and-commit.html"><strong aria-hidden="true">25.1.</strong> Init and commit</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/schema-vcs/branch-and-merge.html"><strong aria-hidden="true">25.2.</strong> Branch and merge</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/schema-vcs/data-versioning.html"><strong aria-hidden="true">25.3.</strong> Version data alongside schemas</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/schema-vcs/git-bridge.html"><strong aria-hidden="true">25.4.</strong> Bridge to git</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/cross-protocol.html"><strong aria-hidden="true">26.</strong> Translate across protocols</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="how-to/ci/index.html"><strong aria-hidden="true">27.</strong> Continuous integration</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/ci/breaking-change-gate.html"><strong aria-hidden="true">27.1.</strong> Breaking-change gate</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/ci/github-actions.html"><strong aria-hidden="true">27.2.</strong> GitHub Actions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="how-to/ci/pre-commit-hooks.html"><strong aria-hidden="true">27.3.</strong> Pre-commit hooks</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">Reference</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/index.html"><strong aria-hidden="true">28.</strong> Overview</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/cli.html"><strong aria-hidden="true">29.</strong> CLI</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/sdk-rust.html"><strong aria-hidden="true">30.</strong> Rust SDK</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/sdk-typescript.html"><strong aria-hidden="true">31.</strong> TypeScript SDK</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/sdk-python.html"><strong aria-hidden="true">32.</strong> Python SDK</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/sdk-haskell.html"><strong aria-hidden="true">33.</strong> Haskell SDK</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/sdk-swift.html"><strong aria-hidden="true">34.</strong> Swift SDK</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/protocols.html"><strong aria-hidden="true">35.</strong> Protocol catalog</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/expression-language.html"><strong aria-hidden="true">36.</strong> Expression language</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/resource-limits.html"><strong aria-hidden="true">37.</strong> Resource limits</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/lens-combinators.html"><strong aria-hidden="true">38.</strong> Lens combinators</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/configuration.html"><strong aria-hidden="true">39.</strong> Configuration</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="reference/crate-map.html"><strong aria-hidden="true">40.</strong> Crate map</a></span></li><li class="chapter-item expanded "><li class="part-title">Explanation</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/index.html"><strong aria-hidden="true">41.</strong> Overview</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/what-panproto-solves.html"><strong aria-hidden="true">42.</strong> What panproto solves</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/decoder-ring.html"><strong aria-hidden="true">43.</strong> The vocabulary in plain terms</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/schemas-as-theories.html"><strong aria-hidden="true">44.</strong> Schemas as theories</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/migrations-as-morphisms.html"><strong aria-hidden="true">45.</strong> Migrations as morphisms</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/morphism-search.html"><strong aria-hidden="true">46.</strong> Searching for a morphism</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/alignment-evidence.html"><strong aria-hidden="true">47.</strong> Alignment evidence</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/lenses-roundtrip.html"><strong aria-hidden="true">48.</strong> Lenses and round-trip laws</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/layout-enrichment.html"><strong aria-hidden="true">49.</strong> Layout enrichment</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/emit-pretty.html"><strong aria-hidden="true">50.</strong> Source-code emission</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/protocol-colimits.html"><strong aria-hidden="true">51.</strong> Composing protocols by colimit</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/vcs-semantics.html"><strong aria-hidden="true">52.</strong> Schema version control semantics</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/what-is-verified.html"><strong aria-hidden="true">53.</strong> What panproto verifies</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/architecture.html"><strong aria-hidden="true">54.</strong> Architecture</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/related-work.html"><strong aria-hidden="true">55.</strong> Related work</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="explanation/semantics/index.html"><strong aria-hidden="true">56.</strong> Denotational semantics</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="explanation/semantics/shared-notation.html"><strong aria-hidden="true">56.1.</strong> Shared notation</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="explanation/semantics/expression-language.html"><strong aria-hidden="true">56.2.</strong> Expression language</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="explanation/semantics/lens-dsl.html"><strong aria-hidden="true">56.3.</strong> Lens DSL</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="explanation/semantics/theory-dsl.html"><strong aria-hidden="true">56.4.</strong> Theory DSL</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="explanation/semantics/pushouts-and-merge.html"><strong aria-hidden="true">56.5.</strong> Pushouts and merge</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="explanation/semantics/protolens-composition.html"><strong aria-hidden="true">56.6.</strong> Protolens composition</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="explanation/semantics/repl-commands.html"><strong aria-hidden="true">56.7.</strong> REPL command language</a></span></li></ol><li class="chapter-item expanded "><li class="part-title">Correctness</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="correctness/index.html"><strong aria-hidden="true">57.</strong> Correctness</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/values.html"><strong aria-hidden="true">57.1.</strong> Values</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/value-io.html"><strong aria-hidden="true">57.2.</strong> Value I/O</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/theories.html"><strong aria-hidden="true">57.3.</strong> Theories</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/keys-and-registration.html"><strong aria-hidden="true">57.4.</strong> Keys and registration</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/representation.html"><strong aria-hidden="true">57.5.</strong> Instance representation</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/kan-extensions.html"><strong aria-hidden="true">57.6.</strong> Kan extensions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/restrict-and-contraction.html"><strong aria-hidden="true">57.7.</strong> Restriction and contraction</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/edits.html"><strong aria-hidden="true">57.8.</strong> Edits</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/validation.html"><strong aria-hidden="true">57.9.</strong> Validation</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/segments.html"><strong aria-hidden="true">57.10.</strong> Segments</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/lenses.html"><strong aria-hidden="true">57.11.</strong> Lenses</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="correctness/resolution.html"><strong aria-hidden="true">57.12.</strong> Reference resolution</a></span></li></ol><li class="chapter-item expanded "><li class="spacer"></li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="glossary.html">Glossary</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="bibliography.html">Bibliography</a></span></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            if (link.href === current_page
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

