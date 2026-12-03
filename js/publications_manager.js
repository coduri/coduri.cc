// publications_manager.js

// Array of publication objects
const publications = [
    {
        id: 'dove',
        title: 'Deepfake Detection and Temporal Localization in HTTP Adaptive Streaming via Segment-Level Analysis',
        authors: '<strong>Christian Coduri</strong>, Alessio Sacco, Guido Marchetto',
        venue: 'ACM CoNEXT',
        workshop: 'Student Workshop',
        year: 2026,
        abstract: `The spread of deepfake videos poses growing challenges for online content authenticity. Existing detection methods typically process complete videos offline or analyze frames only as they are displayed, making them poorly suited to video-on-demand playback. We present DOVE, a user-side system that exploits buffered segments in HTTP-based adaptive streaming to detect and temporally localize deepfake content ahead of playback. For each buffered segment, DOVE extracts and analyzes one or more frames and associates the detection result with that segment. This look-ahead approach can flag manipulated content before it reaches the viewer, localize short manipulations, and identify fully manipulated videos early, without requiring cooperation from the streaming platform. Our prototype demonstrates the feasibility of integrating user-controlled deepfake analysis into adaptive video streaming.`,
        paperUrl: 'https://doi.org/10.1145/3843179.3858046'
    },
    {
        id: 'imdguard',
        title: 'Formal Verification and Mitigation of Vulnerabilities in the IMDGuard Protocol',
        authors: '<strong>Christian Coduri</strong>, Alessio Sacco, Guido Marchetto, Riccardo Sisto',
        venue: 'PerCom',
        workshop: 'Telmed Workshop',
        year: 2026,
        abstract: `IMDGuard is a proxy-based authentication protocol designed to secure communications between an Implantable Medical Device (IMD), a technology increasingly used in cardiac care, and its associated Programmer device through a wearable third-party mediator known as the Guardian. In this paper, we formally analyze the security of IMDGuard using the ProVerif verification tool and demonstrate that the protocol is vulnerable to multiple attacks. Our analysis confirms a known susceptibility to denial-of-service attacks and reveals a previously unreported flaw in the authentication mechanism between the Guardian and the Programmer. This vulnerability allows an adversary to impersonate the IMD, inject falsified telemetry data, and issue deceptive responses to legitimate Programmer commands, posing a serious risk to patient safety by potentially leading clinicians to make medical decisions based on compromised information. To mitigate this threat, we propose a remediation mechanism that enforces the mutual authentication process, thereby enhancing protocol resilience against impersonation attacks. The proposed improvements restore the intended security guarantees of IMDGuard, ensuring safer and more reliable communication in cardiac care applications.`,
        paperUrl: 'https://ieeexplore.ieee.org/document/11585400',
        additionalInfo: 'This work was also presented in a talk at <a href="#talk-pacemakers">milan0day 2026</a>.'
    },
    {
        id: 'vc',
        title: 'A Framework for Secure Sharing of Medical Images Based on Visual Cryptography',
        authors: '<strong>Christian Coduri</strong>, Stelvio Cimato',
        venue: 'COMPSAC',
        workshop: 'ESAS Workshop',
        year: 2025,
        abstract: `In the domain of medical data security, the confidentiality and integrity of diagnostic exam results is crucial. However, the use of DICOM files, the standard format for storing and sharing medical images like X-rays and MRIs, can pose security risks because they are not subject to encryption requirements. As a result, these files rely heavily on the security measures implemented within the healthcare institution's networks and databases, which are often inadequate in preventing unauthorized access, data tampering, or malicious injections. The goal of this paper is to propose a secure method for sharing and storing diagnostic exam results, ensuring the confidentiality of the information while safeguarding patient privacy. The proposed solution operates directly on DICOM files, utilizing steganography and visual secret sharing to protect and maintain the security of both metadata and pixel data.`,
        paperUrl: 'https://ieeexplore.ieee.org/abstract/document/11126687/',
        recognition: {
            label: 'Top 100 Italian cryptography theses (2017-2024)',
            url: 'https://www.decifris.it/attivita/centotesi-2017-2024'
        },
        additionalInfo: `This work was derived from my <a href="files/bachelor/thesis.pdf" target="_blank" rel="noopener noreferrer">Bachelor’s thesis (ITA)</a>.`
    }
];

function renderPublication(publication) {
    const recognition = publication.recognition;

    return `
        <article class="entry">
            <div class="entry-meta">
                <div class="publication-venue">
                    <span>${publication.venue}</span>
                    ${publication.workshop ? `<span class="publication-workshop">${publication.workshop}</span>` : ''}
                </div>
            </div>
            <h4>${publication.title}</h4>
            <div class="entry-body">
                <p class="entry-authors">${publication.authors}</p>
                <div class="entry-actions">
                    <button class="entry-link abstract-toggle" type="button" aria-expanded="false" aria-controls="pub-${publication.id}-abstract">Abstract</button>
                    <a class="entry-link" href="${publication.paperUrl}" target="_blank" rel="noopener noreferrer">
                        Paper <span aria-hidden="true">↗</span>
                    </a>
                </div>
                <div class="abstract-body" id="pub-${publication.id}-abstract" hidden>
                    <p>${publication.abstract}</p>
                </div>
                ${recognition || publication.additionalInfo ? `
                    <div class="publication-related">
                        ${recognition ? `
                            <a class="publication-recognition" href="${recognition.url}" target="_blank" rel="noopener noreferrer">
                                <svg aria-hidden="true"><use href="files/img/icons.svg#award"></use></svg>
                                <span>${recognition.label}</span>
                            </a>
                        ` : ''}
                        ${publication.additionalInfo ? `<p>${publication.additionalInfo}</p>` : ''}
                    </div>
                ` : ''}
            </div>
        </article>`;
}

window.addEventListener('DOMContentLoaded', () => {
    const publicationCards = document.getElementById('publication-cards');
    const years = [...new Set(publications.map(publication => publication.year))].sort((a, b) => b - a);

    publicationCards.innerHTML = years.map(year => `
        <section class="publication-year" aria-labelledby="publications-${year}">
            <h3 id="publications-${year}">${year}</h3>
            <div class="entry-list">
                ${publications.filter(publication => publication.year === year).map(renderPublication).join('')}
            </div>
        </section>`
    ).join('');
});
