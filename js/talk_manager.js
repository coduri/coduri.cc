// talk_manager.js

// Array of talk objects
const talks = [
    {
        id: 'talk-pacemakers',
        abstractId: 'talk1-abstract',
        date: 'May 21st, 2026',
        event: 'milan0day 2026',
        eventUrl: 'https://k1nd4sus.it/events/milan0day2026',
        title: 'Breaking Pacemaker Authentication with Formal Methods',
        description: 'A talk on how formal verification (using ProVerif) can uncover subtle authentication flaws in implantable medical device protocols.',
        abstract: `Implantable medical devices such as pacemakers are wireless, networked computers embedded in the human body. Like any connected system, they rely on authentication and access control protocols to determine who can communicate with them and under what conditions.
            This talk begins with an overview of the main security architectures proposed in the medical device literature, including proximity-based schemes, biometric authentication, proxy-based guardians, and hybrid designs. We examine how they work, their security guarantees, and the assumptions on which they depend.
            From there, we shift to a security engineer's perspective. What happens when we stop trusting the design and formally verify it? Using ProVerif, we demonstrate how security protocols can be modeled, how adversarial capabilities are defined, and how formal verification tools can uncover attack paths beyond human intuition.
            Finally, we present the formal analysis of a widely known implantable device protocol. Our verification reveals a subtle authentication flaw that enables session key forgery and device impersonation without breaking any cryptographic primitive. The math holds. The logic doesn't.`,
        recordingUrl: 'https://www.youtube.com/live/vGBYtNop6II?si=_EOR9NEZZX9MyDy_&t=6163',
        slidesUrl: 'files/talks/milan0day2026.pdf'
    }
];

window.addEventListener('DOMContentLoaded', () => {
    const talkCards = document.getElementById('talk-cards');

    talkCards.innerHTML = talks.map(talk => `
        <article class="entry" id="${talk.id}">
            <div class="entry-meta">
                <span class="entry-date">${talk.date}</span>
                <a href="${talk.eventUrl}" target="_blank" rel="noopener noreferrer">${talk.event}</a>
            </div>
            <div class="entry-body">
                <h3>${talk.title}</h3>
                <p>${talk.description}</p>
                <div class="entry-actions">
                    <button class="entry-link abstract-toggle" type="button" aria-expanded="false" aria-controls="${talk.abstractId}">Abstract</button>
                    ${talk.recordingUrl ? `<a class="entry-link" href="${talk.recordingUrl}" target="_blank" rel="noopener noreferrer">
                        <svg aria-hidden="true"><use href="files/img/icons.svg#youtube"></use></svg> Recording
                    </a>` : ''}
                    ${talk.slidesUrl ? `<a class="entry-link" href="${talk.slidesUrl}" target="_blank" rel="noopener noreferrer">
                        <svg aria-hidden="true"><use href="files/img/icons.svg#file-powerpoint"></use></svg> Slides
                    </a>` : ''}
                </div>
                <div class="abstract-body" id="${talk.abstractId}" hidden><p>${talk.abstract}</p></div>
            </div>
        </article>`
    ).join('');
});
