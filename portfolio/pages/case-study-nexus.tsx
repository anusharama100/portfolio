"use client"

export default function NexusCaseStudy() {
  return <main className="refined-story nexus-focused-story">
    <section className="refined-chapter" id="research"><div className="refined-heading"><p className="refined-kicker">01 / Research &amp; synthesis</p><h2>Less work comparing tools. More room to think.</h2><p>Nexus explored how students could work with multiple AI models in one place. My role at Narb was product and interaction design, working with engineering on the question-to-answer experience and visual system.</p></div>
      <dl className="refined-facts"><div><dt>Research scope</dt><dd>48 survey respondents</dd></div><div><dt>My work</dt><dd>Research synthesis, user flows, interface design, and coded prototyping.</dd></div><div><dt>Evidence here</dt><dd>Design rationale and captured product UI.</dd></div></dl>
      <div className="refined-two"><article><h4>What surfaced</h4><p>The existing research notes group the problem into confidence in answers, effort spent comparing tools, and a preference for a simpler workflow.</p></article><article><h4>What that changed</h4><p>I focused the experience on entering one question, understanding which models are involved, and returning to past work. The survey describes the sample; it does not establish a product outcome.</p></article></div>
      <div className="refined-note"><strong>The design question</strong><p>How can one workspace reduce comparison effort while helping students inspect where an answer came from?</p></div>
    </section>
    <section className="refined-chapter" id="core-product-flow"><div className="refined-heading"><p className="refined-kicker">02 / Three decisions</p><h3>Make the main task obvious. Keep the controls close.</h3></div>
      <figure className="refined-figure"><a href="/narbl/narbl-9.png?v=5" target="_blank" rel="noreferrer"><img src="/narbl/narbl-9.png?v=5" alt="Nexus chat workspace with persistent history, a primary question field, and model selection below the composer" loading="lazy" /></a><figcaption>Captured product UI · Question composer, model controls, and persistent history.<span aria-hidden="true">↗</span></figcaption></figure>
      <div className="refined-decisions"><article><span>Decision 01 / Input</span><h4>One starting point for the question.</h4><p>A prominent composer anchors the task. Keeping model controls near it makes configuration part of the same flow, rather than a separate destination.</p></article><article><span>Decision 02 / Attribution</span><h4>Show the models without implying certainty.</h4><p>Visible model selection gives users context about the system. Agreement between models is not proof of correctness. Reliable evaluation and access to original sources remain necessary.</p></article><article><span>Decision 03 / Continuity</span><h4>Let people return to an investigation.</h4><p>Persistent history separates ongoing work from a blank conversation. It reduces the need to remember and recreate earlier prompts.</p></article></div>
      <section className="refined-note" id="ai-prototyping" aria-labelledby="nexus-ai-prototyping-title">
        <p className="refined-kicker">AI-assisted prototyping</p>
        <h3 id="nexus-ai-prototyping-title">What does the user see while two models answer?</h3>
        <p>I used Cursor and Lovable to build working React and TypeScript prototypes for onboarding and model comparison. I think better when I have something I can click through. Stepping through the response made it easier to discuss what users would see while a model was still working and what they could do if it failed.</p>
        <div className="refined-two">
          <article>
            <h4>What I explored in code</h4>
            <p>I prototyped the path from choosing models and submitting a question to comparing responses. Loading and failure states gave us concrete moments to review with users and engineers.</p>
          </article>
          <article>
            <h4>What changed after feedback</h4>
            <p>I refined how the interface shows the source of an answer, communicates that a response is still loading, and gives the user a way to recover from a failed response.</p>
          </article>
        </div>
      </section>
    </section>
    <section className="refined-chapter" id="reflection"><div className="refined-heading"><p className="refined-kicker">03 / Delivery &amp; reflection</p><h3>A clearer interface is a starting point for validation.</h3><p>I translated the research themes into a unified flow and visual system, then worked with engineers on implementation. The captured interface demonstrates that direction; it does not establish faster onboarding, answer accuracy, or growth.</p></div>
      <div className="refined-two"><article><h4>The constraint</h4><p>Hiding model complexity simplifies the surface, but can hide disagreement too. The interface needs a way to expose uncertainty when it matters.</p></article><article><h4>What I would test next</h4><p>Ask students to investigate a conflicting answer and return to an earlier conversation. Evaluate source inspection and task comprehension before claiming time saved or greater trust.</p></article></div>
      <p>Application source and a reliable public demo are not available here. This project is presented as product-design work; Trace provides an inspectable engineering implementation elsewhere in the portfolio.</p>
    </section>
  </main>
}
